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
import ClientLogosSection from './components/ClientLogosSection'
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
import ferroworksLogo from './assets/ferroworks-logo.png'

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
      <ClientLogosSection />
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

const loadingStyles = `
  @keyframes fw-bar-sweep {
    0%   { transform: scaleX(0); opacity: 1; }
    70%  { transform: scaleX(1); opacity: 1; }
    100% { transform: scaleX(1); opacity: 0; }
  }
  @keyframes fw-logo-fade-in {
    0%   { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes fw-icon-pulse {
    0%, 100% { opacity: 0.7; transform: scale(1); }
    50%       { opacity: 1;   transform: scale(1.06); }
  }
  @keyframes fw-tagline-blink {
    0%, 100% { opacity: 0.35; }
    50%       { opacity: 0.75; }
  }
`

function PageLoadingSkeleton() {
  return (
    <>
      <style>{loadingStyles}</style>

      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0B131E',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle background grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          pointerEvents: 'none',
        }} />

        {/* Red corner accent */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '280px',
          height: '3px',
          background: '#E31B23',
        }} />

        {/* Center content */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
          zIndex: 1,
        }}>

          {/* FerroWorks logo — same as navbar */}
          <img
            src={ferroworksLogo}
            alt="FerroWorks"
            style={{
              height: '42px',
              width: 'auto',
              maxWidth: '200px',
              objectFit: 'contain',
              display: 'block',
              animation: 'fw-icon-pulse 1.8s ease-in-out infinite',
            }}
          />

          {/* Animated progress bar */}
          <div style={{
            width: '200px',
            height: '2px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              background: '#E31B23',
              transformOrigin: 'left center',
              animation: 'fw-bar-sweep 1.4s ease-in-out infinite',
            }} />
          </div>

          {/* Tagline */}
          <p style={{
            fontFamily: 'Arial Black, Arial, sans-serif',
            fontSize: '10px',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            margin: 0,
            animation: 'fw-tagline-blink 1.8s ease-in-out infinite',
          }}>
            Metaalmaatwerk · Boskoop
          </p>
        </div>
      </div>
    </>
  )
}

function AppContent() {
  const { loading, rawCms } = useCms()
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  if (loading && !rawCms && !isAdminRoute) {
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
