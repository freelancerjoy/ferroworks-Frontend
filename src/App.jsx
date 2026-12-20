import { lazy, Suspense, useEffect, createElement } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { CmsProvider } from './cms/CmsContext'
import { useCms } from './cms/CmsContext'
import { LanguageProvider } from './i18n/LanguageContext'
import { DesignSupplement } from './redesign/DesignPage'
import ProductPage from './redesign/ProductPage'
import DesignPage, { ReferenceLayout as DesignLayout } from './redesign/ExactReferencePage'

import ContentDetail from './redesign/ContentDetail'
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
      <DesignLayout />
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
        <Route path="/" element={<DesignPage page="home" />} />
        <Route path="/en" element={<DesignPage page="home" />} />
        <Route path="/over-ons" element={<DesignPage page="over-ons" />} />
        <Route path="/en/about" element={<DesignPage page="over-ons" />} />
        <Route path="/diensten" element={<DesignPage page="diensten" />} />
        <Route path="/diensten/balkons" element={<ProductPage />} />
        <Route path="/diensten/trappen" element={<ProductPage />} />
        <Route path="/diensten/hekwerken" element={<ProductPage />} />
        <Route path="/diensten/staalconstructies" element={<ProductPage />} />
        <Route path="/diensten/:slug" element={<ContentDetail type="service" />} />
        <Route path="/en/services" element={<DesignPage page="diensten" />} />
        <Route path="/en/services/:slug" element={<ContentDetail type="service" />} />
        <Route path="/kwaliteit" element={<DesignPage page="kwaliteit" />} />
        <Route path="/en/quality" element={<DesignPage page="kwaliteit" />} />
        <Route path="/sectoren" element={<div className="fw-redesign"><DesignSupplement sectors /></div>} />
        <Route path="/sectoren/industrie" element={<ProductPage />} />
        <Route path="/sectoren/scheepsbouw" element={<ProductPage />} />
        <Route path="/en/sectors" element={<DesignSupplement sectors />} />
        <Route path="/projecten" element={<DesignPage page="projecten" />} />
        <Route path="/projecten/:slug" element={<DesignPage page="project-voorbeeld" />} />
        <Route path="/en/projects" element={<DesignPage page="projecten" />} />
        <Route path="/en/projects/:slug" element={<DesignPage page="project-voorbeeld" />} />
        <Route path="/blog" element={<DesignPage page="blog" />} />
        <Route path="/blog/:slug" element={<ContentDetail type="blog" />} />
        <Route path="/en/blog" element={<DesignPage page="blog" />} />
        <Route path="/en/blog/:slug" element={<ContentDetail type="blog" />} />
        <Route path="/contact" element={<DesignPage page="contact" />} />
        <Route path="/en/contact" element={<DesignPage page="contact" />} />
        <Route path="/privacy-policy" element={<DesignSupplement />} />
        <Route path="/en/privacy-policy" element={<DesignSupplement />} />
        <Route path="/algemene-voorwaarden" element={<DesignSupplement />} />
        <Route path="/en/terms-and-conditions" element={<DesignSupplement />} />
        <Route path="*" element={<DesignSupplement />} />
      </Route>
      <Route path="/admin/*" element={<AdminRoute />} />
    </Routes>
  )
}

export default function App({ initialCms, router, RouterComponent = router || BrowserRouter, routerProps = {} }) {
  return (
    createElement(RouterComponent, routerProps, <>
      <LanguageProvider>
        <CmsProvider initialCms={initialCms}>
          <ThemeStyles />
          <AppContent />
        </CmsProvider>
      </LanguageProvider>
    </>)
  )
}
