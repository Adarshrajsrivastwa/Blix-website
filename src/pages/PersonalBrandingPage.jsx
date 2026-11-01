import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

const personalBrandingImage = 'https://blixtechnologies.com/wp-content/uploads/2025/08/personal-branding_blix-2-1024x683.jpg'
const contentImage = 'https://blixtechnologies.com/wp-content/uploads/2025/08/personal-branding_blix_2-1024x628.jpg'

const pillars = [
  ['01', 'A voice that feels like you', 'Develop a clear brand message, tone, and visual identity that stays consistent across LinkedIn, Instagram, and your website.'],
  ['02', 'Content that builds authority', 'Share professional insights, achievements, and behind-the-scenes moments that show your knowledge, values, and credibility.'],
  ['03', 'A presence people can discover', 'Use optimized bios, strong headlines, and platform-specific strategies to reach the right audience organically.'],
  ['04', 'Growth you can understand', 'Track engagement, profile reach, and inbound leads with regular reports that show what is working.'],
]

export default function PersonalBrandingPage() {
  return (
    <main id="top" className="digital-marketing-page dm-redesign personal-branding-page">
      <SEO title="Personal Branding Services | Blix Technologies" description="Build a distinctive personal brand with a clear identity, strategic content, stronger digital visibility, and performance tracking from Blix Technologies." keywords="personal branding services, personal brand strategy, LinkedIn branding, professional brand, Blix Technologies" />

      <section className="dm-new-hero pb-hero">
        <div className="wrap dm-new-hero-grid">
          <div className="dm-new-hero-copy">
            <span className="dm-new-eyebrow"><i /> Personal branding · Blix Technologies</span>
            <h1>You’re the brand. <span>We’re the strategy behind it.</span></h1>
            <p>We craft powerful personal brands that showcase your identity, build trust, and leave a lasting impact.</p>
            <Link className="dm-pink-link" to="/#contact">Shape your personal brand <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="dm-new-hero-image pb-hero-image"><img src={personalBrandingImage} alt="Personal brand strategy and creative direction" fetchPriority="high" /><div className="pb-image-card"><span>YOUR IDENTITY, CLEARLY TOLD</span><b>Be known for<br />what makes you, you.</b></div></div>
        </div>
      </section>

      <section className="dm-new-intro pb-intro">
        <div className="wrap dm-new-intro-grid">
          <div className="dm-new-intro-image pb-intro-image"><img src={contentImage} alt="Personal branding content and creative planning" loading="lazy" /><span>YOUR STORY, WITH PURPOSE <b>↗</b></span></div>
          <div className="dm-new-copy">
            <span className="dm-new-eyebrow">Why personal branding is a game-changer</span>
            <h2>People connect with people—not logos.</h2>
            <p>Whether you’re a working professional, entrepreneur, or creator, your personal brand is what sets you apart. It brings your values, expertise, and personality into focus so you can show up in your industry with confidence.</p>
            <p>We help you create a distinct identity that feels authentic, earns trust, and makes it easier for the right people to understand what you bring.</p>
          </div>
        </div>
      </section>

      <section className="pb-pillars">
        <div className="wrap">
          <div className="dm-new-section-head"><div><span className="dm-new-eyebrow">A personal brand designed with purpose</span><h2>Build a presence<br /><span>that moves with you.</span></h2></div><p>From the story you tell to the way people find you, we create a consistent personal brand that grows alongside your career or business.</p></div>
          <div className="pb-pillar-grid">{pillars.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="pb-story">
        <div className="wrap pb-story-grid">
          <div className="pb-story-image"><img src={personalBrandingImage} alt="Creative personal branding moodboard and visual identity" loading="lazy" /><span>MAKE YOUR EXPERTISE VISIBLE <b>↗</b></span></div>
          <div className="dm-new-copy"><span className="dm-new-eyebrow">Your voice, your brand</span><h2>Tell your story. Build your authority.</h2><p>A successful personal brand is more than appearances. It is a clear story that connects your expertise with the people you want to reach.</p><p>We shape your message, tone, and visual identity, then plan content that reflects your knowledge and values—from professional insights and achievements to the moments behind your work.</p><p>With platform-specific strategies and optimized profiles, we help your brand get discovered by the right audience—whether they are looking for a speaker, collaborator, or expert.</p></div>
        </div>
      </section>

      <section className="pb-measure">
        <div className="wrap pb-measure-inner"><div><span className="dm-new-eyebrow">Track growth that matters</span><h2>See how your presence is moving you forward.</h2><p>We track engagement, profile reach, and inbound leads so you can understand what is resonating and how your online presence is supporting your professional goals.</p></div><Link className="dm-new-cta-link" to="/#contact">Let’s build your brand <span aria-hidden="true">↗</span></Link></div>
      </section>
    </main>
  )
}
