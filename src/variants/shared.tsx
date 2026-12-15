/**
 * A案（/a）・B案（/b）で共通の部品。中身（文章・写真）は C案（/）と同じ src/i18n/ と src/assets/photos/ を使う。
 * A案・B案だけの言葉は Content の variants と、下の words（画面の短い言葉）
 */
import { useEffect, useLayoutEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { photos as P } from '../assets/photos'
import { Icon, Phrases } from '../components/ui'
import { contents, languages, sitePages, type LangCode, type SitePage } from '../i18n'

export type Variant = 'a' | 'b'

/** 別案のページの URL：/a・/a/rooms・/en/a・/en/a/rooms（予約は /a/reserve） */
export function variantPath(lang: LangCode, v: Variant, page?: SitePage | 'reserve', hash?: string) {
  const base = languages.find((l) => l.code === lang)!.path
  return `${base === '/' ? '' : base}/${v}${page ? `/${page}` : ''}${hash ? `#${hash}` : ''}`
}

/** A案のタブ（星のや軽井沢の並び：食事・ストーリー・楽しみ・客室・アクセス・基本情報）。この宿にないページは出さない */
export const pagesA = (['cuisine', 'onsen', 'story', 'sightseeing', 'rooms', 'access', 'guide'] as const).filter(
  (p) => p === 'guide' || p === 'access' || sitePages.includes(p),
) as SitePage[]

/** B案のメニュー（アマン東京の並び：客室・ダイニング・ウェルネス・体験・ストーリー・アクセスとお問い合わせ） */
export const pagesB = (['rooms', 'cuisine', 'onsen', 'sightseeing', 'story', 'access'] as const).filter(
  (p) => p === 'access' || sitePages.includes(p),
) as SitePage[]

/** 画面の短い言葉（日本語・英語）。英語の見出しやラベルは日本語のページには出さない */
const W = {
  guideA: ['基本情報', 'Information'],
  sightseeingA: ['楽しみ', 'Things to do'],
  sightseeingB: ['過ごし方', 'Experiences'],
  accessB: ['アクセス・お問い合わせ', 'Access & contact'],
  details: ['詳細', 'Details'],
  close: ['閉じる', 'Close'],
  photos: ['写真', 'Photos'],
  prev: ['前の写真', 'Previous photo'],
  next: ['次の写真', 'Next photo'],
  roomBook: ['この部屋の予約に進む', 'Book this room'],
  roomsAll: ['部屋一覧を見る', 'See all rooms'],
  check: ['空室を確認する', 'Check availability'],
  searchBand: ['ご希望の日の空き状況をご覧いただけます。', 'See which dates are available.'],
  phoneBand: ['お電話でもご予約いただけます。', 'You can also book by phone.'],
  address: ['所在地', 'Address'],
  phone: ['お電話', 'Phone'],
  directions: ['行き方を見る', 'Get directions'],
  room: ['客室', 'Room'],
  facilitiesHead: ['館内で過ごす', 'At the inn'],
  spotsHead: ['周辺で過ごす', 'Around the inn'],
  nearby: ['周辺の見どころ', 'Nearby'],
  gallery: ['フォトギャラリー', 'Photo gallery'],
  basicInfo: ['基本情報', 'Information'],
  imageNote: ['写真はすべてイメージです。', 'All photos are sample images.'],
} as const

export function w(lang: LangCode, key: keyof typeof W) {
  return W[key][lang === 'ja' ? 0 : 1]
}

/** タブ・メニューに出す名前 */
export function navName(lang: LangCode, v: Variant, page: SitePage) {
  if (v === 'a' && page === 'guide') return w(lang, 'guideA')
  if (v === 'a' && page === 'sightseeing') return w(lang, 'sightseeingA')
  if (v === 'b' && page === 'sightseeing') return w(lang, 'sightseeingB')
  if (v === 'b' && page === 'access') return w(lang, 'accessB')
  return contents[lang].nav[page]
}

/** ページの上の写真（B案）・カードの写真 */
export const pagePhotos: Partial<Record<SitePage, string>> = {
  cuisine: P.meal2,
  rooms: P.room2,
  onsen: P.bath1,
  facilities: P.lounge,
  sightseeing: P.spot2,
  story: P.exterior,
  access: P.spot1,
  guide: P.exterior,
}

/** トップの大きな写真。3案が手紙で並んだときに見分けやすいよう、C案（外観 hero）とは別の写真にする（A案は景色、B案は館内） */
export const heroA = P.spot2
export const heroB = P.welcome

/** すべての写真（ギャラリー）。同じ写真は1回だけ */
export const allPhotos = [...new Set(Object.values(P).filter((x): x is string => Boolean(x)))]

/** 客室の写真（前から room1・room2。3つ目からは写真なし） */
export const roomPhotos = [P.room1, P.room2]

/** ページを開いたら一番上へ（#の場所を指すときは除く）、<html lang> を合わせる */
export function usePageSetup(lang: LangCode) {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  useEffect(() => {
    document.documentElement.lang = languages.find((l) => l.code === lang)!.htmlLang
  }, [lang])
}

/** 見本サイトであることの表示（すべてのページで必ず出す） */
export function DemoNotice({ lang }: { lang: LangCode }) {
  return (
    <p className="bg-ink px-5 py-2 text-center text-[11px] leading-relaxed text-ink-foreground/90 md:text-xs">
      <Phrases text={`${contents[lang].demo.notice}${w(lang, 'imageNote')}`} />
    </p>
  )
}

/** もう一方の言語の同じページへのリンク */
export function LangLink({ lang, v, page, className, short }: { lang: LangCode; v: Variant; page?: SitePage | 'reserve'; className: string; short?: boolean }) {
  const other = languages.find((l) => l.code !== lang)
  if (!other) return null
  return (
    <Link to={variantPath(other.code, v, page)} hrefLang={other.htmlLang} aria-label="Language" className={className}>
      <Icon name="globe" className="size-4" />
      {short ? (
        <>
          <span className="md:hidden">{other.code.toUpperCase()}</span>
          <span className="hidden md:inline">Language</span>
        </>
      ) : (
        'Language'
      )}
    </Link>
  )
}

/** スマホの画面下に、どのページでも出す電話と予約のボタン */
export function MobileBar({ lang, v }: { lang: LangCode; v: Variant }) {
  const t = contents[lang]
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[auto_1fr] gap-2 border-t bg-background/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a href={`tel:${t.reserve.phone}`} aria-label={t.ui.call} className="flex size-12 items-center justify-center border bg-background">
        <Icon name="phone" className="size-5" />
      </a>
      <Link
        to={variantPath(lang, v, 'reserve')}
        className="flex h-12 items-center justify-center gap-2 bg-accent text-sm font-bold tracking-[0.08em] text-accent-foreground"
      >
        <Icon name="calendar" className="size-4" />
        {t.ui.reserveCta}
      </Link>
    </div>
  )
}

/** 写真を大きく見る（前後の写真へ。Esc・矢印キーでも動く） */
export function Lightbox({ lang, images, start, onClose }: { lang: LangCode; images: string[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start)
  const n = images.length
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n)
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [n, onClose])
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex flex-col bg-ink/95 text-ink-foreground">
      <div className="flex items-center justify-between p-4 text-sm">
        <span>
          {i + 1} / {n}
        </span>
        <button type="button" onClick={onClose} aria-label={w(lang, 'close')} className="flex size-10 items-center justify-center">
          <Icon name="close" className="size-6" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-2">
        <img src={images[i]} alt="" className="max-h-full max-w-full object-contain" />
      </div>
      <div className="flex justify-center gap-6 p-5">
        <button type="button" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label={w(lang, 'prev')} className="flex size-12 items-center justify-center border border-ink-foreground/30">
          <Icon name="arrowRight" className="size-5 rotate-180" />
        </button>
        <button type="button" onClick={() => setI((x) => (x + 1) % n)} aria-label={w(lang, 'next')} className="flex size-12 items-center justify-center border border-ink-foreground/30">
          <Icon name="arrowRight" className="size-5" />
        </button>
      </div>
    </div>
  )
}
