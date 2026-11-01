import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import HomeFaq from '../components/HomeFaq.jsx'

const services = [
  ['01', 'Search engine optimization', 'Improve search visibility and attract relevant visitors through keyword research, technical fixes, local SEO, and useful content.', '/services/seo', 'Explore SEO services'],
  ['02', 'Google Ads & PPC management', 'Reach people actively searching for your products or services with carefully planned, measured advertising campaigns.', '#contact', 'Plan a PPC campaign'],
  ['03', 'Social media marketing', 'Build a recognisable brand with a clear strategy, useful content, community management, and targeted campaigns.', '/services/social-media', 'Explore social media marketing'],
  ['04', 'Content marketing & writing', 'Explain what makes your business valuable with relevant website copy, blogs, service pages, and social content.', '#contact', 'Discuss content marketing'],
  ['05', 'Email marketing', 'Stay connected with customers and prospects through thoughtful campaigns, newsletters, and automated follow-ups.', '#contact', 'Plan email campaigns'],
  ['06', 'Online reputation management', 'Monitor reviews and brand mentions, respond thoughtfully, and support a trusted online presence.', '/services/orm', 'Explore reputation management'],
  ['07', 'Personal branding', 'Help founders and professionals express their expertise, build credibility, and become easier to discover online.', '/services/personal-branding', 'Explore personal branding'],
  ['08', 'Website design & development', 'Create a mobile-friendly, easy-to-use website that clearly presents your business and guides visitors to take action.', '/services/web-development', 'Explore website development'],
]

const benefits = [
  ['Reach more customers', 'Connect with people who are looking for the products or services you provide.'],
  ['Build a recognisable brand', 'Create a consistent presence across search, social media, advertising, and your website.'],
  ['Generate business enquiries', 'Make it easier for potential customers to find you, understand your offer, and get in touch.'],
  ['Learn what is working', 'Review campaign and website performance to make informed improvements over time.'],
]

const process = [
  ['01', 'Understand your business', 'We discuss your goals, customers, services, budget, and current marketing activity.'],
  ['02', 'Research and plan', 'We look at your audience, market, competitors, and the channels that fit your priorities.'],
  ['03', 'Put the strategy to work', 'Our team coordinates the selected marketing services, content, and campaigns.'],
  ['04', 'Measure and improve', 'We review performance with you and adjust the plan as your business learns and grows.'],
]

const industries = ['Real estate & property', 'IT & software', 'Healthcare & clinics', 'Education & e-learning', 'E-commerce & retail', 'Manufacturing', 'Hospitality', 'Consultants & professional services', 'Startups & small businesses']

const faqs = [
  ['What is included in 360° digital marketing?', 'It can include SEO, paid advertising, social media, content, email, reputation management, personal branding, and website development. We select the mix according to your goals.'],
  ['Why work with a digital marketing agency?', 'An agency brings different marketing skills together to plan, deliver, and review your online activity. It can help you coordinate channels and make better use of your available resources.'],
  ['How much do digital marketing services cost?', 'Pricing depends on the services, platforms, scope, and goals involved. We discuss your requirements and budget before recommending a suitable plan.'],
  ['How long does digital marketing take to show results?', 'Timelines vary by channel. Paid campaigns can begin reaching audiences after launch, while SEO usually needs sustained work over several months to build meaningful visibility.'],
  ['Which service is right for my business?', 'It depends on your customers and goals. SEO can support organic discovery, paid ads can reach active searchers, and social media can help build awareness and engagement.'],
  ['Do you provide services across Delhi NCR?', 'Yes. Blix Technologies is based in Noida and works with businesses across Delhi NCR, India, and international markets.'],
  ['Can you manage all our marketing activities?', 'We offer multiple services under one roof. You can choose individual services or combine them into a coordinated plan.'],
  ['Do you share performance updates?', 'We provide updates and reporting for the services selected, which may include website traffic, search performance, advertising, social engagement, and enquiries.'],
]

export default function DigitalMarketingPage() {
  return (
    <main id="top" className="digital-marketing-page dm-redesign digital-marketing-services-page">
      <SEO
        title="360° Digital Marketing Services in Noida | Blix Technologies"
        description="Grow your business with tailored digital marketing from Blix Technologies in Noida: SEO, Google Ads, social media, content, email, reputation management, and web development."
        keywords="360 digital marketing services, digital marketing agency Noida, SEO, Google Ads, social media marketing, Blix Technologies"
      />

      <section className="dm-new-hero">
        <div className="wrap dm-new-hero-grid">
          <div className="dm-new-hero-copy">
            <span className="dm-new-eyebrow"><i /> 360° digital marketing · Noida, India</span>
            <h1>Grow your business with <span>the right digital strategy.</span></h1>
            <p>More than a website or social page: build a connected online presence that helps the right customers discover and choose your business.</p>
            <Link className="dm-pink-link" to="/contact">Get a free consultation <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-hero-image">
            <img src="/studio-session.png" alt="Creative team collaborating on a digital marketing strategy" fetchPriority="high" />
            <div className="dm-hero-image-tag"><span>BLIX TECHNOLOGIES</span><b>Strategy, creativity<br />and consistent progress.</b></div>
            <span className="dm-hero-image-number">01 <i /> DIGITAL GROWTH</span>
          </div>
        </div>
      </section>

      <section className="dm-new-intro">
        <div className="wrap dm-new-intro-grid">
          <div className="dm-new-intro-image"><img src="/campaign-planning.png" alt="Marketing team planning a campaign around business goals" loading="lazy" /><span>PLAN WITH PURPOSE <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Your trusted digital marketing agency in Noida</span>
            <h2>Find the right customers and give them a reason to choose you.</h2>
            <p>At Blix Technologies, we take time to understand your business, audience, competitors, and goals before recommending a marketing plan. From SEO and Google Ads to social media, content, and website development, we bring the right activities together around your needs.</p>
            <p>Based in Noida, we work with businesses across Delhi NCR, India, and international markets. Whether you want more website traffic, enquiries, or social engagement, we help you choose practical next steps.</p>
            <Link className="dm-pink-link" to="/contact">Talk through your goals <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="dm-new-growth">
        <div className="wrap dm-new-growth-grid">
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">One connected strategy</span>
            <h2>What does 360° digital marketing mean?</h2>
            <p>It means using complementary online channels to connect with customers throughout their decision-making journey. Someone might first find your business on Google, visit your website, follow you on social media, and later enquire after seeing a campaign.</p>
            <p>When search, advertising, social media, content, and your website work together, each channel can support the next. We plan and manage these activities according to your business requirements.</p>
            <Link className="dm-pink-link" to="#dm-services">See the services <span aria-hidden="true">↓</span></Link>
          </div>
          <div className="dm-new-growth-image"><img src="/home-team-strategy.png" alt="Business team reviewing a connected digital marketing plan" loading="lazy" /><div><span>REACH THE RIGHT AUDIENCE</span><b>Make every channel<br />work together.</b></div></div>
        </div>
      </section>

      <section className="dm-new-services" id="dm-services">
        <div className="wrap">
          <div className="dm-new-section-head">
            <div><span className="dm-new-eyebrow">Our digital marketing services</span><h2>Everything your brand needs<br /><span>to grow online.</span></h2></div>
            <p>Choose individual services or bring them together in a coordinated plan, all under one roof.</p>
          </div>
          <div className="dm-new-service-grid">
            {services.map(([number, title, text, href, label]) => <article className="dm-new-service-card" key={number}>
              <div className="dm-new-card-top"><span>{number}</span><i aria-hidden="true">↗</i></div>
              <h3>{title}</h3><p>{text}</p>
              <Link className="dm-pink-link" to={href}>{label} <span aria-hidden="true">→</span></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="dm-new-intro dm-benefits-section">
        <div className="wrap">
          <div className="dm-new-section-head">
            <div><span className="dm-new-eyebrow">How digital marketing helps</span><h2>Build momentum<br /><span>that supports growth.</span></h2></div>
            <p>With a thoughtful strategy, your online activity can help you reach people, build trust, and understand what moves your business forward.</p>
          </div>
          <div className="dm-new-service-grid">
            {benefits.map(([title, text], index) => <article className="dm-new-service-card" key={title}><div className="dm-new-card-top"><span>0{index + 1}</span><i aria-hidden="true">↗</i></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="dm-new-why">
        <div className="wrap dm-new-why-grid">
          <div className="dm-new-why-image"><img src="/about-strategy-meeting.png" alt="Blix team discussing digital marketing priorities and campaign plans" loading="lazy" /><span>YOUR STRATEGY PARTNER <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">A straightforward process</span>
            <h2>Thoughtful planning. Clear next steps.</h2>
            <p>We learn how your business works, then help you focus your time and budget on marketing activities that fit.</p>
            <div className="dm-new-strength-list">{process.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          </div>
        </div>
      </section>

      <section className="dm-new-growth dm-industries-section">
        <div className="wrap dm-new-growth-grid">
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Solutions for different industries</span>
            <h2>Marketing shaped around your market.</h2>
            <p>Every industry has its own customers, decision cycles, and requirements. We adapt the strategy to your business and the people you want to reach.</p>
            <div className="dm-industries-list">{industries.map((industry) => <span key={industry}>{industry}</span>)}</div>
          </div>
          <div className="dm-new-growth-image"><img src="/studio-session.png" alt="Marketing team collaborating on campaign ideas for different industries" loading="lazy" /><div><span>BUILT AROUND YOUR BUSINESS</span><b>Useful strategy.<br />Made for your market.</b></div></div>
        </div>
      </section>

      <HomeFaq
        items={faqs.map(([q, a]) => ({ q, a }))}
        description="Answers to common questions about choosing and planning digital marketing services for your business."
        contactHref="/contact"
      />

      <section className="dm-new-cta"><div className="wrap dm-new-cta-inner"><div><span className="dm-new-eyebrow">Looking for the right digital marketing partner?</span><h2>Let’s find the right way to grow online.</h2><p>Tell us about your business and goals. Our team will help you explore a practical marketing plan and next steps.</p></div><Link className="dm-new-cta-link" to="/contact">Get a free consultation <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  )
}
