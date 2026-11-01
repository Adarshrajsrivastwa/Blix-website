import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

const work = [
  ['01', 'Google review management', 'Monitor new Google reviews, organize customer feedback, and plan clear, professional responses that show customers you are listening.'],
  ['02', 'Negative review management', 'Understand the concern, prepare an appropriate response, and identify recurring issues. We focus on addressing genuine feedback, never hiding it.'],
  ['03', 'Online brand monitoring', 'Track business name mentions, public comments, customer feedback, and relevant competitor reviews across selected platforms.'],
  ['04', 'Social media reputation', 'Monitor comments and mentions, respond to public queries, and keep customer communication consistent across your social pages.'],
  ['05', 'Google Business Profile management', 'Keep business details, hours, services, and profile information accurate while staying aware of review activity.'],
  ['06', 'Reputation improvement', 'Review customer feedback, invite authentic reviews, and improve how your brand communicates with customers online.'],
  ['07', 'Competitor review analysis', 'Study publicly available reviews to understand common customer expectations, recurring concerns, and opportunities to improve.'],
]

const reasons = [
  ['Build customer trust', 'Genuine reviews and thoughtful responses help potential customers understand how you work.'],
  ['Handle complaints professionally', 'A considered response can acknowledge a concern and show that your business takes feedback seriously.'],
  ['Learn from customer feedback', 'Review patterns can help you spot friction and identify improvements to the customer experience.'],
  ['Keep your brand informed', 'Monitoring helps you stay aware of reviews, comments, and public brand mentions.'],
  ['Support more enquiries', 'A clear, credible online presence can give potential customers more confidence to contact you.'],
]

const platforms = [
  ['Google Business Profile', 'Reviews, ratings, business details, and customer feedback.'],
  ['Facebook', 'Recommendations, comments, and page interactions.'],
  ['Instagram', 'Comments, mentions, and customer conversations.'],
  ['LinkedIn', 'Business-related conversations and professional brand presence.'],
  ['YouTube', 'Comments and discussions on your business videos.'],
  ['Industry review sites', 'Relevant directories and review websites selected for your business.'],
]

const process = [
  ['Check your online presence', 'Review Google feedback, social pages, and other relevant public profiles.'],
  ['Find areas needing attention', 'Identify unanswered reviews, recurring complaints, and incorrect business information.'],
  ['Prepare a practical plan', 'Set priorities and monitoring coverage based on your business and current online presence.'],
  ['Manage reviews and feedback', 'Organize feedback and support professional, timely responses with your team.'],
  ['Monitor your brand', 'Check selected platforms for new reviews, comments, and brand mentions.'],
  ['Share clear updates', 'Report review activity and work completed, with practical recommendations.'],
]

const industries = [
  ['Real estate', 'Build buyer confidence with clear responses to project and service feedback.'],
  ['Hospitals and clinics', 'Support respectful communication around patient feedback.'],
  ['Hotels and restaurants', 'Stay on top of guest reviews, ratings, and service comments.'],
  ['Education', 'Monitor student and parent feedback across relevant profiles.'],
  ['E-commerce', 'Track product feedback, customer concerns, and brand mentions.'],
  ['IT and professional services', 'Maintain a credible business image and respond to client feedback.'],
]

const faqs = [
  ['What is Online Reputation Management (ORM)?', 'ORM is the process of monitoring and managing what people say about your business online. It can include review management, customer feedback, social media monitoring, and brand mention tracking.'],
  ['Why is online reputation important?', 'Customers often look at reviews and ratings before choosing a business. A credible online presence and professional responses can help them make a more informed decision.'],
  ['Can you remove negative Google reviews?', 'Only the platform can remove reviews, and it may do so when they violate its policies. We can help assess a review and report policy violations where appropriate. Genuine complaints should be addressed with a thoughtful response.'],
  ['How do you manage negative reviews?', 'We help understand the concern, prepare a professional response, and identify repeated issues that may point to improvements in the customer experience.'],
  ['How long does it take to improve an online reputation?', 'It depends on your current reviews, feedback, and monitoring needs. Some issues can be addressed quickly, while building a stronger reputation takes consistent effort.'],
  ['Do you provide Google review management?', 'Yes. We help businesses monitor Google reviews, organize customer feedback, and manage their Google Business Profile information.'],
  ['Can you manage social media reputation?', 'Yes. We can monitor comments, feedback, and brand mentions on the social platforms relevant to your business.'],
  ['How much do ORM services cost?', 'Cost depends on review volume, platform coverage, and the work involved. Contact us to discuss your requirements and request a tailored proposal.'],
  ['Do you provide ORM services in Noida and Delhi NCR?', 'Yes. Blix Technologies is based in Noida and serves businesses across Noida, Greater Noida, Ghaziabad, Delhi, Gurugram, and other Delhi NCR locations.'],
]

export default function OnlineReputationPage() {
  return (
    <main id="top" className="orm-page">
      <SEO
        title="Online Reputation Management Services in Noida"
        description="Manage your brand image with Blix Technologies. Get Google review management, negative review handling and online reputation management services in Noida."
        keywords="Online Reputation Management Services, Online Reputation Management Company in Noida"
        canonicalUrl="https://blixtechnologies.com/online-reputation-management/"
      />

      <section className="orm-hero">
        <div className="wrap orm-hero-grid">
          <div className="orm-hero-copy">
            <div className="orm-eyebrow"><i /> Online reputation management · Noida, India</div>
            <h1>Your online reputation matters. <span>Let’s keep it positive.</span></h1>
            <p>What do people see when they search for your business? We help you monitor reviews, manage customer feedback, and maintain a professional online image.</p>
            <p>Whether you’re a small business or an established brand, we’ll help you take better care of what customers see and hear online.</p>
            <Link className="orm-button" to="/contact">Get a free consultation <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="orm-hero-art" aria-label="Online reputation monitoring illustration">
            <div className="orm-art-orbit" />
            <div className="orm-art-card"><span className="orm-art-label">YOUR BRAND, IN FOCUS</span><b>Listen.<br />Respond.<br /><em>Build trust.</em></b><div className="orm-rating"><span aria-hidden="true">★★★★★</span><small>Customer feedback matters</small></div></div>
            <span className="orm-art-chip orm-chip-top">Reviews monitored <b>↗</b></span>
            <span className="orm-art-chip orm-chip-bottom"><i /> Clear, thoughtful responses</span>
          </div>
        </div>
      </section>

      <section className="orm-intro">
        <div className="wrap orm-intro-grid">
          <div className="orm-intro-heading"><span className="orm-eyebrow">Online reputation management · Noida</span><h2>Customers look you up <span>before they reach out.</span></h2><div className="orm-intro-index"><b>01</b><i /> FIRST IMPRESSIONS HAPPEN ONLINE</div></div>
          <div className="orm-intro-copy"><p>People often check Google reviews, ratings, and social media before choosing a company. Unanswered complaints or inaccurate business details can leave the wrong impression.</p><p>Blix Technologies helps businesses monitor online reviews, respond to feedback, and maintain a consistent brand presence across relevant platforms. We’re based in Noida and serve businesses across Greater Noida, Delhi NCR, and beyond.</p><p>Our focus is simple: help you understand what customers are saying and manage your online presence in a thoughtful, professional way.</p><Link to="#orm-services" className="orm-inline-link">See how we can help <span aria-hidden="true">↓</span></Link></div>
        </div>
      </section>

      <section className="orm-explainer">
        <div className="wrap orm-explainer-grid">
          <div className="orm-explainer-heading"><span className="orm-eyebrow">What is ORM?</span><h2>Make customer feedback part of the conversation.</h2><p>Online Reputation Management helps you understand and manage how your business appears across the web.</p></div>
          <div className="orm-explainer-card"><p>It means keeping track of what people say about your business and managing your brand’s image online. That can include checking Google reviews, responding to complaints, monitoring social comments, and keeping business information up to date.</p><div className="orm-three-actions"><article><span>01</span><b>Listen</b><small>Monitor what customers share.</small></article><article><span>02</span><b>Respond</b><small>Address feedback with care.</small></article><article><span>03</span><b>Improve</b><small>Learn from recurring themes.</small></article></div></div>
        </div>
      </section>

      <section className="orm-benefits">
        <div className="wrap"><div className="orm-section-head"><div><span className="orm-eyebrow">Why reputation management matters</span><h2>Trust is built in the details.</h2></div><p>Reviews can influence a customer’s decision. A consistent process helps you understand feedback and respond with care.</p></div>
          <div className="orm-benefit-grid">{reasons.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="orm-services" id="orm-services">
        <div className="wrap"><div className="orm-section-head"><div><span className="orm-eyebrow">Our ORM services</span><h2>Practical support for your online reputation.</h2></div><p>We focus on the review sources and customer conversations that matter to your business.</p></div>
          <div className="orm-work-grid">{work.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><i aria-hidden="true">↗</i></article>)}</div>
        </div>
      </section>

      <section className="orm-platforms">
        <div className="wrap orm-platforms-grid"><div><span className="orm-eyebrow">Platforms we monitor</span><h2>Be present where customers are talking.</h2><p>We focus on the platforms that matter most to your customers and your industry.</p></div>
          <div className="orm-platform-list">{platforms.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="orm-process">
        <div className="wrap"><div className="orm-section-head"><div><span className="orm-eyebrow">How we work</span><h2>A simple process, handled with care.</h2></div><p>We help you stay aware of customer feedback and keep responses organized.</p></div>
          <div className="orm-process-grid">{process.map(([title, text], index) => <article key={title}><span>STEP 0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="orm-industries">
        <div className="wrap"><div className="orm-section-head"><div><span className="orm-eyebrow">Who we support</span><h2>ORM for businesses that rely on trust.</h2></div><p>Our services can support businesses that want to maintain a strong, professional online image.</p></div>
          <div className="orm-industry-grid">{industries.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="orm-why">
        <div className="wrap orm-why-inner"><div><span className="orm-eyebrow">Why Blix Technologies?</span><h2>Thoughtful management for long-term trust.</h2><p>We take time to understand your business and customers before recommending a plan. Our team helps you handle feedback professionally, stay informed about your public presence, and coordinate with other marketing activity when needed.</p></div>
          <ul><li>Understand your business, customers, and industry</li><li>Take positive and negative feedback seriously</li><li>Monitor relevant platforms and brand mentions</li><li>Keep you updated on review activity and ongoing work</li><li>Focus on genuine feedback and long-term customer trust</li></ul>
        </div>
      </section>

      <section className="orm-faq">
        <div className="wrap"><div className="orm-section-head"><div><span className="orm-eyebrow">Frequently asked questions</span><h2>Clear answers about ORM.</h2></div><p>More about reviews, customer feedback, and protecting trust online.</p></div>
          <div className="orm-faq-list">{faqs.map(([question, answer], index) => <details key={question}><summary><span>0{index + 1}</span>{question}<i aria-hidden="true">+</i></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="orm-cta"><div className="wrap orm-cta-inner"><div><span className="orm-eyebrow">Your business reputation deserves better care</span><h2>Let’s build a stronger online reputation.</h2><p>Tell us what you’re seeing online. We’ll discuss your priorities and the right next steps for your business.</p></div><Link className="orm-button" to="/contact">Get a free consultation <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  )
}
