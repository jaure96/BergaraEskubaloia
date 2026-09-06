import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from '@/components/layout/Layout/Layout'
import HomePage from '@/pages/Home/HomePage'
import ClubPage from '@/pages/Club/ClubPage'
import TeamsPage from '@/pages/Teams/TeamsPage'
import RegistrationPage from '@/pages/Registration/RegistrationPage'
import RegulationsPage from '@/pages/Regulations/RegulationsPage'
import ProtocolsPage from '@/pages/Protocols/ProtocolsPage'
import SponsorsPage from '@/pages/Sponsors/SponsorsPage'
import ContactPage from '@/pages/Contact/ContactPage'
import LegalNoticePage from '@/pages/Legal/LegalNoticePage'
import PrivacyPolicyPage from '@/pages/Legal/PrivacyPolicyPage'
import CookiePolicyPage from '@/pages/Legal/CookiePolicyPage'
import NewsListPage from '@/pages/News/NewsListPage'
import NewsDetailPage from '@/pages/News/NewsDetailPage'
import MatchesPage from '@/pages/Matches/MatchesPage'
import GalleryPage from '@/pages/Gallery/GalleryPage'
import SuggestionsPage from '@/pages/Suggestions/SuggestionsPage'

const StudioPage = lazy(() => import('@/pages/Studio/StudioPage'))

const router = createBrowserRouter([
  {
    path: '/studio/*',
    element: (
      <Suspense fallback={<div style={{ padding: '2rem', fontFamily: 'system-ui' }}>Loading studio...</div>}>
        <StudioPage />
      </Suspense>
    ),
  },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/club', element: <ClubPage /> },
      { path: '/teams', element: <TeamsPage /> },
      { path: '/registration', element: <RegistrationPage /> },
      { path: '/regulations', element: <RegulationsPage /> },
      { path: '/protocols', element: <ProtocolsPage /> },
      { path: '/sponsors', element: <SponsorsPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/legal-notice', element: <LegalNoticePage /> },
      { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
      { path: '/cookie-policy', element: <CookiePolicyPage /> },
      { path: '/news', element: <NewsListPage /> },
      { path: '/news/:slug', element: <NewsDetailPage /> },
      { path: '/matches', element: <MatchesPage /> },
      { path: '/gallery', element: <GalleryPage /> },
      { path: '/suggestions', element: <SuggestionsPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
