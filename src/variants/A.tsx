/**
 * A案（/a）：星のや軽井沢の公式サイトの構造を参考にした案（構造だけ。色・書体・文章・写真は写さない）
 *   短い言葉と写真。見出しは日本語だけ。情報は「項目：内容」の表で見せ、どのページも最後は予約への帯
 *   トップ：写真と短い言葉（写真の枚数からギャラリー）→ コンセプトの小見出し3つ → 客室のカード（表・詳細・この部屋の予約に進む）
 *     → 特集への入口 → 周辺の見どころ → アクセス → 基本情報の表
 * 中身は C案（/）と同じ src/i18n/。A案だけの言葉は Content の variants.a
 */
import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import { photos as P } from '../assets/photos'
import { Address, KeyTable, MapBlock } from '../components/SiteFrame'
import { Icon, Phrases, Reveal } from '../components/ui'
import { contents, creatorUrl, type LangCode, type SitePage } from '../i18n'
import { ReservePage } from '../ReservePage'
import {
  allPhotos,
  DemoNotice,
  heroA,
  LangLink,
  Lightbox,
  MobileBar,
  navName,
  pagePhotos,
  pagesA,
  roomPhotos,
  usePageSetup,
  variantPath,
  w,
} from './shared'

const to = (lang: LangCode, page?: SitePage | 'reserve', hash?: string) => variantPath(lang, 'a', page, hash)

/* ================= 枠 ================= */

function FrameA({ lang, page, title, children }: { lang: LangCode; page?: SitePage | 'reserve'; title?: string; children: ReactNode }) {
  usePageSetup(lang)
  const t = contents[lang]
  return (
    <div className={page === 'reserve' ? '' : 'pb-20 md:pb-0'}>
      <title>{`${title ? `${title}｜` : ''}${t.innName}（A案）`}</title>
      <meta name="description" content={t.meta.description} />
      <DemoNotice lang={lang} />
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 md:h-16 md:px-8">
          <Link to={to(lang)} className="min-w-0 truncate font-serif text-base font-medium tracking-[0.1em] md:text-lg">
            {t.innName}
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            <LangLink lang={lang} v="a" page={page} className="inline-flex h-10 items-center gap-1.5 px-2 text-xs md:text-sm" />
            <Link
              to={to(lang, 'reserve')}
              className="hidden h-10 items-center gap-1.5 bg-accent px-6 text-sm font-bold text-accent-foreground transition hover:brightness-110 md:inline-flex"
            >
              <Icon name="search" className="size-4" />
              {t.ui.reserveCta}
            </Link>
          </div>
        </div>
        <nav aria-label={t.ui.menu} className="border-y">
          <ul className="no-scrollbar mx-auto flex w-fit max-w-full overflow-x-auto px-2 text-[13px] md:gap-4 md:text-sm">
            {pagesA.map((p) => (
              <li key={p} className="shrink-0">
                <NavLink
                  to={to(lang, p)}
                  className={({ isActive }) =>
                    `flex h-11 items-center px-3 whitespace-nowrap transition-colors hover:text-primary ${isActive ? 'font-bold text-primary' : ''}`
                  }
                >
                  {navName(lang, 'a', p)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">{children}</main>

      {page !== 'reserve' && <SearchBand lang={lang} />}

      <footer className="on-dark bg-ink px-5 pt-12 pb-10 text-ink-foreground">
        <div className="mx-auto max-w-6xl">
          <p className="font-serif text-lg tracking-[0.12em]">{t.innName}</p>
          <p className="mt-3 text-xs leading-relaxed text-ink-foreground/70">
            <Address text={t.access.address} />
          </p>
          <p className="mt-1 text-xs text-ink-foreground/70">TEL {t.reserve.phone}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs">
            {pagesA.map((p) => (
              <li key={p}>
                <Link to={to(lang, p)} className="text-ink-foreground/75 hover:text-ink-foreground">
                  {navName(lang, 'a', p)}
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

      {page !== 'reserve' && <MobileBar lang={lang} v="a" />}
    </div>
  )
}

/** どのページの最後にも出す、予約への帯 */
function SearchBand({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  return (
    <section className="border-t bg-secondary px-5 py-14 text-center md:py-16">
      <p className="font-serif text-xl font-medium md:text-2xl">{t.innName}</p>
      <p className="mt-3 text-sm text-muted-foreground">
        <Phrases text={w(lang, 'searchBand')} />
      </p>
      <Link
        to={to(lang, 'reserve')}
        className="mt-6 inline-flex h-12 items-center gap-2 bg-accent px-10 text-sm font-bold text-accent-foreground transition hover:brightness-110"
      >
        <Icon name="search" className="size-4" />
        {t.ui.reserveCta}
      </Link>
      <p className="mt-4 text-xs text-muted-foreground">
        {w(lang, 'phoneBand')}{' '}
        <a href={`tel:${t.reserve.phone}`} className="underline underline-offset-2">
          TEL {t.reserve.phone}
        </a>
        {t.reserve.hours && `（${t.reserve.hours}）`}
      </p>
    </section>
  )
}

/** ページ名とひとことの副題（写真の帯は置かない） */
function TitleA({ lang, page }: { lang: LangCode; page: SitePage }) {
  const lead = contents[lang].pages[page].lead
  return (
    <section className="px-5 pt-12 pb-8 md:pt-20 md:pb-12">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="font-serif text-2xl font-medium tracking-[0.12em] md:text-4xl">{navName(lang, 'a', page)}</h1>
        {lead && (
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-loose text-muted-foreground">
            <Phrases text={lead} />
          </p>
        )}
      </div>
    </section>
  )
}

function HeadA({ title, sub, id }: { title: string; sub?: string; id?: string }) {
  return (
    <div id={id} className="scroll-mt-32 text-center">
      <h2 className="font-serif text-xl font-medium tracking-[0.1em] md:text-3xl">
        <Phrases text={title} />
      </h2>
      {sub && (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-loose text-muted-foreground">
          <Phrases text={sub} />
        </p>
      )}
    </div>
  )
}

function TextLink({ to: href, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={href} className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 text-sm transition hover:gap-2.5">
      {children}
      <Icon name="arrowRight" className="size-3.5" />
    </Link>
  )
}

/* ================= トップ ================= */

export function HomeA({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const a = t.variants.a
  const [open, setOpen] = useState<number | null>(null)
  const features = pagesA.filter((p) => p !== 'rooms' && p !== 'access' && p !== 'guide')
  const pointPhotos = [P.welcome, P.meal1, P.spot1]

  return (
    <FrameA lang={lang}>
      {/* ヒーロー：写真と短い言葉。右下の写真の枚数からギャラリー */}
      <section className="relative isolate flex h-[52svh] min-h-[20rem] items-center justify-center overflow-hidden md:h-[calc(100svh-12rem)]">
        <img src={heroA} alt="" fetchPriority="high" className="slow-zoom absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/30" />
        <div className="on-dark px-5 text-center text-ink-foreground">
          <h1 className="font-serif text-[min(1.7rem,6.4vw)] leading-relaxed font-medium tracking-[0.15em] md:text-5xl md:leading-relaxed">
            {a.hero.map((line) => (
              <span key={line} className={`block ${lang === 'ja' ? 'whitespace-nowrap' : ''}`}>
                {line}
              </span>
            ))}
          </h1>
          <button
            type="button"
            onClick={() => setOpen(0)}
            className="absolute right-3 bottom-3 flex shrink-0 items-center gap-1.5 bg-ink/60 px-3 py-2 text-xs backdrop-blur"
          >
            <Icon name="search" className="size-3.5" />
            {w(lang, 'photos')} +{allPhotos.length}
          </button>
        </div>
      </section>
      {open !== null && <Lightbox lang={lang} images={allPhotos} start={open} onClose={() => setOpen(null)} />}

      {/* コンセプト：ひとことと、小見出し3つ */}
      <section className="px-5 pt-12 pb-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mx-auto max-w-3xl text-center font-serif text-xl leading-loose md:text-3xl md:leading-loose">
              <Phrases text={a.concept} />
            </p>
          </Reveal>
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
            {a.points.map((pt, i) => (
              <li key={pt.title}>
                <Reveal>
                  {pointPhotos[i] && <img src={pointPhotos[i]} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-[3/4]" />}
                  <h2 className="mt-6 font-serif text-lg font-medium md:text-xl">
                    <Phrases text={pt.title} />
                  </h2>
                  <p className="mt-3 text-sm leading-loose text-muted-foreground">
                    <Phrases text={pt.body} />
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
          {pagesA.includes('story') && (
            <p className="mt-12 text-center">
              <TextLink to={to(lang, 'story')}>{navName(lang, 'a', 'story')}</TextLink>
            </p>
          )}
        </div>
      </section>

      {/* 客室：カード */}
      <section className="border-t px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <HeadA title={t.nav.rooms} sub={t.pages.rooms.lead} />
          <ul className={`mt-12 grid gap-12 md:gap-8 ${t.rooms.items.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {t.rooms.items.map((r, i) => (
              <li key={r.name}>
                <RoomCardA lang={lang} index={i} />
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center">
            <TextLink to={to(lang, 'rooms')}>{w(lang, 'roomsAll')}</TextLink>
          </p>
        </div>
      </section>

      {/* 特集への入口（食事・温泉・ストーリー・楽しみ） */}
      {features.length > 0 && (
        <section className="border-t px-5 py-20 md:py-28">
          <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
            {features.map((p) => (
              <li key={p}>
                <Link to={to(lang, p)} className="group relative block overflow-hidden">
                  <img src={pagePhotos[p] ?? P.hero} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 font-serif text-lg text-ink-foreground md:text-xl">
                    {navName(lang, 'a', p)}
                    <Icon name="arrowRight" className="size-5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 周辺の見どころ */}
      {t.sightseeing.spots.length > 0 && (
        <section className="border-t px-5 py-20 md:py-28">
          <div className="mx-auto max-w-4xl">
            <HeadA title={w(lang, 'nearby')} />
            <ul className="mt-10 divide-y border-y">
              {t.sightseeing.spots.slice(0, 5).map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 py-4 text-sm">
                  <span className="font-medium">
                    <Phrases text={s.name} />
                  </span>
                  {s.distance && <span className="shrink-0 text-muted-foreground">{s.distance}</span>}
                </li>
              ))}
            </ul>
            {pagesA.includes('sightseeing') && (
              <p className="mt-10 text-center">
                <TextLink to={to(lang, 'sightseeing')}>{navName(lang, 'a', 'sightseeing')}</TextLink>
              </p>
            )}
          </div>
        </section>
      )}

      {/* アクセス */}
      <section className="border-t px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <HeadA title={t.nav.access} />
            <p className="mt-6 text-center text-sm leading-loose text-muted-foreground md:text-left">
              <Address text={t.access.address} />
            </p>
            <div className="mt-6">
              <KeyTable rows={t.home.location.rows} labelWidth="13rem" />
            </div>
            <p className="mt-8">
              <TextLink to={to(lang, 'access')}>{navName(lang, 'a', 'access')}</TextLink>
            </p>
          </div>
          <MapBlock lang={lang} />
        </div>
      </section>

      {/* 基本情報 */}
      <section className="border-t px-5 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <HeadA title={w(lang, 'basicInfo')} />
          <div className="mt-10">
            <KeyTable rows={[...t.guide.info.items, { label: t.access.parking.heading, value: t.access.parking.text }]} />
          </div>
          <p className="mt-10 text-center">
            <TextLink to={to(lang, 'guide')}>{navName(lang, 'a', 'guide')}</TextLink>
          </p>
        </div>
      </section>
    </FrameA>
  )
}

/** 客室のカード：写真・名前・1行の説明・定員などの表・「詳細」（設備）・この部屋の予約に進む */
function RoomCardA({ lang, index }: { lang: LangCode; index: number }) {
  const t = contents[lang]
  const r = t.rooms.items[index]!
  const L = t.rooms.labels
  const [open, setOpen] = useState(false)
  const img = roomPhotos[index]
  return (
    <article>
      {img && <img src={img} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />}
      <h3 className="mt-5 font-serif text-lg font-medium md:text-xl">
        <Phrases text={r.name} />
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        <Phrases text={r.text} />
      </p>
      <div className="mt-4">
        <KeyTable
          labelWidth="5rem"
          rows={[
            { label: L.capacity, value: r.capacity },
            { label: L.size, value: r.size },
            { label: L.beds, value: r.beds },
          ]}
        />
      </div>
      {r.facilities.length > 0 && (
        <>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-3 flex h-11 items-center gap-1 text-sm text-primary">
            {open ? w(lang, 'close') : w(lang, 'details')}
            <Icon name="chevronDown" className={`size-4 transition ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && (
            <ul className="mb-3 flex flex-wrap gap-2 text-xs">
              {r.facilities.map((f) => (
                <li key={f} className="border px-2.5 py-1">
                  {f}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <Link to={to(lang, 'reserve')} className="mt-2 flex h-12 items-center justify-center gap-2 border border-accent text-sm font-bold text-accent transition hover:bg-accent hover:text-accent-foreground">
        {w(lang, 'roomBook')}
        <Icon name="arrowRight" className="size-4" />
      </Link>
    </article>
  )
}

/* ================= 各ページ ================= */

function PageShell({ lang, page, children }: { lang: LangCode; page: SitePage; children: ReactNode }) {
  return (
    <FrameA lang={lang} page={page} title={navName(lang, 'a', page)}>
      <TitleA lang={lang} page={page} />
      <div className="mx-auto max-w-5xl space-y-20 px-5 pb-20 md:space-y-28 md:pb-28">{children}</div>
    </FrameA>
  )
}

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section>
      <HeadA title={title} id={id} />
      <div className="mt-10">{children}</div>
    </section>
  )
}

export function RoomsA({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  return (
    <PageShell lang={lang} page="rooms">
      <ul className={`grid gap-14 md:gap-8 ${t.rooms.items.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {t.rooms.items.map((r, i) => (
          <li key={r.name}>
            <RoomCardA lang={lang} index={i} />
          </li>
        ))}
      </ul>
      {t.rooms.amenities.items.length > 0 && (
        <Section title={t.rooms.amenities.heading}>
          <ul className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            {t.rooms.amenities.items.map((x) => (
              <li key={x} className="flex gap-2">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-primary" />
                <Phrases text={x} />
              </li>
            ))}
          </ul>
        </Section>
      )}
      {t.facilities.items.length > 0 && (
        <Section title={t.nav.facilities}>
          <KeyTable rows={t.facilities.items.map((f) => ({ label: f.name, value: [f.text, f.hours].filter(Boolean).join(' ') }))} />
        </Section>
      )}
    </PageShell>
  )
}

export function CuisineA({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const c = t.cuisine
  const photos = [P.meal1, P.meal2]
  return (
    <PageShell lang={lang} page="cuisine">
      {c.meals.map((m, i) => (
        <section key={m.name} className="grid gap-8 md:grid-cols-2 md:gap-12">
          {photos[i] && <img src={photos[i]} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />}
          <div className={photos[i] ? '' : 'md:col-span-2'}>
            <h2 className="font-serif text-xl font-medium md:text-2xl">{m.name}</h2>
            <p className="mt-4 text-sm leading-loose text-muted-foreground">
              <Phrases text={m.text} />
            </p>
            <div className="mt-6">
              <KeyTable
                labelWidth="6rem"
                rows={[
                  { label: lang === 'ja' ? '場所' : 'Where', value: m.style },
                  { label: lang === 'ja' ? '時間' : 'Time', value: m.time },
                ]}
              />
            </div>
          </div>
        </section>
      ))}
      <Section title={c.menu.heading}>
        <ul className="space-y-3 text-sm leading-relaxed">
          {c.menu.items.map((x) => (
            <li key={x} className="flex gap-2">
              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-primary" />
              <Phrases text={x} />
            </li>
          ))}
        </ul>
        {c.menu.note && <p className="mt-4 text-xs text-muted-foreground">{c.menu.note}</p>}
      </Section>
      <Section title={c.allergy.heading}>
        <p className="text-center text-sm leading-loose">
          <Phrases text={c.allergy.text} />
        </p>
      </Section>
    </PageShell>
  )
}

export function OnsenA({ lang }: { lang: LangCode }) {
  const o = contents[lang].onsen
  if (!o) return null
  const photos = [P.bath1, P.bath2]
  return (
    <PageShell lang={lang} page="onsen">
      {o.baths.map((b, i) => (
        <section key={b.name} className="grid gap-8 md:grid-cols-2 md:gap-12">
          {photos[i] && <img src={photos[i]} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />}
          <div className={photos[i] ? '' : 'md:col-span-2'}>
            <h2 className="font-serif text-xl font-medium md:text-2xl">{b.name}</h2>
            <p className="mt-4 text-sm leading-loose text-muted-foreground">
              <Phrases text={b.text} />
            </p>
            {b.hours && <p className="mt-4 text-sm">{b.hours}</p>}
          </div>
        </section>
      ))}
      <Section title={o.spring.heading}>
        <KeyTable rows={o.spring.items} />
        {o.spring.note && <p className="mt-4 text-xs text-muted-foreground">{o.spring.note}</p>}
      </Section>
      {o.rules.items.length > 0 && (
        <Section title={o.rules.heading}>
          <ul className="space-y-2 text-sm leading-relaxed">
            {o.rules.items.map((x) => (
              <li key={x}>・{x}</li>
            ))}
          </ul>
        </Section>
      )}
    </PageShell>
  )
}

export function StoryA({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const photos = [P.exterior, P.welcome, P.food, P.spot1, P.spot2]
  return (
    <PageShell lang={lang} page="story">
      {t.story.chapters.map((c, i) => (
        <Reveal key={c.title}>
          <section className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            {photos[i] && <img src={photos[i]} alt="" loading="lazy" className={`aspect-[4/3] w-full object-cover ${i % 2 ? 'md:order-2' : ''}`} />}
            <div>
              <h2 className="font-serif text-xl leading-relaxed font-medium md:text-2xl">
                <Phrases text={c.title} />
              </h2>
              {c.body.map((b) => (
                <p key={b} className="mt-4 text-sm leading-loose text-muted-foreground">
                  <Phrases text={b} />
                </p>
              ))}
            </div>
          </section>
        </Reveal>
      ))}
    </PageShell>
  )
}

/** 楽しみ：件数と、1件ごとに距離のラベル・名前・1行の説明 */
export function SightseeingA({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const s = t.sightseeing
  return (
    <PageShell lang={lang} page="sightseeing">
      <section>
        <p className="text-sm text-muted-foreground">{lang === 'ja' ? `${s.spots.length}件` : `${s.spots.length} places`}</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {s.spots.map((x) => (
            <li key={x.name} className="border p-5">
              {x.distance && <span className="inline-block bg-secondary px-2 py-0.5 text-xs">{x.distance}</span>}
              <h2 className="mt-3 font-serif text-lg font-medium">
                <Phrases text={x.name} />
              </h2>
              {x.text && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <Phrases text={x.text} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
      {s.course.steps.length > 0 && (
        <Section title={s.course.heading}>
          <KeyTable labelWidth="8rem" rows={s.course.steps.map((x) => ({ label: x.time, value: [x.title, x.text].filter(Boolean).join('　') }))} />
        </Section>
      )}
    </PageShell>
  )
}

export function AccessA({ lang }: { lang: LangCode }) {
  const a = contents[lang].access
  return (
    <PageShell lang={lang} page="access">
      <section>
        <p className="text-center text-sm leading-loose">
          <Address text={a.address} />
        </p>
        <div className="mt-6">
          <MapBlock lang={lang} className="aspect-[16/10] md:aspect-[21/9]" />
        </div>
      </section>
      <Section title={lang === 'ja' ? '交通手段' : 'Getting here'}>
        <KeyTable rows={a.routes} labelWidth="7rem" />
      </Section>
      <Section title={a.parking.heading}>
        <p className="text-center text-sm leading-loose">
          <Phrases text={a.parking.text} />
        </p>
      </Section>
      {a.shuttle.text && (
        <Section title={a.shuttle.heading}>
          <p className="text-center text-sm leading-loose">
            <Phrases text={a.shuttle.text} />
          </p>
        </Section>
      )}
    </PageShell>
  )
}

/** 基本情報：ご利用案内の表 → 知っておいていただきたいこと → キャンセル → よくある質問 */
export function GuideA({ lang }: { lang: LangCode }) {
  const g = contents[lang].guide
  const faq = contents[lang].faq
  return (
    <PageShell lang={lang} page="guide">
      <section>
        <KeyTable rows={g.info.items} />
      </section>
      {g.before.length > 0 && (
        <Section title={contents[lang].pages.guide.title}>
          <dl className="divide-y border-y">
            {g.before.map((b) => (
              <div key={b.title} className="py-4">
                <dt className="font-medium">
                  <Phrases text={b.title} />
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  <Phrases text={b.text} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      {g.cancel.items.length > 0 && (
        <Section title={g.cancel.heading}>
          <KeyTable rows={g.cancel.items} />
          {g.cancel.note && <p className="mt-3 text-xs text-muted-foreground">{g.cancel.note}</p>}
        </Section>
      )}
      {faq.groups.length > 0 && (
        <Section title={contents[lang].nav.faq}>
          <div className="divide-y border-y">
            {faq.groups.flatMap((gr) => gr.items).map((x) => (
              <details key={x.q} className="group py-1">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                  <Phrases text={x.q} />
                  <Icon name="chevronDown" className="size-4 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  <Phrases text={x.a} />
                </p>
              </details>
            ))}
          </div>
        </Section>
      )}
    </PageShell>
  )
}

export function ReserveA({ lang }: { lang: LangCode }) {
  return (
    <ReservePage
      lang={lang}
      homePath={to(lang)}
      frame={(children) => (
        <FrameA lang={lang} page="reserve" title={contents[lang].booking.title}>
          {children}
        </FrameA>
      )}
    />
  )
}

export const pagesComponentsA: Partial<Record<SitePage, (props: { lang: LangCode }) => ReactNode>> = {
  rooms: RoomsA,
  cuisine: CuisineA,
  onsen: OnsenA,
  story: StoryA,
  sightseeing: SightseeingA,
  access: AccessA,
  guide: GuideA,
}
