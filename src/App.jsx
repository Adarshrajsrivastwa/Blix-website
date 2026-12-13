import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import AboutPage from './pages/AboutPage.jsx'
import AcademyPage from './pages/AcademyPage.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import DigitalMarketingPage from './pages/DigitalMarketingPage.jsx'
import SEOPage from './pages/SEOPage.jsx'
import SocialMediaPage from './pages/SocialMediaPage.jsx'
import PersonalBrandingPage from './pages/PersonalBrandingPage.jsx'
import WebDevelopmentPage from './pages/WebDevelopmentPage.jsx'
import MobileAppPage from './pages/MobileAppPage.jsx'
import SoftwareDevelopmentPage from './pages/SoftwareDevelopmentPage.jsx'
import RealEstateMarketingPage from './pages/RealEstateMarketingPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import PortfolioPage from './pages/PortfolioPage.jsx'
import CaseStudyPage from './pages/CaseStudyPage.jsx'
import FloatingContact from './components/FloatingContact.jsx'
import PageEndcap from './components/PageEndcap.jsx'
import OnlineReputationPage from './pages/OnlineReputationPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

gsap.registerPlugin(ScrollTrigger)

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(pathname)
  useEffect(() => {
    const samePage = prevPath.current === pathname
    prevPath.current = pathname
    const behavior = samePage ? 'smooth' : 'instant'
    if (hash) {
      let attempts = 0
      let frame
      const scrollToHash = () => {
        const el = document.querySelector(hash)
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' })
          return
        }
        if (attempts++ < 20) frame = requestAnimationFrame(scrollToHash)
      }
      frame = requestAnimationFrame(scrollToHash)
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior })
  }, [pathname, hash])
  return null
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total <= 0) return
      const current = window.scrollY
      setProgress(Math.min(100, Math.max(0, (current / total) * 100)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
    </div>
  )
}

function slideFrom(element, index) {
  const cls = element.classList
  if (cls.contains('reveal-left')) return { x: -88, y: 12 }
  if (cls.contains('reveal-right')) return { x: 88, y: 12 }
  if (cls.contains('reveal-zoom')) return { x: 0, y: 32, scale: 0.94 }
  if (cls.contains('reveal-slide') || cls.contains('reveal-blur')) return { x: index % 2 === 0 ? -72 : 72, y: 8 }
  const tag = element.tagName
  if (tag === 'IMG' || cls.contains('collage') || cls.contains('about-visual')) return { x: index % 2 === 0 ? -76 : 76, y: 18 }
  if (tag === 'H1' || tag === 'H2' || cls.contains('h2') || cls.contains('kicker')) return { x: index % 2 === 0 ? -64 : 64, y: 18 }
  if (tag === 'P' || tag === 'LI') return { x: index % 2 === 0 ? 56 : -56, y: 14 }
  return { x: index % 2 === 0 ? -48 : 48, y: 26 }
}

function PageMotion() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const revealSelector = '.reveal,.reveal-left,.reveal-right,.reveal-zoom,.reveal-flip,.reveal-blur,.reveal-slide'
      const blockSelector = [
        'main h1', 'main h2', 'main h3', 'main .h2', 'main .kicker', 'main p',
        'main img', 'main .btn', 'main .btn2', 'main .tile', 'main .blog-card',
        'main .portfolio-card', 'main .faq-item', 'main .why-card', 'main .trend',
        'main .learn', 'main .vm-card', 'main .row', 'main .st', 'main .cinfo',
        'main .q', 'main .stat', 'main .director', 'main .dm-new-service-card',
        'main .dm-new-hero-copy > *', 'main .dm-new-hero-image', 'main .seo-steps > *',
        'main .orm-benefit-grid > *', 'main .orm-work-grid > *', 'main .orm-process-grid > *',
      ].join(',')
      const staggerSelector = '.reveal-stagger,.bento,.blog-grid,.portfolio-grid,.why-grid,.trend-grid,.learn-grid,.faq-grid,.vgrid,.dm-new-service-grid,.steps,.spec-list'
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const marked = gsap.utils.toArray(revealSelector)
      const blocks = gsap.utils.toArray(blockSelector).filter((element) => {
        if (element.closest('.hero-copy, .hero-visual-wrap, header, footer')) return false
        if (element.matches(revealSelector)) return false
        const owner = element.parentElement?.closest(revealSelector)
        return !owner
      })
      const pool = [...marked, ...blocks]
      const staggerGroups = [...new Set(gsap.utils.toArray(staggerSelector))]
      const staggered = new Set(staggerGroups.flatMap((group) => Array.from(group.children)))
      const replay = { toggleActions: 'play none restart none' }

      if (prefersReducedMotion) {
        gsap.set([...pool, ...gsap.utils.toArray('.hero-copy > *, .hero-visual-wrap, .hero-word')], { autoAlpha: 1, clearProps: 'transform' })
        return
      }

      pool.forEach((element, index) => {
        if (staggered.has(element)) return
        const from = { autoAlpha: 0, scale: 0.985, ...slideFrom(element, index) }
        gsap.fromTo(element, from, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.82,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', end: 'bottom top', ...replay },
        })
      })

      staggerGroups.forEach((group) => {
        const items = Array.from(group.children).filter((element) => element.nodeType === 1)
        if (!items.length) return
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: group, start: 'top 86%', end: 'bottom top', ...replay },
        })
        items.forEach((element, index) => {
          const from = { autoAlpha: 0, scale: 0.97, ...slideFrom(element, index) }
          timeline.fromTo(element, from, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
          }, index * 0.08)
        })
      })

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro.fromTo('.intro-sweep', { scaleX: 0, autoAlpha: 1 }, {
        scaleX: 1, duration: 0.72, ease: 'power2.inOut', transformOrigin: 'left center',
      }, 0)
      intro.to('.intro-sweep', { autoAlpha: 0, duration: 0.3 }, 0.72)
      intro.fromTo('.hdr .logo2, .hdr .nav-lnk, .hdr .btn-q', { autoAlpha: 0, y: -14 }, {
        autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.045, clearProps: 'transform',
      }, 0.08)

      if (document.querySelector('.hero')) {
        const hero = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.hero', start: 'top 90%', end: 'bottom top', ...replay },
        })
        hero.fromTo('.hero-word', { autoAlpha: 0, y: 26 }, {
          autoAlpha: 1, y: 0, duration: 0.64, stagger: 0.05,
        }, 0.12)
        hero.fromTo('.hero-underline', { scaleX: 0 }, {
          scaleX: 1, duration: 0.55, ease: 'power2.inOut', transformOrigin: 'left center',
        }, 0.62)
        hero.fromTo('.hero-copy > *:not(h1)', { autoAlpha: 0, y: 18 }, {
          autoAlpha: 1, y: 0, duration: 0.62, stagger: 0.09,
        }, 0.28)
        hero.fromTo('.hero-photo-frame', {
          clipPath: 'inset(10% 10% 10% 10% round 16px)', autoAlpha: 0,
        }, {
          clipPath: 'inset(0% 0% 0% 0% round 8px)', autoAlpha: 1, duration: 1.05, ease: 'power3.inOut',
        }, 0.18)
        hero.fromTo('.hero-photo-frame img', { scale: 1.16 }, {
          scale: 1, duration: 1.35, ease: 'power2.out',
          onStart: () => document.querySelector('.hero-photo-frame img')?.classList.remove('is-drifting'),
          onComplete: () => document.querySelector('.hero-photo-frame img')?.classList.add('is-drifting'),
        }, 0.18)
        hero.fromTo('.hero-focus-list > div', { autoAlpha: 0, x: 28 }, {
          autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.09,
        }, 0.72)
      }
      gsap.fromTo('.client-carousel', { autoAlpha: 0, y: 18 }, {
        autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '.clients', start: 'top 90%', end: 'bottom top', ...replay },
      })
      gsap.fromTo('.stats-strip-cell', { autoAlpha: 0, y: 32 }, {
        autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.stats-strip-bar', start: 'top 88%', end: 'bottom top', ...replay },
      })
    })
    return () => context.revert()
  }, [pathname])
  return null
}

const OFFICIAL_PATHS = new Set([
  '/about-us',
  '/contact-us',
  '/digital-marketing-services',
  '/seo-services',
  '/social-media-marketing',
  '/personal-branding',
  '/web-development-services',
  '/online-reputation-management',
  '/mobile-app-development',
  '/software-development',
  '/real-estate-marketing',
  '/academy',
])

function OfficialSlash() {
  const { pathname, search, hash } = useLocation()
  if (!OFFICIAL_PATHS.has(pathname)) return null
  return <Navigate to={`${pathname}/${search}${hash}`} replace />
}

export default function App() {
  return (
    <>
      <div className="intro-sweep" aria-hidden="true" />
      <ScrollProgress />
      <ScrollManager />
      <PageMotion />
      <Header />
      <OfficialSlash />
      <FloatingContact />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us/" element={<AboutPage />} />
        <Route path="/about" element={<Navigate to="/about-us/" replace />} />
        <Route path="/contact-us/" element={<ContactPage />} />
        <Route path="/contact" element={<Navigate to="/contact-us/" replace />} />
        <Route path="/services" element={<Navigate to="/digital-marketing-services/" replace />} />
        <Route path="/services/" element={<Navigate to="/digital-marketing-services/" replace />} />
        <Route path="/digital-marketing-services/" element={<DigitalMarketingPage />} />
        <Route path="/services/digital-marketing" element={<Navigate to="/digital-marketing-services/" replace />} />
        <Route path="/seo-services/" element={<SEOPage />} />
        <Route path="/services/seo" element={<Navigate to="/seo-services/" replace />} />
        <Route path="/social-media-marketing/" element={<SocialMediaPage />} />
        <Route path="/services/social-media" element={<Navigate to="/social-media-marketing/" replace />} />
        <Route path="/personal-branding/" element={<PersonalBrandingPage />} />
        <Route path="/services/personal-branding" element={<Navigate to="/personal-branding/" replace />} />
        <Route path="/web-development-services/" element={<WebDevelopmentPage />} />
        <Route path="/web-development/" element={<Navigate to="/web-development-services/" replace />} />
        <Route path="/web-development" element={<Navigate to="/web-development-services/" replace />} />
        <Route path="/services/web-development" element={<Navigate to="/web-development-services/" replace />} />
        <Route path="/mobile-app-development/" element={<MobileAppPage />} />
        <Route path="/app-development/" element={<Navigate to="/mobile-app-development/" replace />} />
        <Route path="/app-development" element={<Navigate to="/mobile-app-development/" replace />} />
        <Route path="/services/app-development" element={<Navigate to="/mobile-app-development/" replace />} />
        <Route path="/services/mobile-app-development" element={<Navigate to="/mobile-app-development/" replace />} />
        <Route path="/software-development/" element={<SoftwareDevelopmentPage />} />
        <Route path="/services/software-development" element={<Navigate to="/software-development/" replace />} />
        <Route path="/real-estate-marketing/" element={<RealEstateMarketingPage />} />
        <Route path="/services/real-estate-marketing" element={<Navigate to="/real-estate-marketing/" replace />} />
        <Route path="/online-reputation-management/" element={<OnlineReputationPage />} />
        <Route path="/services/orm" element={<Navigate to="/online-reputation-management/" replace />} />
        <Route path="/services/online-reputation-management" element={<Navigate to="/online-reputation-management/" replace />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/case-study" element={<CaseStudyPage />} />
        <Route path="/academy/" element={<AcademyPage />} />
        <Route path="/academy" element={<Navigate to="/academy/" replace />} />
      </Routes>
      <PageEndcap />
      <Footer />
    </>
  )
}
