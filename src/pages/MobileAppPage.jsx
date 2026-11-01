import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

const appServices = [
  ['01', 'Android app development', 'Robust Android applications designed for smooth performance across devices and an engaging user experience.'],
  ['02', 'Cross-platform app development', 'Efficient Flutter and React Native apps that run on Android and iOS with a consistent experience.'],
  ['03', 'Enterprise applications', 'Secure, scalable tools for workflow automation, productivity, and more efficient operations.'],
  ['04', 'iOS app development', 'High-quality iPhone and iPad apps, built for performance, security, and the Apple ecosystem.'],
  ['05', 'Custom mobile solutions', 'Purpose-built applications aligned with your goals, industry requirements, and customer expectations.'],
  ['06', 'App maintenance & support', 'Ongoing updates, bug fixes, and performance monitoring to keep your app reliable and relevant.'],
]

const strengths = [
  ['Skilled team', 'Hands-on experience across Android, iOS, and cross-platform frameworks.'],
  ['Complete solutions', 'Support from idea validation and design through launch and continued improvement.'],
  ['User-centered design', 'Intuitive interfaces and clear navigation that make each interaction easier.'],
  ['Secure & scalable', 'Robust technology and architecture that can grow with your business.'],
  ['Timely delivery', 'Agile workflows keep development focused and delivery on schedule.'],
  ['Post-launch support', 'Maintenance and performance care help your app keep delivering value.'],
]

const industries = ['E-commerce & retail', 'Travel & hospitality', 'Healthcare', 'Fintech', 'Education & e-learning', 'Logistics & transportation', 'Real estate', 'Startups & enterprises']

export default function MobileAppPage() {
  return (
    <main id="top" className="digital-marketing-page dm-redesign mobile-app-redesign">
      <SEO title="Mobile App Development in Noida | Blix Technologies" description="Build intuitive, secure, and scalable Android, iOS, and cross-platform mobile apps with Blix Technologies." keywords="mobile app development Noida, Android app development, iOS apps, Flutter, React Native, Blix Technologies" />

      <section className="dm-new-hero">
        <div className="wrap dm-new-hero-grid">
          <div className="dm-new-hero-copy">
            <span className="dm-new-eyebrow"><i /> Mobile app development · Noida, India</span>
            <h1>Bring your ideas to life with <span>apps people love.</span></h1>
            <p>We create intuitive mobile apps that improve engagement, streamline digital experiences, and help your business grow.</p>
            <Link className="dm-pink-link" to="#contact">Discuss your app idea <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-hero-image mobile-app-hero-image"><img src="/blog-mobile-app-noida.jpg" alt="Mobile app interface displayed on a smartphone" fetchPriority="high" /><div className="mobile-app-hero-card"><span>IDEA · DESIGN · DEVELOPMENT</span><b>One tap closer<br />to what’s next.</b></div></div>
        </div>
      </section>

      <section className="dm-new-intro"><div className="wrap dm-new-intro-grid">
        <div className="dm-new-intro-image mobile-app-intro-image"><img src="/blog-android-development.jpg" alt="Mobile application development in progress" loading="lazy" /><span>DESIGNED AROUND YOUR USERS <b>↗</b></span></div>
        <div className="dm-new-copy"><span className="dm-new-eyebrow">Mobile app development services in Noida</span><h2>Apps built for real people and real growth.</h2><p>At Blix Technologies, we craft mobile applications that are intuitive, reliable, and ready to scale with your business. Our team brings creative design and modern technology together to deliver smooth user experiences and stronger engagement.</p><p>From concept to launch, we build appealing apps that run seamlessly across iOS and Android and help your business grow in the digital era.</p></div>
      </div></section>

      <section className="dm-new-services mobile-app-services"><div className="wrap">
        <div className="dm-new-section-head"><div><span className="dm-new-eyebrow">Our mobile app development services</span><h2>From first sketch<br /><span>to app store.</span></h2></div><p>End-to-end app development tailored to your business—from product design and engineering to testing, launch, and ongoing support.</p></div>
        <div className="dm-new-service-grid">{appServices.map(([number, title, text]) => <article className="dm-new-service-card" key={number}><div className="dm-new-card-top"><span>{number}</span><i aria-hidden="true">↗</i></div><h3>{title}</h3><p>{text}</p><Link className="dm-pink-link" to="#contact">Learn more <span aria-hidden="true">→</span></Link></article>)}</div>
      </div></section>

      <section className="mobile-app-why"><div className="wrap mobile-app-why-grid">
        <div className="mobile-app-why-heading"><span className="dm-new-eyebrow">Why partner with Blix Technologies?</span><h2>A complete team for your app journey.</h2><p>We turn ideas into high-quality mobile apps aligned with your goals. Our collaborative process combines intuitive user experience, scalable engineering, and clear delivery from the first conversation through post-launch support.</p></div>
        <div className="mobile-app-strengths">{strengths.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </div></section>

      <section className="mobile-app-industries"><div className="wrap"><div className="dm-new-section-head"><div><span className="dm-new-eyebrow">Industries we serve</span><h2>Solutions shaped<br /><span>for your world.</span></h2></div><p>We tailor mobile app experiences to the needs of your customers, your team, and the industry you work in.</p></div><div className="mobile-app-industry-grid">{industries.map((industry, index) => <article key={industry}><span>0{index + 1}</span><h3>{industry}</h3><b aria-hidden="true">↗</b></article>)}</div></div></section>

      <section className="mobile-app-local"><div className="wrap mobile-app-local-grid"><div className="mobile-app-local-image"><img src="/about-strategy-meeting.png" alt="Blix team discussing a mobile app project" loading="lazy" /></div><div className="dm-new-copy"><span className="dm-new-eyebrow">Mobile app development in Noida</span><h2>Local insight. A world of possibility.</h2><p>We understand the needs of local businesses and the expectations of users across wider markets. Our team creates apps that balance innovation with practical functionality and cost-conscious planning.</p><p>Whether you’re a startup or an established company, we design user-friendly, performance-focused mobile solutions to strengthen engagement and support lasting growth.</p></div></div></section>

      <section className="dm-new-cta"><div className="wrap dm-new-cta-inner"><div><span className="dm-new-eyebrow">Ready to bring your app idea to life?</span><h2>Let’s build a mobile experience that moves your business forward.</h2><p>Talk with our app development specialists for a free consultation and a custom plan for your product.</p></div><Link className="dm-new-cta-link" to="#contact">Get a free proposal <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  )
}
