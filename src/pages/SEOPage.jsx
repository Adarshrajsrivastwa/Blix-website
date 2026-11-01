import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

const seoServices = [
  ['01', 'Keyword research & strategy', 'Find the relevant, high-intent searches your customers use, then prioritize opportunities by intent, competition, and business value.'],
  ['02', 'Technical SEO', 'Improve site speed, crawlability, indexing, mobile experience, and structured data so search engines can access your site.'],
  ['03', 'On-page SEO', 'Strengthen page relevance with useful content, clear headings, metadata, internal links, and a better visitor experience.'],
  ['04', 'Local SEO', 'Help nearby customers discover your business with local search optimization, Google Business Profile support, and citations.'],
  ['05', 'Link building', 'Build authority through relevant, high-quality links and outreach that supports sustainable search visibility.'],
  ['06', 'Off-page SEO', 'Grow trust beyond your website through brand mentions, content outreach, and a consistent search presence.'],
]

const steps = [
  ['01', 'Discover', 'Learn about your audience, goals, market, and the searches that matter to your business.'],
  ['02', 'Analyze', 'Review your website health, current visibility, competitors, and opportunities for improvement.'],
  ['03', 'Strategize', 'Set priorities, choose target searches, and build a practical roadmap for your site.'],
  ['04', 'Optimize', 'Improve technical foundations, content, local visibility, and authority step by step.'],
  ['05', 'Measure', 'Track rankings, organic traffic, engagement, and leads with clear reporting.'],
  ['06', 'Adjust', 'Use performance data to refine the work and focus on what is producing progress.'],
]

const outcomes = [
  'Improve rankings for relevant search terms',
  'Attract more qualified organic visitors',
  'Reach customers actively looking for your services',
  'Strengthen website usability and technical health',
  'Build lasting search visibility and brand trust',
  'Understand progress through clear analytics',
]

export default function SEOPage() {
  return (
    <main id="top" className="digital-marketing-page dm-redesign seo-redesign">
      <SEO title="SEO Services in Noida | Blix Technologies" description="Improve search visibility, attract qualified organic traffic, and generate better leads with tailored SEO services from Blix Technologies." keywords="SEO services Noida, SEO company, local SEO, technical SEO, keyword research, Blix Technologies" />

      <section className="dm-new-hero">
        <div className="wrap dm-new-hero-grid">
          <div className="dm-new-hero-copy">
            <span className="dm-new-eyebrow"><i /> SEO services · Noida, India</span>
            <h1>SEO that understands <span>your business.</span></h1>
            <p>Improve your visibility, reach the right audience, and turn more relevant searches into meaningful inquiries.</p>
            <Link className="dm-pink-link" to="/#contact">Talk with an SEO specialist <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-hero-image seo-hero-image">
            <img src="/blog-technical-seo.jpg" alt="Search performance and technical SEO analysis" fetchPriority="high" />
            <div className="seo-image-panel"><span>SEARCH VISIBILITY</span><b>Be found by<br />the right people.</b><i>↗</i></div>
          </div>
        </div>
      </section>

      <section className="dm-new-intro">
        <div className="wrap dm-new-intro-grid">
          <div className="dm-new-intro-image seo-intro-image"><img src="/campaign-planning.png" alt="Team reviewing search strategy and customer needs" loading="lazy" /><span>STRATEGY BEFORE TACTICS <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">SEO built around your goals</span>
            <h2>More visibility. Better-fit visitors. Stronger leads.</h2>
            <p>Every business wants to be easier to find, but it can be hard to know why a website is not performing as expected. We begin by understanding your goals, customers, and current search presence.</p>
            <p>Then we build a focused SEO strategy to improve rankings, attract relevant visitors, and generate consistent inquiries. SEO is more than keywords: it brings together useful content, a healthy website, and a trusted presence across search.</p>
          </div>
        </div>
      </section>

      <section className="seo-basics">
        <div className="wrap">
          <div className="dm-new-section-head"><div><span className="dm-new-eyebrow">SEO, simply explained</span><h2>What is search engine<br /><span>optimization?</span></h2></div><p>SEO helps people discover your website when they search for products, services, or answers related to your business.</p></div>
          <div className="seo-basics-grid">
            <article><span>01</span><h3>Quality of traffic</h3><p>Reach people whose needs and interests align with the products or services you offer.</p></article>
            <article><span>02</span><h3>Quantity of traffic</h3><p>Grow the number of relevant visitors who discover your pages through search results.</p></article>
            <article><span>03</span><h3>Organic results</h3><p>Earn unpaid visibility in search results through useful content and a well-optimized website.</p></article>
          </div>
        </div>
      </section>

      <section className="dm-new-services seo-services" id="seo-services">
        <div className="wrap">
          <div className="dm-new-section-head"><div><span className="dm-new-eyebrow">Our SEO services</span><h2>Improve rankings.<br /><span>Get discovered.</span></h2></div><p>A connected mix of research, technical improvements, content, and authority building—prioritized for your business.</p></div>
          <div className="dm-new-service-grid">{seoServices.map(([number, title, text]) => <article className="dm-new-service-card" key={number}><div className="dm-new-card-top"><span>{number}</span><i aria-hidden="true">↗</i></div><h3>{title}</h3><p>{text}</p><Link className="dm-pink-link" to="/#contact">Learn more <span aria-hidden="true">→</span></Link></article>)}</div>
        </div>
      </section>

      <section className="seo-outcomes">
        <div className="wrap seo-outcomes-grid">
          <div><span className="dm-new-eyebrow">Why professional SEO matters</span><h2>Build a search presence that keeps working.</h2><p>Customers search, compare, and make decisions online. A focused SEO strategy helps your business show up for relevant searches, build trust, and create a stronger foundation for long-term growth.</p><p>We use search research, competitor insights, and performance tracking to replace guesswork with informed decisions.</p></div>
          <div className="seo-outcome-list"><h3>How SEO helps your business grow</h3>{outcomes.map((outcome, index) => <div key={outcome}><span>0{index + 1}</span><p>{outcome}</p><b aria-hidden="true">✓</b></div>)}</div>
        </div>
      </section>

      <section className="seo-process">
        <div className="wrap"><div className="dm-new-section-head"><div><span className="dm-new-eyebrow">Our SEO process</span><h2>Research. Improve.<br /><span>Keep growing.</span></h2></div><p>Clear stages make it easier to see what we are working on, what we are learning, and what comes next.</p></div><div className="seo-steps">{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>

      <section className="dm-new-cta"><div className="wrap dm-new-cta-inner"><div><span className="dm-new-eyebrow">Ready to increase organic visibility?</span><h2>Let’s help the right customers find you.</h2><p>Connect with our SEO team for a free consultation and a strategy focused on your audience, website, and goals.</p></div><Link className="dm-new-cta-link" to="/#contact">Get a free proposal <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  )
}
