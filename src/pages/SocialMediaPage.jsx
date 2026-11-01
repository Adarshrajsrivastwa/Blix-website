import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

const services = [
  ['01', 'Social platform strategy', 'Choose the right platforms and build a consistent presence on Instagram, Facebook, LinkedIn, and other relevant channels.'],
  ['02', 'Sales campaigns', 'Reach ideal audiences with targeted campaigns shaped around demographics, interests, behavior, and business goals.'],
  ['03', 'Community & reputation', 'Stay close to your customers by monitoring feedback, responding thoughtfully, and building lasting trust.'],
  ['04', 'Competitor analysis', 'Understand what others in your category are doing, uncover gaps, and find ways to make your brand more distinctive.'],
  ['05', 'Research & analytics', 'Use audience insights, platform trends, and performance data to make informed improvements to your content and campaigns.'],
  ['06', 'Campaign management', 'Plan, publish, monitor, and optimize campaigns with clear ownership and regular performance reviews.'],
]

const strengths = [
  ['01', 'Audience-first thinking', 'We shape campaigns around your audience, market, and brand so your message feels relevant and clear.'],
  ['02', 'Always improving', 'We follow platform changes and audience behavior, then use what we learn to refine the strategy.'],
  ['03', 'Clear reporting', 'You get transparent campaign updates and useful insights into reach, engagement, and outcomes.'],
]

export default function SocialMediaPage() {
  return (
    <main id="top" className="digital-marketing-page dm-redesign social-redesign">
      <SEO title="Social Media Marketing Services | Blix Technologies" description="Grow your audience and strengthen your brand with social media strategy, content, community support, and targeted campaigns from Blix Technologies." keywords="social media marketing Noida, social media services, social media campaigns, content strategy, Blix Technologies" />

      <section className="dm-new-hero">
        <div className="wrap dm-new-hero-grid">
          <div className="dm-new-hero-copy">
            <span className="dm-new-eyebrow"><i /> Social media marketing · Noida, India</span>
            <h1>Grow your audience. <span>Expand your reach.</span></h1>
            <p>Build a social presence that brings your brand closer to customers and turns attention into lasting relationships.</p>
            <Link className="dm-pink-link" to="/#contact">Plan your social strategy <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-hero-image social-hero-image">
            <img src="/studio-session.png" alt="Creative team collaborating on social media content" fetchPriority="high" />
            <div className="social-hero-card"><span>CONTENT · COMMUNITY · CAMPAIGNS</span><b>Make every<br />interaction matter.</b><i>↗</i></div>
          </div>
        </div>
      </section>

      <section className="dm-new-intro">
        <div className="wrap dm-new-intro-grid">
          <div className="dm-new-intro-image social-intro-image"><img src="/home-team-strategy.png" alt="Team planning a social media campaign" loading="lazy" /><span>BUILT FOR YOUR AUDIENCE <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Social media marketing in Noida</span>
            <h2>Show up where your customers connect.</h2>
            <p>Social media gives businesses a direct way to build a professional presence, share useful ideas, and connect with customers. The right platforms can help grow brand awareness, strengthen loyalty, and support sales.</p>
            <p>We get to know your audience and goals, then create a practical plan for content, community, and campaigns. Each channel has a purpose, and every activity connects back to your wider marketing strategy.</p>
          </div>
        </div>
      </section>

      <section className="social-basics">
        <div className="wrap">
          <div className="dm-new-section-head"><div><span className="dm-new-eyebrow">Social media, made useful</span><h2>What social media<br /><span>marketing does.</span></h2></div><p>Bring social platforms and thoughtful marketing together to reach people, build relationships, and support your business goals.</p></div>
          <div className="social-basics-grid"><article><span>01</span><h3>Choose your platforms</h3><p>Focus on the spaces where your audience spends time and where your brand can contribute meaningfully.</p></article><article><span>02</span><h3>Share with purpose</h3><p>Create useful, engaging content that communicates your value and gives people a reason to connect.</p></article><article><span>03</span><h3>Build relationships</h3><p>Listen, respond, and keep learning from your community to build trust over time.</p></article></div>
        </div>
      </section>

      <section className="dm-new-services social-services" id="social-services">
        <div className="wrap">
          <div className="dm-new-section-head"><div><span className="dm-new-eyebrow">Our social media services</span><h2>From the first post<br /><span>to lasting growth.</span></h2></div><p>Hire a dedicated social media team to plan, create, and manage campaigns with your goals in view.</p></div>
          <div className="dm-new-service-grid">{services.map(([number, title, text]) => <article className="dm-new-service-card" key={number}><div className="dm-new-card-top"><span>{number}</span><i aria-hidden="true">↗</i></div><h3>{title}</h3><p>{text}</p><Link className="dm-pink-link" to="/#contact">Learn more <span aria-hidden="true">→</span></Link></article>)}</div>
        </div>
      </section>

      <section className="social-growth">
        <div className="wrap social-growth-grid">
          <div className="dm-new-copy"><span className="dm-new-eyebrow">A stronger social presence</span><h2>Turn connection into momentum.</h2><p>In a competitive market, social media can help your business stand out, keep customers informed, and create new ways for people to discover what you offer.</p><p>For startups, growing businesses, and established brands, a thoughtful social strategy makes content more consistent and campaigns more focused. We connect social activity with the rest of your marketing so every channel works together.</p><ul className="social-check-list"><li>Build brand awareness with consistent, recognizable content</li><li>Reach relevant audiences with targeted campaigns</li><li>Learn from campaign data and audience feedback</li><li>Support customer loyalty through useful conversations</li></ul></div>
          <div className="social-growth-image"><img src="/blog-social-pricing.jpg" alt="Social media campaign planning and performance" loading="lazy" /><div><span>STRATEGY THAT STAYS IN STEP</span><b>Listen. Create.<br />Learn. Repeat.</b></div></div>
        </div>
      </section>

      <section className="social-why">
        <div className="wrap social-why-grid">
          <div className="social-why-image"><img src="/about-strategy-meeting.png" alt="Marketing team developing a social strategy" loading="lazy" /><span>BLIX SOCIAL TEAM <b>↗</b></span></div>
          <div className="dm-new-copy"><span className="dm-new-eyebrow">Why choose Blix Technologies?</span><h2>Social marketing with a wider view.</h2><p>We combine audience understanding, creative thinking, and campaign insights to help brands maintain a strong social presence. You get a team that listens, communicates clearly, and adapts the work as your business evolves.</p><div className="social-strength-list">{strengths.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div>
        </div>
      </section>

      <section className="dm-new-cta"><div className="wrap dm-new-cta-inner"><div><span className="dm-new-eyebrow">Let’s get your project moving</span><h2>Make social media work harder for your business.</h2><p>Tell us what you want to achieve. Our team will help shape a social media plan to reach the right people and grow your brand.</p></div><Link className="dm-new-cta-link" to="/#contact">Request a proposal <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  )
}
