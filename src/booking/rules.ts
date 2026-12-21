/**
 * 予約のきまり（画面とサーバー＝worker/ の両方から使う。DOM や Node.js の機能は使わない）
 * 部屋数・定員・予約できる期間を変えるときは、ここだけを直す。
 * 宿泊プランと料金は宿の方が管理画面で変えるので、データベース（plans テーブル）にある。
 */

/**
 * 客室の種類。inventory はその種類の部屋数
 * アムールは和洋室2・ツイン2・トリプル1の5室（公式の施設案内）。予約は1種類（客室）にまとめている。
 * 和洋室は2〜4名、ツインは2名、トリプルは2〜3名。少人数でのご利用もあるため1〜4名
 */
export const roomTypes = {
  room: { inventory: 5, minGuests: 1, maxGuests: 4 },
} as const
export type RoomType = keyof typeof roomTypes

export const isRoomType = (v: unknown): v is RoomType => typeof v === 'string' && v in roomTypes

/** 管理画面に出す部屋の種類の名前 */
export const roomLabels: Record<RoomType, string> = { room: '客室' }

/** プランに部屋の種類がないときなどに使う、最初の部屋の種類 */
export const defaultRoomType = Object.keys(roomTypes)[0] as RoomType

/** 一度に予約できる最大の泊数 */
export const maxNights = 7
/** 何日先まで予約できるか（今日から数えて） */
export const bookableDays = 180
/** 残り部屋数がこの数以下なら「残りわずか」 */
export const fewRoomsThreshold = 1
/** 到着予定時刻の選択肢 */
// チェックインは 1泊2食付き 15:00〜18:00、朝食付き・素泊まり 17:00〜22:30（公式）
export const arrivalTimes = ['15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00']

/**
 * 料金の足し引き（宿ごと。分かっていることだけ書く。書かなければプランの料金×人数×泊数）
 *   holidayEve：休前日（土曜日・祝日の前日）に、1名1泊あたり足す額
 *   seasons：時期ごとに 1名1泊あたり足す（引くときはマイナス）額。from・to は 'MM-DD'（その日を含む。年をまたいでよい）
 *   single：1名で1室に泊まるとき、1泊あたり足す額
 *   perRoom：料金が1名ごとではなく1室（1棟）ごと
 *   plans：プランの id ごとに、上の決まりを上書きする
 */
export type PriceRule = {
  holidayEve?: number
  seasons?: { from: string; to: string; add: number }[]
  single?: number
  perRoom?: boolean
}
// アムール：年末年始（12/31〜1/3）の大人1名の料金は、1泊2食付き 17,000円・朝食付き 10,500円・素泊まり 8,500円（公式の年末年始料金表）。
// ふだんの料金（12,000円・7,800円・6,000円）との差を足す。休前日・少人数の料金は、公式の料金表の列が読み取れないため入れていない（宿に確認）
export const pricing: PriceRule & { plans?: Record<string, PriceRule> } = {
  plans: {
    dinner: { seasons: [{ from: '12-31', to: '01-03', add: 5000 }] },
    breakfast: { seasons: [{ from: '12-31', to: '01-03', add: 2700 }] },
    roomonly: { seasons: [{ from: '12-31', to: '01-03', add: 2500 }] },
  },
}

const ruleOf = (planId?: string): PriceRule => ({ ...pricing, ...(planId ? pricing.plans?.[planId] : undefined) })

/** その夜の料金（1名あたり。perRoom のプランは1室あたり） */
export function nightPrice(price: number, date: string, guests: number, planId?: string) {
  const r = ruleOf(planId)
  const md = date.slice(5)
  let p = price
  if (r.holidayEve && isHolidayEve(date)) p += r.holidayEve
  for (const x of r.seasons ?? []) if (x.from <= x.to ? md >= x.from && md <= x.to : md >= x.from || md <= x.to) p += x.add
  if (r.single && guests === 1 && !r.perRoom) p += r.single
  return p
}

/** 合計金額（price はプランの 1名1泊あたりの料金。perRoom のプランは1室1泊あたり） */
export function totalPrice(price: number, guests: number, checkIn: string, checkOut: string, planId?: string) {
  const per = ruleOf(planId).perRoom ? 1 : guests
  return nightsOf(checkIn, checkOut).reduce((sum, d) => sum + nightPrice(price, d, guests, planId) * per, 0)
}

/** 料金が1室（1棟）ごとのプランか */
export const isPerRoom = (planId?: string) => Boolean(ruleOf(planId).perRoom)

/* ---------- 日付（"YYYY-MM-DD" の文字列で扱う。宿の場所＝日本時間で考える） ---------- */

const DAY = 24 * 60 * 60 * 1000

/** 日本時間の今日 */
export function todayJst(now = Date.now()): string {
  return new Date(now + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
}

export function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10)
}

export function diffDays(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY)
}

export function isDateString(v: unknown): v is string {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && addDays(v, 0) === v
}

/** チェックイン日からチェックアウト日の前日までの「泊まる夜」の一覧 */
export function nightsOf(checkIn: string, checkOut: string): string[] {
  const n = diffDays(checkIn, checkOut)
  return Array.from({ length: Math.max(n, 0) }, (_, i) => addDays(checkIn, i))
}

/** 予約できる最初の日（明日）と最後の日 */
export function bookableRange(now = Date.now()) {
  const today = todayJst(now)
  return { first: addDays(today, 1), last: addDays(today, bookableDays) }
}

/* ---------- 日本の祝日（休前日の料金のため。春分・秋分は 2099 年まで有効な近似式） ---------- */

const holidayCache = new Map<number, Set<string>>()
const weekdayOf = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay()

function nthMonday(y: number, month: number, n: number): string {
  const first = new Date(Date.UTC(y, month - 1, 1)).getUTCDay()
  const day = 1 + ((8 - first) % 7) + (n - 1) * 7
  return `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

const equinoxDay = (y: number, base: number) => Math.floor(base + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4))

function holidaysOf(y: number): Set<string> {
  const cached = holidayCache.get(y)
  if (cached) return cached
  const p = (m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  const base = new Set<string>([
    p(1, 1), nthMonday(y, 1, 2), p(2, 11), p(2, 23), p(3, equinoxDay(y, 20.8431)), p(4, 29), p(5, 3), p(5, 4), p(5, 5),
    nthMonday(y, 7, 3), p(8, 11), nthMonday(y, 9, 3), p(9, equinoxDay(y, 23.2488)), nthMonday(y, 10, 2), p(11, 3), p(11, 23),
  ])
  const all = new Set(base)
  // 国民の休日：祝日にはさまれた平日
  for (const d of base) {
    const next = addDays(d, 1)
    if (!base.has(next) && base.has(addDays(d, 2)) && weekdayOf(next) !== 0) all.add(next)
  }
  // 振替休日：祝日が日曜なら、その後の最初の祝日でない日
  for (const d of [...base].sort()) {
    if (weekdayOf(d) !== 0) continue
    let sub = addDays(d, 1)
    while (all.has(sub)) sub = addDays(sub, 1)
    all.add(sub)
  }
  holidayCache.set(y, all)
  return all
}

export const isHoliday = (date: string) => holidaysOf(Number(date.slice(0, 4))).has(date)

/** 休前日：土曜日、または翌日が祝日の日 */
export const isHolidayEve = (date: string) => weekdayOf(date) === 6 || isHoliday(addDays(date, 1))
