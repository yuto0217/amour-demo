/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておくプラン（公式の通常料金表のいちばん安い大人1名の料金・税サービス料込み。すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, desc_ja, desc_en, sort_order) VALUES
    ('dinner', 'room', 12000, '1泊2食付き', 'Dinner and breakfast',
      '高原野菜を使った洋食のフルコースの夕食と、手作りの焼きたてパンの朝食が付きます。大人1名の料金です（税・サービス料込み）。休前日・少人数でのご利用・年末年始は料金が変わります。チェックインは15:00〜18:00です。',
      'Includes a Western full-course dinner with highland vegetables and a breakfast of homemade fresh-baked bread. Price per adult (tax and service charge included). Prices differ on nights before holidays, for small groups and over the New Year. Check-in 15:00–18:00.', 10),
    ('breakfast', 'room', 7800, '1泊朝食付き', 'Bed and breakfast',
      '手作りの焼きたてパンの朝食が付きます。大人1名の料金です（税・サービス料込み）。休前日・少人数でのご利用・年末年始は料金が変わります。チェックインは17:00〜22:30です。',
      'Includes a breakfast of homemade fresh-baked bread. Price per adult (tax and service charge included). Prices differ on nights before holidays, for small groups and over the New Year. Check-in 17:00–22:30.', 20),
    ('roomonly', 'room', 6000, '素泊まり', 'Room only',
      'お食事なしのプランです。大人1名の料金です（税・サービス料込み）。休前日・少人数でのご利用・年末年始は料金が変わります。チェックインは17:00〜22:30です。',
      'No meals. Price per adult (tax and service charge included). Prices differ on nights before holidays, for small groups and over the New Year. Check-in 17:00–22:30.', 30)`,

  // 2026年12月21日（3役のレビュー）：料金の決まりはページの下の注に1回だけ書き、説明は中身とチェックインの時間だけにした。宿の方が書き換えていない説明だけを直す
  `UPDATE plans SET desc_ja = '高原野菜を使った洋食のフルコースの夕食と、手作りの焼きたてパンの朝食が付きます。チェックインは、15:00〜18:00です。', desc_en = 'Includes a Western-style full-course dinner with highland vegetables and a breakfast of homemade fresh-baked bread. Check-in 15:00–18:00.' WHERE id = 'dinner' AND desc_ja = '高原野菜を使った洋食のフルコースの夕食と、手作りの焼きたてパンの朝食が付きます。大人1名の料金です（税・サービス料込み）。休前日・少人数でのご利用・年末年始は料金が変わります。チェックインは15:00〜18:00です。'`,
  `UPDATE plans SET desc_ja = '手作りの焼きたてパンの朝食が付きます。チェックインは、17:00〜22:30です。', desc_en = 'Includes a breakfast of homemade fresh-baked bread. Check-in 17:00–22:30.' WHERE id = 'breakfast' AND desc_ja = '手作りの焼きたてパンの朝食が付きます。大人1名の料金です（税・サービス料込み）。休前日・少人数でのご利用・年末年始は料金が変わります。チェックインは17:00〜22:30です。'`,
  `UPDATE plans SET desc_ja = 'お食事なしのプランです。チェックインは、17:00〜22:30です。', desc_en = 'No meals. Check-in 17:00–22:30.' WHERE id = 'roomonly' AND desc_ja = 'お食事なしのプランです。大人1名の料金です（税・サービス料込み）。休前日・少人数でのご利用・年末年始は料金が変わります。チェックインは17:00〜22:30です。'`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}
