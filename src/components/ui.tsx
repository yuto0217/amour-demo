import { useEffect, useRef, useState, type ReactNode, type SVGProps } from 'react'

/** スクロールして画面に入ったら、ふわっと表示する（動きを減らす設定のときは CSS 側で止める） */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

/** セクションの見出し（上に小さな英字、下に明朝体の見出し） */
export function Heading({
  kicker,
  title,
  lead,
  align = 'center',
  tone = 'light',
  as: Tag = 'h2',
}: {
  kicker: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  /** ページの一番上の見出しのときは h1 */
  as?: 'h1' | 'h2'
}) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'text-center' : ''} ${tone === 'dark' ? 'on-dark' : ''}`}>
      <p className="kicker">{kicker}</p>
      <Tag className="mt-3 font-serif text-2xl leading-relaxed font-medium md:text-3xl">
        <Phrases text={title} />
      </Tag>
      <span aria-hidden="true" className={`heading-rule mt-5 block h-px w-12 bg-current ${center ? 'mx-auto' : ''}`} />
      {lead && (
        <p
          className={`mt-6 max-w-2xl text-sm leading-loose md:text-base ${center ? 'mx-auto' : ''} ${
            tone === 'dark' ? 'text-ink-foreground/80' : 'text-muted-foreground'
          }`}
        >
          <KeepWords text={lead} />
        </p>
      )}
    </div>
  )
}

const iconPaths = {
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  ),
  mapPin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
}

export type IconName = keyof typeof iconPaths

export function Icon({ name, className = 'size-5', ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {iconPaths[name]}
    </svg>
  )
}

/**
 * 日本語の文章で、漢字の続き（宮之浦岳など）とカタカナの続き（スーパーなど）の途中で改行しないようにする。
 * word-break: auto-phrase は Chrome・Edge でしか効かないため、Safari などでも効くよう語ごとに折り返しを止める
 */
export function KeepWords({ text }: { text: string }) {
  const parts = text.split(/([\p{Script=Han}々〆]{2,8}|[\p{Script=Katakana}ー]{2,10})/u)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

/**
 * 日本語の文を文節のまとまりで折り返す（文節の途中で改行しない）。
 * Intl.Segmenter で単語に分け、ひらがなで始まる語は前の語につなげ、読点・句点の後と、漢字・カタカナ・かぎかっこで始まる語の前だけで改行できるようにする。
 * 英語など空白のある文や、Intl.Segmenter のないブラウザは KeepWords のまま。
 */
export function Phrases({ text }: { text: string }) {
  // 日本語を含まない文（英語）と、Intl.Segmenter のないブラウザは KeepWords のまま
  if (!/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text) || typeof Intl === 'undefined' || !('Segmenter' in Intl)) return <KeepWords text={text} />
  const chunks: string[] = []
  for (const { segment } of new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)) {
    const prev = chunks[chunks.length - 1]
    const last = prev?.slice(-1) ?? ''
    const first = segment.charAt(0)
    const startsWord = /[\p{Script=Han}\p{Script=Katakana}「『（]/u.test(first)
    const sameScript =
      (/\p{Script=Han}/u.test(last) && /\p{Script=Han}/u.test(first)) ||
      (/[\p{Script=Katakana}ー]/u.test(last) && /[\p{Script=Katakana}ー]/u.test(first))
    // 「バス・トイレ」「猫・小動物」のような短い語の並びは、中黒の後で切らない
    const shortAfterDot = last === '・' && segment.length <= 4
    // 「8,800円」「約15分」のように、数字の後の単位では切らない
    const afterNumber = /[0-9０-９]/.test(last)
    // 「ファミリー風呂」「ロフト付き」のように、カタカナの後の短い漢字の語では切らない
    const shortHanAfterKana = /[\p{Script=Katakana}ー]/u.test(last) && /\p{Script=Han}/u.test(first) && segment.length <= 2
    // 「お子さま連れ」「楽しみ方」「盛り付け」「お召し上がり」のように、かなの後に続く語の一部（連れ・方・付け・上がり など）では切らない
    const suffixAfterKana = /[\p{Script=Hiragana}\p{Script=Katakana}ー]/u.test(last) && /^(連れ|付|向け|込|方|様|上|合|直|続|変わ|着|継|流|焼|出|先|平|場|口)/u.test(segment)
    const canBreak =
      prev !== undefined && (/[、。」』）]/.test(last) ? !/^[、。」』）]/.test(segment) : startsWord && !sameScript && !shortAfterDot && !afterNumber && !shortHanAfterKana && !suffixAfterKana && !/[「『（おご]/.test(last))
    if (prev === undefined || canBreak) chunks.push(segment)
    else chunks[chunks.length - 1] = prev + segment
  }
  return (
    <span style={{ wordBreak: 'keep-all', overflowWrap: 'anywhere' }}>
      {chunks.map((c, i) => (
        <span key={i}>
          {i > 0 && <wbr />}
          {c}
        </span>
      ))}
    </span>
  )
}
