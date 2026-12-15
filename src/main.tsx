import { lazy, StrictMode, Suspense, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { extraPages, languages, pagePath, sitePages, type LangCode, type PageKind } from './i18n'
import { AccessPage, FaqPage, GuidePageView, NewsPage, PlansPage, SightseeingPage, StoryPage } from './pages/GuidePages'
import { HomePage } from './pages/HomePage'
import { CuisinePage, FacilitiesPage, OnsenPage, RoomsPage } from './pages/StayPages'
import { ReservePage } from './ReservePage'
import { trackVisits } from './visits'
import './index.css'

// 管理画面はお客様には不要なので、開いたときだけ読み込む
const AdminPage = lazy(() => import('./AdminPage').then((m) => ({ default: m.AdminPage })))

/** ページの種類 → 画面。URL は pagePath()（日本語は /rooms、英語は /en/rooms など） */
const pages: Record<PageKind, (props: { lang: LangCode }) => ReactElement | null> = {
  home: HomePage,
  rooms: RoomsPage,
  onsen: OnsenPage,
  cuisine: CuisinePage,
  facilities: FacilitiesPage,
  plans: PlansPage,
  access: AccessPage,
  sightseeing: SightseeingPage,
  guide: GuidePageView,
  faq: FaqPage,
  story: StoryPage,
  news: NewsPage,
  reserve: ReservePage,
}

/** この宿で使うページ（sitePages にないページ、たとえば温泉のない宿の onsen は作らない） */
const usedPages: PageKind[] = ['home', ...sitePages, ...extraPages, 'reserve']

/**
 * すべての言語 × すべてのページ。それ以外の URL は日本語のトップページ。
 * /admin は宿の方の管理画面（予約・お知らせ・プランと料金）
 */
const router = createBrowserRouter([
  ...languages.flatMap((lang) =>
    usedPages.map((page) => {
      const Page = pages[page]
      return { path: pagePath(lang.code, page), element: <Page lang={lang.code} /> }
    }),
  ),
  {
    path: '/admin',
    element: (
      <Suspense fallback={null}>
        <AdminPage />
      </Suspense>
    ),
  },
  { path: '*', element: <HomePage lang="ja" /> },
])

// 見本サイトが開かれたかを記録する（営業用。src/visits.ts）
trackVisits(router)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
