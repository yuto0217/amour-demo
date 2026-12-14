import { useEffect, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router'
import { photos as P } from '../assets/photos'
import { formatYen } from '../booking/client'
import { pick } from '../booking/content'
import { usePlans } from '../booking/useContent'
import { SiteFrame } from '../components/SiteFrame'
import { Heading, Icon, Reveal, KeepWords } from '../components/ui'
import { contents, languages, pagePath, sitePages, type LangCode, type SitePage } from '../i18n'
import { type Content } from '../i18n/types'
import { MediaRow } from './parts'
import { NewsSection } from './NewsPage'

/**
 * 各ページへの入口のカード（写真と、写真のどこを見せるか）。
 * sitePages にあるページだけを前から6枚（温泉の宿は温泉のカードが入り、ご利用案内のカードが外れる）
 */
const cards: { page: SitePage; image: string; position?: string }[] = (
  [
    { page: 'rooms', image: P.room1 },
    { page: 'onsen', image: P.bath1 ?? P.hero },
    { page: 'cuisine', image: P.meal1 },
    { page: 'facilities', image: P.lounge },
    { page: 'sightseeing', image: P.spot1 },
    { page: 'access', image: P.exterior },
    { page: 'guide', image: P.meal2 },
  ] as const
)
  .filter((card) => sitePages.includes(card.page))
  .slice(0, 6)

/**
 * WELCOME の写真（about.sections の並び順に1枚ずつ、3枚）。紹介の中身に合う写真を選ぶ。
 * 合う写真がなければ写真ライブラリから探し、なければ生成して photos に足す（CLAUDE.md の「WELCOME の作り方」）
 */
const welcomePhotos = [P.exterior, P.welcome, P.lounge]

/** 土地の魅力（LOCAL）の写真（about.local.items の並び順） */
const localPhotos = [P.meadow, P.spot1, P.spot2]

/**
 * トップページ：大きな写真で宿の雰囲気を伝える（予約はヘッダー・スマホ下部のボタンから）。
 * 下に、お知らせ・WELCOME（小見出しつきの3つの紹介と写真3枚）・土地の魅力（LOCAL）・各ページへの入口・宿泊プラン（管理画面で更新）
 */
export function HomePage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const a = t.about
  /** トップの言葉・WELCOME の小見出しのうち、いちばん長い行の文字数（スマホで行の途中で改行しない文字の大きさに使う） */
  const heroTitleChars = Math.max(...t.home.title.map((line) => [...line].length))
  const welcomeTitleChars = Math.max(...a.sections.map((sec) => [...sec.title].length))
  const locale = languages.find((l) => l.code === lang)!.htmlLang
  const plans = usePlans()
  const { hash } = useLocation()
  // 以前の「宿について」の URL（/about）から来たときは、WELCOME の場所を見せる
  useEffect(() => {
    if (hash === '#about') document.getElementById('about')?.scrollIntoView()
  }, [hash])

  return (
    <SiteFrame lang={lang} page="home" title={t.meta.title} description={t.meta.description}>
      {/* 大きな写真（ゆっくり寄っていく動き） */}
      <section className="relative isolate flex min-h-[calc(100svh-7rem)] flex-col justify-end overflow-hidden md:min-h-[calc(100svh-6rem)]">
        <img
          src={P.hero}
          alt=""
          width={1536}
          height={864}
          fetchPriority="high"
          className="slow-zoom absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-ink/20 md:bg-linear-to-r md:from-ink/80 md:via-ink/30 md:to-transparent" />
        {/* 広い画面では説明が写真の右側まで伸びるため、下からも暗くして読めるようにする */}
        <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-1/2 bg-linear-to-t from-ink/70 to-transparent md:block" />
        <div className="on-dark mx-auto w-full max-w-7xl px-5 pt-20 pb-16 text-ink-foreground md:px-10 md:pb-28">
          <p className="kicker">{heroKicker(t)}</p>
          {/* アムール：日本語のトップの言葉は、スマホでも1行ずつ（2行）で収める（Yuto の指示、2026年12月14日）。
              いちばん長い行の文字数（--n）と字間（0.12em）から、画面の幅に収まる大きさまで文字を小さくする */}
          <h1
            className={`mt-4 font-serif leading-snug font-medium tracking-[0.12em] md:leading-[1.45] ${
              lang === 'ja'
                ? 'text-[length:min(2.1rem,calc((100vw-2.75rem)/(var(--n)*1.12)))] whitespace-nowrap md:text-[length:min(3.75rem,calc((100vw-5.5rem)/(var(--n)*1.12)))]'
                : 'text-[min(2.1rem,7vw)] md:text-6xl'
            }`}
            style={{ '--n': heroTitleChars } as CSSProperties}
          >
            {t.home.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          {/* 広い画面では横いっぱい（文章の枠いっぱい）まで使い、1文の途中では折り返さない（文ごとに inline-block）。スマホは今のまま */}
          <p className="mt-6 max-w-md text-sm leading-loose text-ink-foreground/90 md:max-w-none md:text-base">
            {t.home.lead.split(/(?<=[。.])\s*/).map((sentence, i) => (
              <span key={i} className="md:inline-block">
                <KeepWords text={sentence} />
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* お知らせ（管理画面で更新。1件もなければ出さない）。宿の紹介より先に見せる */}
      <NewsSection lang={lang} />

      {/* WELCOME：小見出しつきの3つの紹介を、写真と左右交互に並べる（写真は画面の端まで大きく） */}
      <section id="about" className="scroll-mt-32 overflow-x-clip px-5 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Heading kicker="WELCOME" title={t.home.introHeading} />
          </Reveal>
          <ol className="mt-12 space-y-16 md:mt-16 md:space-y-24">
            {a.sections.map((sec, i) => (
              <li key={sec.title}>
                <MediaRow image={welcomePhotos[i % welcomePhotos.length]} reverse={i % 2 === 1} wideText>
                  {/* アムール：日本語の小見出しはスマホでも1行に収める（Yuto の指示、2026年12月14日。三国荘と同じ）。
                      いちばん長い小見出しの文字数（--n）で、画面の幅に収まる大きさまで文字を小さくする。広い画面は今までどおり */}
                  <h3
                    className={`font-serif leading-relaxed font-medium md:text-2xl ${
                      lang === 'ja'
                        ? 'text-[length:min(1.25rem,calc((100vw-2.75rem)/var(--n)))] whitespace-nowrap md:whitespace-normal'
                        : 'text-xl'
                    }`}
                    style={{ '--n': welcomeTitleChars } as CSSProperties}
                  >
                    {/* 読点のあとでだけ改行する */}
                    {sec.title.split(/(?<=、)/).map((phrase) => (
                      <span key={phrase} className="inline-block">
                        <KeepWords text={phrase} />
                      </span>
                    ))}
                  </h3>
                  <div className="mt-4 space-y-4 text-sm leading-loose text-muted-foreground md:text-base">
                    {sec.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </MediaRow>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 土地の魅力（LOCAL）：WELCOME のすぐ後の別の区切り。縦長の写真に文字を重ねる（PC では画面の幅いっぱい近くまで） */}
      <section id="local" className="scroll-mt-32 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[96rem]">
          <Reveal>
            <Heading kicker="LOCAL" title={a.local.heading} lead={a.local.lead} />
          </Reveal>
          <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
            {a.local.items.map((item, i) => (
              <li key={item.title} className={i === 1 ? 'md:translate-y-10' : ''}>
                <Reveal>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-lg lg:aspect-[3/4]">
                    <img src={localPhotos[i % 3]} alt="" loading="lazy" className="size-full object-cover" />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground md:p-8">
                      <h3 className="font-serif text-xl md:text-2xl">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-foreground/85 md:text-base">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 各ページへの入口（PC では画面の幅いっぱい近くまで写真を大きく） */}
      <section className="relative isolate overflow-hidden px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[96rem]">
          <Reveal>
            <Heading kicker="EXPLORE" title={t.home.cardsHeading} />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 md:gap-6 lg:grid-cols-3">
            {cards.map((card, i) => (
              <li key={card.page} className={i % 3 === 1 ? 'lg:translate-y-8' : ''}>
                <Link
                  to={pagePath(lang, card.page)}
                  className={`group relative block aspect-[4/5] overflow-hidden shadow-md sm:aspect-[4/3] lg:aspect-[4/5] rounded-sm`}
                >
                  <img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                    style={{ objectPosition: card.position ?? 'center' }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ink-foreground md:p-8">
                    <p className="font-serif text-xl md:text-2xl">{t.nav[card.page]}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-ink-foreground">
                      {t.ui.more}
                      <Icon name="arrowRight" className="size-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 宿泊プラン（管理画面で更新した内容） */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Heading kicker="PLANS" title={t.pages.plans.title} lead={t.pages.plans.lead} />
          </Reveal>
          <ul className="mt-12 flex flex-col gap-5 md:flex-row md:flex-wrap md:justify-center">
            {plans.data?.slice(0, 3).map((plan) => (
              <li key={plan.id} className="md:w-[calc((100%-2.5rem)/3)]">
                <Link
                  to={`${pagePath(lang, 'reserve')}?plan=${encodeURIComponent(plan.id)}`}
                  className="flex h-full flex-col rounded-sm border border-t-2 border-t-primary bg-card p-7 shadow-md transition hover:shadow-lg"
                >
                  <h3 className="font-serif text-lg font-medium">{pick(plan.name, lang)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{pick(plan.desc, lang)}</p>
                  <p className="mt-6 font-serif text-2xl text-primary">
                    <span className="mr-2 align-middle font-sans text-xs text-muted-foreground">
                      {t.plans.perPerson}
                    </span>
                    {formatYen(plan.price, locale)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    {t.plans.book}
                    <Icon name="arrowRight" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              to={pagePath(lang, 'plans')}
              className="inline-flex h-11 items-center gap-2 rounded-full border bg-card px-6 text-sm transition hover:bg-secondary"
            >
              {t.nav.plans}
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteFrame>
  )
}

/** ヒーローの英字の添え字。英語のページがあれば英語の宿名、日本語だけの宿は地名の英字（area） */
function heroKicker(t: Content) {
  const en = (contents as Partial<Record<string, Content>>).en
  return (en ? en.innName : t.area).toUpperCase()
}
