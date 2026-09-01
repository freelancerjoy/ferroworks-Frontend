import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Outlet, useLocation, Navigate } from 'react-router-dom'
import { CmsProvider } from './cms/CmsContext'
import { useCms } from './cms/CmsContext'
import { LanguageProvider } from './i18n/LanguageContext'
import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import WatFernaSection from './components/WatFernaSection'
import StatsSection from './components/StatsSection'
import OnzeSectorenSection from './components/OnzeSectorenSection'
import TeamPreviewSection from './components/TeamPreviewSection'
import TestimonialsSection from './components/TestimonialsSection'
import FeaturedCaseStudy from './components/FeaturedCaseStudy'
import FaqSection from './components/FaqSection'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import OverOnsPage from './pages/OverOnsPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogDetailPage from './pages/BlogDetailPage'
import ProjectenPage from './pages/ProjectenPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import DienstenPage from './pages/DienstenPage'
import DienstDetailPage from './pages/DienstDetailPage'
import SectorenPage from './pages/SectorenPage'
import ManagedContentPage from './pages/ManagedContentPage'
import RouteSeo from './seo/RouteSeo'
import ThemeStyles from './theme/ThemeStyles'
import { getCanonicalPathname, getLocaleFromPathname, localizePath } from './i18n/i18n.js'
import { isLocalizationEnabled } from './i18n/content-localization.js'

const AdminPage = lazy(() => import('./pages/AdminPage'))

function AdminRoute() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#141616', color: '#fff', fontFamily: 'Arial Black, Arial, sans-serif', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Admin laden...
        </div>
      }
    >
      <AdminPage />
    </Suspense>
  )
}

function HomePage() {
  return (
    <>
      <HeroBanner />
      <WatFernaSection />
      <StatsSection />
      <OnzeSectorenSection />
      <TeamPreviewSection />
      <TestimonialsSection />
      <FeaturedCaseStudy />
      <FaqSection />
      <CtaSection />
    </>
  )
}

function PublicLayout() {
  const { cms } = useCms()
  const location = useLocation()
  const localizationEnabled = isLocalizationEnabled(cms.websiteSettings || {})

  useEffect(() => {
    if (typeof window === 'undefined') return
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])

  if (!localizationEnabled && getLocaleFromPathname(location.pathname) !== 'nl') {
    return <Navigate to={localizePath(getCanonicalPathname(location.pathname), 'nl')} replace />
  }

  return (
    <>
      <RouteSeo />
      <Navbar />
      <main key={location.pathname} className="fw-page">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function PageLoadingSkeleton() {
  return (
    <>
      <style>{`
        @keyframes fw-skeleton-pulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }
      `}</style>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          background: 'var(--fw-website-secondary, #141616)',
          color: '#fff',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            border: '3px solid var(--fw-website-primary, #C3D82E)',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <p
          style={{
            fontSize: '13px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#888',
            animation: 'fw-skeleton-pulse 1.2s ease-in-out infinite',
          }}
        >
          Laden...
        </p>
      </div>
    </>
  )
}

function AppContent() {
  const { loading, cms } = useCms()

  if (loading && !cms) {
    return <PageLoadingSkeleton />
  }

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/en" element={<HomePage />} />
        <Route path="/over-ons" element={<OverOnsPage />} />
        <Route path="/en/about" element={<OverOnsPage />} />
        <Route path="/diensten" element={<DienstenPage />} />
        <Route path="/diensten/:slug" element={<DienstDetailPage />} />
        <Route path="/en/services" element={<DienstenPage />} />
        <Route path="/en/services/:slug" element={<DienstDetailPage />} />
        <Route path="/sectoren" element={<SectorenPage />} />
        <Route path="/en/sectors" element={<SectorenPage />} />
        <Route path="/projecten" element={<ProjectenPage />} />
        <Route path="/projecten/:slug" element={<ProjectDetailPage />} />
        <Route path="/en/projects" element={<ProjectenPage />} />
        <Route path="/en/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/en/blog" element={<BlogPage />} />
        <Route path="/en/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/en/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<ManagedContentPage />} />
        <Route path="/en/privacy-policy" element={<ManagedContentPage />} />
        <Route path="/algemene-voorwaarden" element={<ManagedContentPage />} />
        <Route path="/en/terms-and-conditions" element={<ManagedContentPage />} />
      </Route>
      <Route path="/admin/*" element={<AdminRoute />} />
    </Routes>
  )
}

export default function App({ initialCms, router: RouterComponent = BrowserRouter, routerProps = {} }) {
  return (
    <RouterComponent {...routerProps}>
      <LanguageProvider>
        <CmsProvider initialCms={initialCms}>
        <ThemeStyles />
        <AppContent />
        </CmsProvider>
      </LanguageProvider>
    </RouterComponent>
  )
}
