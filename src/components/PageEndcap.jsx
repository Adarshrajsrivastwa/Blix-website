import { useLocation } from 'react-router-dom'
import Voices from './Voices.jsx'
import Contact from './Contact.jsx'

export default function PageEndcap() {
  const { pathname } = useLocation()
  const isServicePage = pathname.startsWith('/services') || [
    '/digital-marketing-services', '/seo-services', '/social-media-marketing',
    '/real-estate-marketing', '/online-reputation-management', '/personal-branding',
    '/web-development-services', '/web-development', '/mobile-app-development', '/app-development', '/software-development',
  ].some((path) => pathname.startsWith(path))
  const hasPageTestimonials = pathname === '/' || isServicePage
  const hasPageContactForm = pathname === '/' || isServicePage

  return (
    <div className="page-endcap">
      {!hasPageTestimonials && <Voices />}
      {!hasPageContactForm && <Contact compact />}
    </div>
  )
}
