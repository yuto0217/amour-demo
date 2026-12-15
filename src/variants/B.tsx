/**
 * B案（/b）：アマン東京の公式サイトの構造を参考にした案（構造だけ。色・書体・文章・写真は写さない）
 *   大きな写真と広い余白、短く静かな文。区切りはどれも「写真 → 小さな分類 → 名前 → 1〜2文 → くわしく／空室を確認」の同じ型
 *   どのページも最後に同じ連絡先の帯（住所・電話・空室を確認）
 *   英語の見出し・ラベルは日本語のページには出さない（Yuto の指示、2026年12月15日）
 * 中身は C案（/）と同じ src/i18n/。B案だけの言葉は Content の variants.b
 */
import { useRef, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import { photos as P } from '../assets/photos'
import { Address, KeyTable, MapBlock } from '../components/SiteFrame'
import { Icon, Phrases, Reveal } from '../components/ui'
import { contents, creatorUrl, type LangCode, type SitePage } from '../i18n'
import { ReservePage } from '../ReservePage'
import { allPhotos, DemoNotice, heroB, LangLink, MobileBar, navName, pagePhotos, pagesB, roomPhotos, usePageSetup, variantPath, w } from './shared'

const to = (lang: LangCode, page?: SitePage | 'reserve', hash?: string) => variantPath(lang, 'b', page, hash)

/* ================= 枠 ================= */

/** overlay：トップだけ、ヘッダーを写真の上に重ねる（白い文字） */
function FrameB({ lang, page, title, overlay, children }: { lang: LangCode; page?: SitePage | 'reserve'; title?: string; overlay?: boolean; children: ReactNode }) {
  usePageSetup(lang)
  const t = contents[lang]
  return (
    <div className={page === 'reserve' ? '' : 'pb-20 md:pb-0'}>
      <title>{`${title ? `${title}｜` : ''}${t.innName}（B案）`}</title>
      <meta name="description" content={t.meta.description} />
      <DemoNotice lang={lang} />
      <header
        className={
          overlay
            ? 'on-dark absolute inset-x-0 z-40 bg-linear-to-b from-ink/55 to-transparent text-ink-foreground'
            : 'sticky top-0 z-40 bg-background/95 backdrop-blur'
        }
      >
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
          <LangLink lang={lang} v="b" page={page} short className="inline-flex h-10 items-center gap-1.5 text-xs tracking-[0.12em]" />
          {!overlay && (
            <Link to={to(lang)} className="absolute left-1/2 max-w-[56%] -translate-x-1/2 truncate text-center font-serif text-[15px] tracking-[0.2em] md:text-xl">
              {t.innName}
            </Link>
          )}
          <Link
            to={to(lang, 'reserve')}
            className="hidden h-10 items-center bg-accent px-6 text-xs tracking-[0.2em] text-accent-foreground transition hover:brightness-110 md:inline-flex"
          >
            {t.ui.reserveCta}
          </Link>
          <span className="w-10 md:hidden" aria-hidden="true" />
        </div>
        <nav aria-label={t.ui.menu} className={overlay ? 'border-y border-ink-foreground/25' : 'border-y'}>
          <ul className="no-scrollbar mx-auto flex w-fit max-w-full overflow-x-auto px-2 text-[13px] tracking-[0.1em] md:gap-4">
            {pagesB.map((p) => (
              <li key={p} className="shrink-0">
                <NavLink
                  to={to(lang, p)}
                  className={({ isActive }) =>
                    `flex h-11 items-center border-b px-3 whitespace-nowrap transition-colors ${overlay ? 'border-transparent text-ink-foreground/90' : isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`
                  }
                >
                  {navName(lang, 'b', p)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">{children}</main>

      {page !== 'reserve' && <ContactBand lang={lang} />}

      <footer className="on-dark bg-ink px-5 pt-12 pb-10 text-ink-foreground">
        <div className="mx-auto max-w-6xl text-center">
          <p className="font-serif text-lg tracking-[0.3em]">{t.innName}</p>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-xs tracking-[0.1em]">
            {pagesB.map((p) => (
              <li key={p}>
                <Link to={to(lang, p)} className="text-ink-foreground/75 hover:text-ink-foreground">
                  {navName(lang, 'b', p)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-2 border-t border-ink-foreground/15 pt-6 text-xs text-ink-foreground/60 sm:flex-row sm:justify-between">
            <a href={creatorUrl} className="underline underline-offset-2 hover:text-ink-foreground">
              {t.footer.credit}
            </a>
            <p>© 2026 {t.innName}</p>
          </div>
        </div>
      </footer>

      {page !== 'reserve' && <MobileBar lang={lang} v="b" />}
    </div>
  )
}

/** どのページの最後にも出す連絡先の帯 */
function ContactBand({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  return (
    <section className="border-t px-5 py-16 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="font-serif text-xl tracking-[0.2em] md:text-2xl">{t.innName}</h2>
        <div className="mt-10 grid gap-8 text-sm leading-relaxed md:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.2em] text-muted-foreground">{w(lang, 'address')}</p>
            <p className="mt-3">
              <Address text={t.access.address} />
            </p>
            <Link to={to(lang, 'access')} className="mt-3 inline-block underline underline-offset-4">
              {w(lang, 'directions')}
            </Link>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-muted-foreground">{w(lang, 'phone')}</p>
            <a href={`tel:${t.reserve.phone}`} className="mt-3 block">
              TEL {t.reserve.phone}
            </a>
            {t.reserve.hours && <p className="mt-1 text-xs text-muted-foreground">{t.reserve.hours}</p>}
          </div>
        </div>
        <p className="mt-10">
          <CheckB lang={lang} />
        </p>
      </div>
    </section>
  )
}

/** ページの上：画面いっぱいの写真 → ページ名 → 短い紹介 */
function TitleB({ lang, page, image }: { lang: LangCode; page: SitePage; image?: string }) {
  const lead = contents[lang].pages[page].lead
  return (
    <>
      {image && <img src={image} alt="" fetchPriority="high" className="h-[46svh] w-full object-cover md:h-[66svh]" />}
      <section className="px-5 pt-14 pb-6 text-center md:pt-20">
        <h1 className="font-serif text-2xl font-medium tracking-[0.15em] md:text-4xl">{navName(lang, 'b', page)}</h1>
        {lead && (
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-loose text-muted-foreground md:text-base">
            <Phrases text={lead} />
          </p>
        )}
      </section>
    </>
  )
}

/** 小さな分類と名前 */
function LabelB({ label, children, as: Tag = 'h2' }: { label?: string; children: string; as?: 'h2' | 'h3' }) {
  return (
    <div>
      {label && <p className="mb-3 text-xs tracking-[0.25em] text-primary">{label}</p>}
      <Tag className="font-serif text-2xl leading-relaxed font-medium tracking-[0.05em] md:text-3xl">
        <Phrases text={children} />
      </Tag>
    </div>
  )
}

function MoreB({ to: href, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={href} className="inline-flex h-11 items-center gap-2 border-b border-foreground text-sm tracking-[0.08em] transition hover:gap-3">
      {children}
      <Icon name="arrowRight" className="size-3.5" />
    </Link>
  )
}

function CheckB({ lang }: { lang: LangCode }) {
  return (
    <Link to={to(lang, 'reserve')} className="inline-flex h-12 items-center bg-accent px-9 text-sm tracking-[0.15em] text-accent-foreground transition hover:brightness-110">
      {w(lang, 'check')}
    </Link>
  )
}

/** 写真と文を並べる区切り（写真は左右交互） */
function FeatureB({ img, flip, children }: { img?: string; flip?: boolean; children: ReactNode }) {
  return (
    <Reveal>
      <article className="grid items-center gap-8 md:grid-cols-[3fr_2fr] md:gap-16">
        {img && <img src={img} alt="" loading="lazy" className={`aspect-[4/3] w-full object-cover md:aspect-[3/2] ${flip ? 'md:order-2' : ''}`} />}
        <div className={img ? '' : 'md:col-span-2'}>{children}</div>
      </article>
    </Reveal>
  )
}

/* ================= トップ ================= */

export function HomeB({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const b = t.variants.b
  const strip = useRef<HTMLUListElement>(null)
  const features = pagesB.filter((p) => p !== 'rooms' && p !== 'access')
  const scroll = (dir: number) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <FrameB lang={lang} overlay>
      {/* 画面いっぱいの写真に、宿名と1行の言葉（ヘッダーは写真の上に重ねる） */}
      <section className="relative isolate h-[calc(100svh-5.5rem)] min-h-[28rem] overflow-hidden md:h-[calc(100svh-2.5rem)]">
        <img src={heroB} alt="" fetchPriority="high" className="slow-zoom absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/35" />
        <div className="on-dark flex h-full flex-col items-center justify-center px-5 pt-16 text-center text-ink-foreground">
          <h1
            className="font-serif font-normal tracking-[0.25em] whitespace-nowrap md:text-5xl!"
            style={{ fontSize: `min(1.9rem, calc((100vw - 2.5rem) / ${(t.innName.length * 1.25).toFixed(2)}))` }}
          >
            {t.innName}
          </h1>
          <span aria-hidden="true" className="my-6 block h-10 w-px bg-ink-foreground/70" />
          <p className="font-serif text-[min(1.05rem,4.4vw)] tracking-[0.25em] md:text-xl">{b.hero}</p>
        </div>
      </section>

      {/* 宿名と紹介 */}
      <section className="px-5 py-24 md:py-36">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm leading-[2.2] text-muted-foreground md:text-base md:leading-[2.2]">
            <Phrases text={b.intro} />
          </p>
        </Reveal>
      </section>

      {/* 写真の帯（横にスワイプ） */}
      <section className="pb-24 md:pb-36">
        <ul ref={strip} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:gap-5 md:px-10">
          {allPhotos.map((src) => (
            <li key={src} className="w-[82%] shrink-0 snap-center md:w-[42%]">
              <img src={src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center gap-4">
          <button type="button" onClick={() => scroll(-1)} aria-label={w(lang, 'prev')} className="flex size-11 items-center justify-center border">
            <Icon name="arrowRight" className="size-4 rotate-180" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={w(lang, 'next')} className="flex size-11 items-center justify-center border">
            <Icon name="arrowRight" className="size-4" />
          </button>
        </div>
      </section>

      {/* 客室 */}
      <section className="border-t px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
          {t.rooms.items.slice(0, 3).map((r, i) => (
            <FeatureB key={r.name} img={roomPhotos[i]} flip={i % 2 === 1}>
              <LabelB label={w(lang, 'room')}>{r.name}</LabelB>
              <p className="mt-5 text-sm leading-loose text-muted-foreground">
                <Phrases text={r.text} />
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <CheckB lang={lang} />
                <MoreB to={to(lang, 'rooms')}>{t.ui.more}</MoreB>
              </div>
            </FeatureB>
          ))}
        </div>
      </section>

      {/* 特集（お食事・温泉・過ごし方・ストーリー） */}
      <section className="border-t px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
          {features.map((p, i) => (
            <FeatureB key={p} img={pagePhotos[p]} flip={i % 2 === 0}>
              <LabelB>{navName(lang, 'b', p)}</LabelB>
              <p className="mt-5 text-sm leading-loose text-muted-foreground">
                <Phrases text={t.home.cards[p] ?? t.pages[p].lead} />
              </p>
              <div className="mt-8">
                <MoreB to={to(lang, p)}>{t.ui.more}</MoreB>
              </div>
            </FeatureB>
          ))}
        </div>
      </section>

      {/* アクセス */}
      <section className="border-t px-5 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
          <MapBlock lang={lang} className="aspect-[4/3]" />
          <div>
            <LabelB label={navName(lang, 'b', 'access')}>{t.home.location.heading}</LabelB>
            <p className="mt-5 text-sm leading-loose text-muted-foreground">
              <Address text={t.access.address} />
            </p>
            <div className="mt-6">
              <KeyTable rows={t.home.location.rows} labelWidth="12rem" />
            </div>
          </div>
        </div>
      </section>

      {/* 締めの言葉 */}
      <section className="border-t bg-secondary px-5 py-24 text-center md:py-32">
        <Reveal className="mx-auto max-w-2xl">
          <p className="font-serif text-lg leading-loose md:text-2xl md:leading-loose">
            <Phrases text={b.closing} />
          </p>
          <p className="mt-10">
            <CheckB lang={lang} />
          </p>
        </Reveal>
      </section>
    </FrameB>
  )
}

/* ================= 各ページ ================= */

function PageShell({ lang, page, children }: { lang: LangCode; page: SitePage; children: ReactNode }) {
  return (
    <FrameB lang={lang} page={page} title={navName(lang, 'b', page)}>
      <TitleB lang={lang} page={page} image={pagePhotos[page]} />
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 md:space-y-28 md:py-24">{children}</div>
    </FrameB>
  )
}

export function RoomsB({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const L = t.rooms.labels
  return (
    <PageShell lang={lang} page="rooms">
      {t.rooms.items.map((r, i) => (
        <FeatureB key={r.name} img={roomPhotos[i]} flip={i % 2 === 1}>
          <LabelB label={w(lang, 'room')}>{r.name}</LabelB>
          <p className="mt-5 text-sm leading-loose text-muted-foreground">
            <Phrases text={r.text} />
          </p>
          <div className="mt-6">
            <KeyTable
              labelWidth="5rem"
              rows={[
                { label: L.capacity, value: r.capacity },
                { label: L.size, value: r.size },
                { label: L.beds, value: r.beds },
                { label: L.view, value: r.view },
                { label: L.facilities, value: r.facilities.join('・') },
              ]}
            />
          </div>
          <p className="mt-8">
            <CheckB lang={lang} />
          </p>
        </FeatureB>
      ))}
      {t.rooms.amenities.items.length > 0 && (
        <section className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-xl tracking-[0.1em] md:text-2xl">{t.rooms.amenities.heading}</h2>
          <ul className="mt-8 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {t.rooms.amenities.items.map((x) => (
              <li key={x}>
                <Phrases text={x} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  )
}

export function CuisineB({ lang }: { lang: LangCode }) {
  const c = contents[lang].cuisine
  const photos = [P.meal1, P.food]
  return (
    <PageShell lang={lang} page="cuisine">
      {c.meals.map((m, i) => (
        <FeatureB key={m.name} img={photos[i]} flip={i % 2 === 1}>
          <LabelB label={m.style || contents[lang].nav.cuisine}>{m.name}</LabelB>
          <p className="mt-5 text-sm leading-loose text-muted-foreground">
            <Phrases text={m.text} />
          </p>
          {m.time && <p className="mt-4 text-sm">{m.time}</p>}
        </FeatureB>
      ))}
      <section className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-xl tracking-[0.1em] md:text-2xl">{c.menu.heading}</h2>
        <ul className="mt-8 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {c.menu.items.map((x) => (
            <li key={x}>
              <Phrases text={x} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm leading-relaxed">
          <Phrases text={c.allergy.text} />
        </p>
      </section>
    </PageShell>
  )
}

export function OnsenB({ lang }: { lang: LangCode }) {
  const o = contents[lang].onsen
  if (!o) return null
  const photos = [P.bath1, P.bath2]
  return (
    <PageShell lang={lang} page="onsen">
      {o.baths.map((b, i) => (
        <FeatureB key={b.name} img={photos[i]} flip={i % 2 === 1}>
          <LabelB label={contents[lang].nav.onsen}>{b.name}</LabelB>
          <p className="mt-5 text-sm leading-loose text-muted-foreground">
            <Phrases text={b.text} />
          </p>
          {b.hours && <p className="mt-4 text-sm">{b.hours}</p>}
        </FeatureB>
      ))}
      <section className="mx-auto max-w-3xl">
        <h2 className="text-center font-serif text-xl tracking-[0.1em] md:text-2xl">{o.spring.heading}</h2>
        <div className="mt-8">
          <KeyTable rows={o.spring.items} />
        </div>
      </section>
    </PageShell>
  )
}

/** 過ごし方：館内で → 周辺で */
export function SightseeingB({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const facilityPhotos = [P.lounge, P.meal2]
  const spotPhotos = [P.spot1, P.spot2]
  return (
    <PageShell lang={lang} page="sightseeing">
      {t.facilities.items.slice(0, 2).map((f, i) => (
        <FeatureB key={f.name} img={facilityPhotos[i]} flip={i % 2 === 1}>
          <LabelB label={w(lang, 'facilitiesHead')}>{f.name}</LabelB>
          <p className="mt-5 text-sm leading-loose text-muted-foreground">
            <Phrases text={f.text} />
          </p>
        </FeatureB>
      ))}
      {t.sightseeing.spots
        .filter((s) => s.text)
        .slice(0, 2)
        .map((s, i) => (
          <FeatureB key={s.name} img={spotPhotos[i]} flip={i % 2 === 0}>
            <LabelB label={[w(lang, 'spotsHead'), s.distance].filter(Boolean).join('・')}>{s.name}</LabelB>
            <p className="mt-5 text-sm leading-loose text-muted-foreground">
              <Phrases text={s.text} />
            </p>
          </FeatureB>
        ))}
      <section className="mx-auto max-w-3xl">
        <h2 className="text-center font-serif text-xl tracking-[0.1em] md:text-2xl">{w(lang, 'nearby')}</h2>
        <div className="mt-8">
          <KeyTable labelWidth="14rem" rows={t.sightseeing.spots.map((s) => ({ label: s.name, value: s.distance || s.text }))} />
        </div>
      </section>
    </PageShell>
  )
}

export function StoryB({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const photos = [P.exterior, P.welcome, P.food, P.spot1, P.spot2]
  return (
    <PageShell lang={lang} page="story">
      {t.story.chapters.map((c, i) => (
        <FeatureB key={c.title} img={photos[i]} flip={i % 2 === 1}>
          <h2 className="font-serif text-xl leading-relaxed font-medium md:text-2xl">
            <Phrases text={c.title} />
          </h2>
          {c.body.map((b) => (
            <p key={b} className="mt-5 text-sm leading-loose text-muted-foreground">
              <Phrases text={b} />
            </p>
          ))}
        </FeatureB>
      ))}
    </PageShell>
  )
}

/** アクセス・お問い合わせ：住所と地図 → 行き方 → 駐車場 → ご利用の決まり */
export function AccessB({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const a = t.access
  return (
    <PageShell lang={lang} page="access">
      <section className="grid gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <MapBlock lang={lang} />
        <div>
          <p className="text-xs tracking-[0.2em] text-muted-foreground">{w(lang, 'address')}</p>
          <p className="mt-3 text-sm leading-loose">
            <Address text={a.address} />
          </p>
          <div className="mt-8">
            <KeyTable rows={[...a.routes, { label: a.parking.heading, value: a.parking.text }]} labelWidth="6rem" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl">
        <h2 className="text-center font-serif text-xl tracking-[0.1em] md:text-2xl">{t.guide.info.heading}</h2>
        <div className="mt-8">
          <KeyTable rows={t.guide.info.items} />
        </div>
      </section>
    </PageShell>
  )
}

export function ReserveB({ lang }: { lang: LangCode }) {
  return (
    <ReservePage
      lang={lang}
      homePath={to(lang)}
      frame={(children) => (
        <FrameB lang={lang} page="reserve" title={contents[lang].booking.title}>
          {children}
        </FrameB>
      )}
    />
  )
}

export const pagesComponentsB: Partial<Record<SitePage, (props: { lang: LangCode }) => ReactNode>> = {
  rooms: RoomsB,
  cuisine: CuisineB,
  onsen: OnsenB,
  sightseeing: SightseeingB,
  story: StoryB,
  access: AccessB,
}
