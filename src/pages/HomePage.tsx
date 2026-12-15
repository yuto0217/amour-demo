/**
 * トップページ（里山十帖のトップの構成を参考にした。マ・メゾンC案、2026年12月15日）
 *   大きな写真（切り替わる）と短い言葉・予約ボタン → 宿の方からのごあいさつ
 *   → 各ページへの縦に並ぶカード（ページの名前・短い説明・くわしく見る。英語の見出しは出さない）→ 宿の場所（主な行き先からの時間と地図）
 * 大きな写真には空室検索の入力欄を置かない（予約ボタンだけ）
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { photos as P } from '../assets/photos'
import { Address, HeadC, KeyTable, MapBlock, MobileBreaks, More, SiteFrame } from '../components/SiteFrame'
import { Icon, Phrases, Reveal } from '../components/ui'
import { contents, extraPages, pagePath, sitePages, type LangCode, type SitePage } from '../i18n'

/** 大きな写真（6秒ごとに切り替わる）。外観 → 館内 → 景色 */
const slides = [P.hero, P.lounge, P.spot2]

/** カードの写真（ページごと）。書いていないページのカードは写真なし */
const cardPhotos: Partial<Record<SitePage, string>> = {
  cuisine: P.meal1,
  rooms: P.room1,
  plans: P.hero,
  facilities: P.lounge,
  onsen: P.bath1,
  sightseeing: P.spot1,
  guide: P.exterior,
  access: P.spot2,
  story: P.food,
  news: P.exterior,
}

export function HomePage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000)
    return () => window.clearInterval(id)
  }, [])

  // カードは、短い説明（home.cards）を書いたページだけ。並びはタブの順 → 物語・日々の便り
  const cards = [...sitePages, ...extraPages].filter((p) => t.home.cards[p])
  const m = t.home.message

  return (
    <SiteFrame lang={lang} page="home" title={t.meta.title} description={t.meta.description}>
      {/* 大きな写真と短い言葉、予約ボタン */}
      <section className="relative isolate">
        <div className="relative h-[62svh] min-h-[22rem] overflow-hidden md:h-[calc(100svh-9rem)]">
          {slides.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              fetchPriority={i === 0 ? 'high' : undefined}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-ink/15 to-transparent" />
          <div className="on-dark absolute inset-x-0 bottom-0 px-5 pb-8 text-ink-foreground md:pb-16">
            <div className="mx-auto max-w-6xl">
              <p className="font-display text-xs tracking-[0.35em] uppercase">{t.area}</p>
              <h1 className="mt-3 font-serif text-[min(1.8rem,6.6vw)] leading-relaxed font-medium tracking-[0.1em] md:text-5xl md:leading-relaxed">
                {t.home.title.map((line) => (
                  <span key={line} className={`block ${lang === 'ja' ? 'whitespace-nowrap' : ''}`}>
                    {line}
                  </span>
                ))}
              </h1>
              <Link
                to={pagePath(lang, 'reserve')}
                className="mt-6 inline-flex h-12 items-center gap-2 bg-accent px-8 text-sm font-bold text-accent-foreground transition hover:brightness-110"
              >
                <Icon name="calendar" className="size-4" />
                {t.ui.reserveCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 宿の方からのごあいさつ（里山十帖の、開業のときの言葉と署名） */}
      <section className="px-5 py-20 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-xl leading-loose font-medium tracking-[0.06em] md:text-3xl md:leading-loose">
            <MobileBreaks text={m.heading} />
          </h2>
          {m.body.map((b) => (
            <p key={b} className="mt-6 text-left text-sm leading-loose text-muted-foreground md:text-center md:text-base">
              <Phrases text={b} />
            </p>
          ))}
          {m.signature && <p className="mt-8 text-sm">{m.signature}</p>}
        </Reveal>
      </section>

      {/* 縦に並ぶ案内のカード（里山十帖の Dining・Guest Rooms・Facilities…の more の並び）。写真は左右交互 */}
      <section className="px-5 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl divide-y border-y">
          {cards.map((p, i) => {
            const img = cardPhotos[p]
            return (
              <Reveal key={p}>
                <article className="grid items-center gap-6 py-10 md:grid-cols-2 md:gap-14 md:py-14">
                  {img && <img src={img} alt="" loading="lazy" className={`aspect-[3/2] w-full object-cover ${i % 2 ? 'md:order-2' : ''}`} />}
                  <div>
                    <h2 className="font-serif text-2xl font-medium tracking-[0.12em] text-primary md:text-3xl">{t.pages[p].title}</h2>
                    <p className="mt-4 text-sm leading-loose text-muted-foreground md:text-base">
                      <Phrases text={t.home.cards[p]!} />
                    </p>
                    <More to={pagePath(lang, p)}>{t.ui.more}</More>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* 宿の場所（里山十帖の地図と、主な行き先からの時間） */}
      <section className="bg-secondary px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <HeadC title={t.home.location.heading} />
            <p className="mt-4 text-sm leading-loose text-muted-foreground">
              <Address text={t.access.address} />
            </p>
            <div className="mt-8">
              <KeyTable rows={t.home.location.rows} labelWidth="15rem" />
            </div>
            <More to={pagePath(lang, 'access')}>{t.nav.access}</More>
          </div>
          <MapBlock lang={lang} />
        </div>
      </section>
    </SiteFrame>
  )
}
