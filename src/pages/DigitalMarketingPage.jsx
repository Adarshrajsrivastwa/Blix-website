import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

const services = [
  ['01', 'Search engine optimization', 'Improve search rankings and attract organic traffic with keyword research, technical improvements, and useful content.'],
  ['02', 'Content marketing', 'Turn your expertise into blogs, web pages, and social posts that build your brand voice and meaningful customer connections.'],
  ['03', 'Social media marketing', 'Grow your audience with engaging content and targeted campaigns across Instagram, Facebook, and LinkedIn.'],
  ['04', 'Email marketing', 'Connect with your audience through thoughtful campaigns and automated journeys that build loyalty and support sales.'],
  ['05', 'Online reputation management', 'Build trust and protect your brand image through attentive review monitoring and reputation support.'],
  ['06', 'Personal branding', 'Help professionals stand out with a distinctive strategy and digital presence that builds credibility and opportunity.'],
]

const strengths = [
  ['01', 'Professional & creative minds', 'We make complex marketing decisions easier to understand, then turn the right ideas into clear, creative work.'],
  ['02', 'Years of experience', 'Our team brings practical experience across channels and tailors the work to your goals and customers.'],
  ['03', 'Client-oriented approach', 'We take time to understand your business, competitors, and brand before putting a focused strategy into action.'],
]

export default function DigitalMarketingPage() {
  return (
    <main id="top" className="digital-marketing-page dm-redesign">
      <SEO
        title="Digital Marketing Services in Noida | Blix Technologies"
        description="Grow your client base with tailored digital marketing from Blix Technologies, including SEO, PPC, social media, content, email, reputation management, and personal branding."
        keywords="digital marketing agency Noida, digital marketing services, SEO, PPC, social media marketing, Blix Technologies"
      />

      <section className="dm-new-hero">
        <div className="wrap dm-new-hero-grid">
          <div className="dm-new-hero-copy">
            <span className="dm-new-eyebrow"><i /> Digital marketing services · Noida, India</span>
            <h1>Grow your client base with <span>smarter marketing.</span></h1>
            <p>Data-driven strategies built to increase visibility, reach the right audience, and help your business grow.</p>
            <Link className="dm-pink-link" to="/#contact">Talk with our team <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-hero-image">
            <img src="/studio-session.png" alt="Creative team working together on a digital marketing project" fetchPriority="high" />
            <div className="dm-hero-image-tag"><span>BLIX TECHNOLOGIES</span><b>Strategy, creativity<br />and measurable growth.</b></div>
            <span className="dm-hero-image-number">01 <i /> DIGITAL GROWTH</span>
          </div>
        </div>
      </section>

      <section className="dm-new-intro">
        <div className="wrap dm-new-intro-grid">
          <div className="dm-new-intro-image"><img src="/campaign-planning.png" alt="Marketing team planning a targeted campaign" loading="lazy" /><span>PLAN WITH PURPOSE <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Digital marketing that drives real results</span>
            <h2>Make every marketing effort count.</h2>
            <p>At Blix Technologies, we help businesses boost visibility, attract customers, and make more of their marketing investment. From SEO, PPC, and social media to content creation and branding, we shape the work around your business goals.</p>
            <p>Every business is different. We create a tailored plan to reach the right audience, measure what matters, and keep improving—so your digital presence can support long-term growth.</p>
            <Link className="dm-pink-link" to="/#contact">Build a plan around your goals <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="dm-new-services" id="dm-services">
        <div className="wrap">
          <div className="dm-new-section-head">
            <div><span className="dm-new-eyebrow">Our digital marketing services</span><h2>One strategy.<br /><span>The right channels.</span></h2></div>
            <p>We consult, strategize, and deliver campaigns that help you connect with customers and move your business forward.</p>
          </div>
          <div className="dm-new-service-grid">
            {services.map(([number, title, text]) => <article className="dm-new-service-card" key={number}>
              <div className="dm-new-card-top"><span>{number}</span><i aria-hidden="true">↗</i></div>
              <h3>{title}</h3><p>{text}</p>
              <Link className="dm-pink-link" to="/#contact">Learn more <span aria-hidden="true">→</span></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="dm-new-growth">
        <div className="wrap dm-new-growth-grid">
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Engage more clients · Rank higher</span>
            <h2>Be where your customers are looking.</h2>
            <p>Your customers are already online. Digital marketing helps your business meet them there, build brand awareness, and generate leads. Search, social media, paid campaigns, and useful content can put your business in front of the people who matter most.</p>
            <p>A strong online presence also helps nurture relationships with existing customers. With targeted campaigns and clear measurement, you can learn what works, improve the customer journey, and turn attention into lasting trust.</p>
            <Link className="dm-pink-link" to="/#contact">Explore your growth opportunities <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-growth-image"><img src="/home-team-strategy.png" alt="Business team reviewing a digital growth strategy" loading="lazy" /><div><span>REACH THE RIGHT AUDIENCE</span><b>Then give them a reason<br />to stay.</b></div></div>
        </div>
      </section>

      <section className="dm-new-why">
        <div className="wrap dm-new-why-grid">
          <div className="dm-new-why-image"><img src="/about-strategy-meeting.png" alt="Blix team collaborating around a marketing strategy" loading="lazy" /><span>YOUR STRATEGY PARTNER <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Why choose Blix Technologies?</span>
            <h2>A partner invested in your growth.</h2>
            <p>Our experienced team, thoughtful planning, and dedicated support keep each campaign focused on your needs. We learn your brand, tailor the strategy, and work alongside you to improve results over time.</p>
            <div className="dm-new-strength-list">{strengths.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          </div>
        </div>
      </section>

      <section className="dm-new-cta"><div className="wrap dm-new-cta-inner"><div><span className="dm-new-eyebrow">Ready for your next step?</span><h2>Let’s grow your business with marketing that works for you.</h2><p>Connect with our digital marketing experts for a free consultation and a strategy tailored to your goals.</p></div><Link className="dm-new-cta-link" to="/#contact">Get a free proposal <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  )
}
