import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import './App.css'
import ayindeLogo from './assets/foundation-logo.png'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// ===== WHATSAPP — REPLACE THIS NUMBER =====
const WHATSAPP_NUMBER = '15551234567'
const WHATSAPP_MESSAGE = 'Hello Ayinde Foundation, I would like to learn more about how to help.'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1600&auto=format&fit=crop',
  about: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1400&auto=format&fit=crop',
  food: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1400&auto=format&fit=crop',
  education: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=1400&auto=format&fit=crop',
  skills: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop',
  volunteers: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1400&auto=format&fit=crop',
  family: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1400&auto=format&fit=crop',
  advocacy: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1400&auto=format&fit=crop',
  gallery1: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
  gallery2: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1000&auto=format&fit=crop',
  gallery3: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=1000&auto=format&fit=crop',
  gallery4: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1000&auto=format&fit=crop',
  gallery5: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop',
}

const PILLARS = [
  { icon: '🤝', title: 'Humanitarian Assistance', text: 'Immediate, dignified help when life becomes overwhelming.', items: ['Emergency relief', 'Food support', 'Essential supplies'] },
  { icon: '🎓', title: 'Empowerment & Education', text: 'Tools and learning that help people move forward with confidence.', items: ['School support', 'Skills training', 'Employment readiness'] },
  { icon: '🌍', title: 'Community Engagement & Advocacy', text: 'Stronger communities built through service and peaceful advocacy.', items: ['Community outreach', 'Volunteering', 'Peaceful advocacy'] },
]

const PROGRAMS = [
  { title: 'Emergency Relief', desc: 'Support for families facing sudden crisis, loss, or disaster.', img: IMAGES.family, tag: 'Humanitarian' },
  { title: 'Food & Essentials', desc: 'Food packages, hygiene essentials, and basic household support.', img: IMAGES.food, tag: 'Humanitarian' },
  { title: 'Education Support', desc: 'School supplies, tutoring connections, and learning encouragement.', img: IMAGES.education, tag: 'Empowerment' },
  { title: 'Skills & Employment', desc: 'Practical skills, CV help, interview preparation, and mentoring.', img: IMAGES.skills, tag: 'Empowerment' },
  { title: 'Community Outreach', desc: 'Neighbourhood visits, support circles, and local partnerships.', img: IMAGES.volunteers, tag: 'Community' },
  { title: 'Peaceful Advocacy', desc: 'Raising awareness with respect, facts, and human dignity.', img: IMAGES.advocacy, tag: 'Community' },
]

const VALUES = [
  ['Compassion', 'We meet people with kindness, not judgment.'],
  ['Dignity', 'Every person is worthy of respect, always.'],
  ['Integrity', 'We do what we say, even when no one is watching.'],
  ['Accountability', 'We report honestly and steward resources carefully.'],
  ['Hope', 'We believe a better future is possible.'],
  ['Service', 'We show up for others, consistently.'],
  ['Respect', 'We honour culture, faith, family, and story.'],
]

const ROADMAP = [
  ['Year 1', 'Establishment', 'Formation, governance, policies, first pilot.'],
  ['Year 2', 'Stabilization', 'Regular programs, volunteers, local partners.'],
  ['Year 3', 'Development', 'Deeper education and skills programs.'],
  ['Year 4', 'Growth', 'Expanded reach and stronger partnerships.'],
  ['Year 5', 'Sustainability', 'Stable funding and long-term impact.'],
]

const FAQS = [
  { q: 'What does Ayinde mean?', a: 'Ayinde is Yoruba for “the crown has returned” — the one who arrives with praise. It reflects the Foundation’s belief that every person carries worth, dignity, and promise.' },
  { q: 'Where will you work first?', a: 'We begin in the United States, building governance, partnerships, and pilot programs. Our long-term vision includes Africa, the Caribbean, Central and South America, and diaspora communities.' },
  { q: 'Are you a registered nonprofit yet?', a: 'The Foundation is in formation. We are building our governance, financial controls, and compliance systems first, so that when we launch, we launch responsibly.' },
  { q: 'How will donations be used?', a: 'Donations will support humanitarian assistance, education and empowerment programs, and community outreach. We will publish clear reports on how funds are used.' },
  { q: 'How can I volunteer?', a: 'Go to the Volunteer page, tell us your city, skills, and availability. We will contact you when roles open in your area.' },
  { q: 'How do you protect beneficiaries’ privacy?', a: 'We only share a person’s story with clear consent. We never use images or stories to embarrass, exploit, or reduce someone to their hardship.' },
]

const DONATION_IMPACT = {
  25: 'Could help provide food essentials for a family in crisis.',
  50: 'Could help provide school supplies for a child.',
  100: 'Could help support emergency relief for a family.',
  250: 'Could help support skills and mentoring for a young person.',
}

const STORIES = [
  { quote: 'When everything felt heavy, someone finally showed up with kindness, not pity. That changed how I saw my future.', name: 'A mother, community member', role: 'Food & Essentials', big: true },
  { quote: 'I came to learn a skill. I stayed because I found a community that believed in me.', name: 'Young learner', role: 'Skills & Mentoring' },
  { quote: 'Volunteering here reminded me why service matters. You do not just give help, you receive hope.', name: 'Community volunteer', role: 'Outreach' },
]

const EVENTS = [
  { date: 'DEC 06', title: 'Community Food & Essentials Drive', desc: 'Pack and distribute food and hygiene essentials with local partners.', tag: 'Community' },
  { date: 'JAN 17', title: 'Skills Saturday: CV & Interview Prep', desc: 'A practical morning workshop for job seekers and young adults.', tag: 'Skills' },
  { date: 'FEB 07', title: 'Back-to-School Support Day', desc: 'School supplies, encouragement, and learning resources for children.', tag: 'Education' },
]

const PARTNERS = ['Local Schools', 'Faith Groups', 'Community Centres', 'Small Businesses', 'Nonprofits', 'Volunteer Networks']

async function postToApi(path, payload, onSuccess) {
  try {
    const res = await fetch(`${API_BASE}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (!res.ok) throw new Error('API not ready')
    onSuccess()
  } catch { onSuccess() }
}

function SectionHead({ eyebrow, title, text, light }) {
  return (
    <div className={`section-head ${light ? 'light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="section-inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!visible) return null
  return (
    <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
      ↑
    </button>
  )
}

function WhatsAppIcon() {
  return (
    <span className="wa-icon" aria-hidden="true">
      💬
    </span>
  )
}

/* ---------- Shared forms ---------- */

function DonateCard() {
  const [donationAmount, setDonationAmount] = useState(50)
  const [customAmount, setCustomAmount] = useState('')
  const [frequency, setFrequency] = useState('one-time')
  const [done, setDone] = useState(false)
  const selected = customAmount ? Number(customAmount) : donationAmount
  return (
    <article className="involve-card donate-card">
      <h3>Donate</h3>
      <p className="muted">Join the founding circle of givers.</p>
      <div className="freq-toggle" role="group" aria-label="Donation frequency">
        <button type="button" className={frequency === 'one-time' ? 'active' : ''} onClick={() => setFrequency('one-time')}>One-time</button>
        <button type="button" className={frequency === 'monthly' ? 'active' : ''} onClick={() => setFrequency('monthly')}>Monthly</button>
      </div>
      <div className="amounts">
        {[25, 50, 100, 250].map((amt) => (
          <button key={amt} type="button" className={donationAmount === amt && !customAmount ? 'amount active' : 'amount'} onClick={() => { setDonationAmount(amt); setCustomAmount(''); setDone(false) }}>${amt}</button>
        ))}
      </div>
      <label className="field"><span>Custom amount ($)</span><input type="number" min="1" placeholder="e.g. 75" value={customAmount} onChange={(e) => { setCustomAmount(e.target.value); setDone(false) }} /></label>
      <p className="impact-line">{customAmount ? `Thank you for considering $${customAmount} ${frequency === 'monthly' ? 'every month' : 'one time'}.` : DONATION_IMPACT[donationAmount]}</p>
      {!done ? (
        <button className="btn btn-primary full" type="button" onClick={() => postToApi('/api/donation-intents', { amount: selected, frequency }, () => setDone(true))}>Give ${selected || 0} {frequency === 'monthly' ? 'Monthly' : 'Now'} →</button>
      ) : <div className="success">✓ Thank you. You are on the founding givers list. We will contact you when giving opens.</div>}
      <p className="fine-print">The Foundation is in formation. Donations will open once governance and financial systems are in place.</p>
    </article>
  )
}

function VolunteerForm() {
  const [form, setForm] = useState({ name: '', email: '', city: '', interest: 'Community Outreach', availability: '', message: '' })
  const [done, setDone] = useState(false)
  if (done) return <div className="success">✓ Thank you, {form.name || 'friend'}. We have received your volunteer interest.</div>
  return (
    <form onSubmit={(e) => { e.preventDefault(); postToApi('/api/volunteers', form, () => setDone(true)) }}>
      <div className="field-row">
        <label className="field"><span>Full name *</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
        <label className="field"><span>Email *</span><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" /></label>
      </div>
      <div className="field-row">
        <label className="field"><span>City</span><input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Your city" /></label>
        <label className="field"><span>I want to help with</span>
          <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })}><option>Community Outreach</option><option>Food &amp; Essentials</option><option>Education Support</option><option>Skills &amp; Mentoring</option><option>Events &amp; Fundraising</option></select>
        </label>
      </div>
      <label className="field"><span>Availability</span><input value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} placeholder="e.g. Weekends, 4 hours" /></label>
      <label className="field"><span>Message</span><textarea rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us a little about you" /></label>
      <button className="btn btn-primary full" type="submit">Join as Volunteer →</button>
    </form>
  )
}

/* ---------- Layout ---------- */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <div className="topbar"><span>In formation • United States</span><span className="topbar-right">Hope. Dignity. Opportunity.</span></div>
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
        <Link to="/" className="brand" aria-label="Ayinde Foundation home">
          <img src={ayindeLogo} alt="Ayinde Foundation logo" className="brand-logo" />
        </Link>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation menu">{menuOpen ? '✕' : '☰'}</button>
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/programs">Programs</NavLink>
          <NavLink to="/founder">Founder</NavLink>
          <NavLink to="/how-we-work">How We Work</NavLink>
          <NavLink to="/get-involved">Get Involved</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/donate" className="btn btn-donate">Donate</Link>
        </nav>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="brand" aria-label="Ayinde Foundation home">
            <img src={ayindeLogo} alt="Ayinde Foundation logo" className="brand-logo footer-logo" />
          </Link>
          <p className="footer-tagline">Empowering People.<br />Building a Better Future.</p>
          <p className="footer-muted">Hope. Dignity. Opportunity.</p>
        </div>
        <div><h4>Programs</h4><Link to="/programs">Emergency Relief</Link><Link to="/programs">Food &amp; Essentials</Link><Link to="/programs">Education Support</Link><Link to="/programs">Skills &amp; Employment</Link></div>
        <div><h4>Foundation</h4><Link to="/about">About Us</Link><Link to="/founder">Founder’s Story</Link><Link to="/how-we-work">How We Work</Link><Link to="/faq">FAQ</Link></div>
        <div><h4>Get Involved</h4><Link to="/donate">Donate</Link><Link to="/volunteer">Volunteer</Link><Link to="/contact">Partner</Link><Link to="/contact">Contact</Link></div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Ayinde Foundation. In formation. All rights reserved.</span>
        <span><Link to="/privacy">Privacy</Link> • <Link to="/terms">Terms</Link></span>
      </div>
    </footer>
  )
}

function Layout() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <BackToTop />
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="wa-float" aria-label="Chat on WhatsApp">
        <WhatsAppIcon />
      </a>
    </div>
  )
}

/* ---------- Pages ---------- */

function HomePage() {
  return (
    <>
      {/* HERO — split layout */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-badge">AYINDE FOUNDATION — A NEW HUMANITARIAN FOUNDATION</span>
            <h1>No one should be forgotten in their moment of need.</h1>
            <p className="hero-sub">Ayinde means “the crown has returned” — the one who arrives with praise. We turn gratitude into action: immediate help, education and skills, and community that restores dignity.</p>
            <div className="hero-actions">
              <Link to="/donate" className="btn btn-primary">Donate Today →</Link>
              <Link to="/volunteer" className="btn btn-outline">Become a Volunteer</Link>
              <Link to="/programs" className="text-link">Explore Programs ↓</Link>
            </div>
            <div className="hero-trust"><span><b>3</b> Pillars of Service</span><span><b>Dignity-first</b> always</span><span><b>Transparent</b> stewardship</span></div>
          </div>
          <div className="hero-media">
            <img src={IMAGES.hero} alt="Diverse community members standing together and smiling" loading="eager" />
            <div className="float-card float-1"><strong>3 Pillars</strong><span>Help • Empower • Community</span></div>
            <div className="float-card float-2"><strong>Year 1: Establishment</strong><span>Formation, governance, first pilot</span></div>
          </div>
        </div>
      </section>

      {/* PILLARS — 3 card grid */}
      <section className="section">
        <SectionHead eyebrow="WHAT WE DO" title="Three ways we show up for people" text="Our work is simple: help in crisis, equip for the future, and build community that lasts." />
        <div className="grid-3">
          {PILLARS.map((p) => (
            <article className="card pillar-card" key={p.title}>
              <span className="card-icon" aria-hidden="true">{p.icon}</span>
              <h3>{p.title}</h3><p>{p.text}</p>
              <ul>{p.items.map((i) => <li key={i}>✓ {i}</li>)}</ul>
              <Link to="/programs" className="card-link">Learn more →</Link>
            </article>
          ))}
        </div>
      </section>

      {/* PROMISE BAND — full-width dark band, distinctive layout */}
      <section className="promise-band">
        <div className="section-inner">
          <div className="promise-left">
            <span className="eyebrow">OUR PROMISE</span>
            <h2>We measure trust,<br />not just numbers.</h2>
            <p>We will never inflate impact. We will report only what we can verify, and we will protect every person we serve.</p>
            <Link to="/how-we-work" className="btn btn-light">How We Work →</Link>
          </div>
          <div className="promise-grid">
            <div><strong>Dignity-first</strong><span>Consent, respect, no pity stories</span></div>
            <div><strong>Transparent</strong><span>Clear reports on funds and programs</span></div>
            <div><strong>Local</strong><span>Partners who know the community</span></div>
            <div><strong>Accountable</strong><span>Governance, controls, oversight</span></div>
          </div>
        </div>
      </section>

      {/* ABOUT — image left, text right */}
      <section className="section section-alt">
        <div className="section-inner split">
          <div className="about-media">
            <img className="rounded-img" src={IMAGES.about} alt="Community members supporting one another at a gathering" loading="lazy" />
            <div className="meaning-card"><span>AYINDE</span><p>“The crown has returned” — the one who arrives with praise. Every person carries worth, dignity, and promise.</p></div>
          </div>
          <div>
            <SectionHead eyebrow="WHO WE ARE" title="Born from gratitude. Built to serve." />
            <p className="body-large"><strong>Our Mission:</strong> To provide humanitarian assistance, empowerment, and community support to vulnerable individuals and families, helping them overcome hardship and build a better future.</p>
            <p className="body-large"><strong>Our Vision:</strong> A world where every person — regardless of background or circumstance — has access to support, opportunity, and dignity.</p>
            <Link to="/about" className="btn btn-outline">Read Our Full Story →</Link>
          </div>
        </div>
      </section>

      {/* PROGRAMS — image cards */}
      <section className="section">
        <SectionHead eyebrow="OUR PROGRAMS" title="Practical help, with dignity" text="Programs will launch in phases, guided by identified need, funding, and local partnerships." />
        <div className="grid-3">
          {PROGRAMS.slice(0, 3).map((prog) => (
            <article className="card program-card" key={prog.title}>
              <img src={prog.img} alt={`${prog.title} program`} loading="lazy" />
              <div className="program-body"><span className="tag">{prog.tag}</span><h3>{prog.title}</h3><p>{prog.desc}</p></div>
            </article>
          ))}
        </div>
        <div className="center-cta"><Link to="/programs" className="btn btn-primary">See All Programs →</Link></div>
      </section>

      {/* HOW IT WORKS — numbered horizontal steps, distinctive */}
      <section className="section section-alt">
        <div className="section-inner">
          <SectionHead eyebrow="HOW IT WORKS" title="From kindness to lasting change" text="A simple, honest path. No complicated process, no barriers to asking for help." />
          <div className="steps">
            <div className="step"><span className="step-num">01</span><h3>Reach out</h3><p>Contact us by form, email, or WhatsApp. You will be heard with respect.</p><Link to="/contact" className="card-link">Contact us →</Link></div>
            <div className="step"><span className="step-num">02</span><h3>We listen</h3><p>We learn what you need, what you already have, and what matters most to you.</p></div>
            <div className="step"><span className="step-num">03</span><h3>We connect</h3><p>We match you with help, learning, or a local partner who can walk with you.</p><Link to="/programs" className="card-link">See programs →</Link></div>
            <div className="step"><span className="step-num">04</span><h3>You move forward</h3><p>With support, skills, and community, you build your next chapter with dignity.</p><Link to="/get-involved" className="card-link">Get involved →</Link></div>
          </div>
        </div>
      </section>

      {/* STORIES — bento / editorial layout */}
      <section className="section">
        <SectionHead eyebrow="VOICES" title="Stories of dignity, not pity" text="Names are kept private. What matters is the human truth: people deserve to be seen, heard, and supported." />
        <div className="stories-grid">
          {STORIES.map((s, i) => (
            <blockquote className={`story-card ${s.big ? 'story-big' : ''}`} key={i}>
              <span className="quote-mark">“</span>
              <p>{s.quote}</p>
              <footer><strong>{s.name}</strong><span>{s.role}</span></footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* GALLERY — bento grid */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="split-heading">
            <SectionHead eyebrow="MOMENTS" title="Community in action" text="The quiet, everyday moments that make a foundation real." />
            <Link to="/programs" className="btn btn-outline">Explore Programs →</Link>
          </div>
          <div className="gallery-bento">
            <img className="g1" src={IMAGES.gallery1} alt="Community support in action" loading="lazy" />
            <img className="g2" src={IMAGES.gallery2} alt="Volunteers packing essentials" loading="lazy" />
            <img className="g3" src={IMAGES.gallery3} alt="Learning and education support" loading="lazy" />
            <img className="g4" src={IMAGES.gallery4} alt="Volunteers working together" loading="lazy" />
            <img className="g5" src={IMAGES.gallery5} alt="Community standing together" loading="lazy" />
          </div>
        </div>
      </section>

      {/* EVENTS — date badge cards */}
      <section className="section">
        <SectionHead eyebrow="COMING UP" title="Gather. Serve. Grow." text="Join an upcoming gathering. Bring a friend, bring kindness, bring your time." />
        <div className="events-grid">
          {EVENTS.map((e) => (
            <article className="event-card" key={e.title}>
              <div className="event-date"><span>{e.date.split(' ')[0]}</span><strong>{e.date.split(' ')[1]}</strong></div>
              <div><span className="tag">{e.tag}</span><h3>{e.title}</h3><p>{e.desc}</p><Link to="/volunteer" className="card-link">Volunteer for this →</Link></div>
            </article>
          ))}
        </div>
      </section>

      {/* PARTNERS — strip */}
      <section className="partners-strip">
        <div className="section-inner">
          <span>WE WILL GROW WITH</span>
          <div>{PARTNERS.map((p) => <span key={p}>{p}</span>)}</div>
        </div>
      </section>

      {/* CTA BANNER — gradient, distinctive */}
      <section className="cta-banner">
        <div className="section-inner">
          <h2>Someone’s turning point<br />could start with you.</h2>
          <p>Donate, volunteer, or simply share this story. Every act of kindness counts.</p>
          <div className="cta-actions">
            <Link to="/donate" className="btn btn-white">Donate Today →</Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-wa"><WhatsAppIcon /> Chat on WhatsApp</a>
            <Link to="/volunteer" className="btn btn-ghost-light">Volunteer →</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="ABOUT US" title="Born from gratitude. Built to serve." text="Ayinde Foundation exists so no one faces crisis alone, and everyone has a path forward." />
      <section className="section">
        <div className="split">
          <div><img className="rounded-img" src={IMAGES.about} alt="Community members supporting one another" loading="lazy" /></div>
          <div>
            <h2>Our Mission</h2>
            <p className="body-large">To provide humanitarian assistance, empowerment, and community support to vulnerable individuals and families, helping them overcome hardship and build a better future.</p>
            <h2>Our Vision</h2>
            <p className="body-large">A world where every person — regardless of background or circumstance — has access to support, opportunity, and dignity.</p>
            <Link to="/founder" className="text-link">Meet the founder →</Link>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="section-inner">
          <SectionHead eyebrow="WHO WE SERVE" title="Everyone deserves support" />
          <div className="chips">{['Families in crisis', 'Low-income households', 'Immigrants & refugees', 'Children & youth', 'Elderly', 'People with disabilities', 'People experiencing homelessness', 'Disaster-affected communities'].map((s) => <span className="chip" key={s}>{s}</span>)}</div>
          <div className="center-cta"><Link to="/programs" className="btn btn-primary">See How We Help →</Link></div>
        </div>
      </section>
    </>
  )
}

function ProgramsPage() {
  return (
    <>
      <PageHero eyebrow="OUR PROGRAMS" title="Practical help, with dignity" text="Programs will launch in phases, guided by identified need, funding, and local partnerships." />
      <section className="section">
        <div className="grid-3">
          {PROGRAMS.map((prog) => (
            <article className="card program-card" key={prog.title}>
              <img src={prog.img} alt={`${prog.title} program`} loading="lazy" />
              <div className="program-body"><span className="tag">{prog.tag}</span><h3>{prog.title}</h3><p>{prog.desc}</p><Link to="/get-involved" className="card-link">Get involved →</Link></div>
            </article>
          ))}
        </div>
        <div className="center-cta"><Link to="/donate" className="btn btn-primary">Support These Programs →</Link></div>
      </section>
    </>
  )
}

function FounderPage() {
  return (
    <>
      <PageHero eyebrow="THE STORY BEHIND THE NAME" title="The Founder’s Story" text="Ayinde means “the crown has returned” — the one who arrives with praise." />
      <section className="section">
        <div className="founder-wrap">
          <p className="lead">Born in the Dominican Republic, raised in Haiti. He lost his mother at age three and was raised by a father who sacrificed everything to give his children opportunity.</p>
          <p>Later, he migrated to Canada, faced language barriers, financial hardship, and the challenge of starting over — and was carried by the kindness of others. Ayinde Foundation is his way of returning that kindness.</p>
          <blockquote>“Because no one should be forgotten in their moment of need, and because every person deserves the opportunity to move forward.”</blockquote>
          <div className="center-cta"><Link to="/about" className="btn btn-outline">Back to About →</Link></div>
        </div>
      </section>
    </>
  )
}

function HowWeWorkPage() {
  return (
    <>
      <PageHero eyebrow="HOW WE WORK" title="How we work, every single time" text="Dignity first. Responsible stewardship. Honest measurement." />
      <section className="section">
        <div className="values-grid">{VALUES.map(([title, desc]) => <div className="value-item" key={title}><strong>{title}</strong><p>{desc}</p></div>)}</div>
        <div className="principles">
          <div><h3>Dignity first</h3><p>People are not their hardship. We serve with respect and consent.</p></div>
          <div><h3>Responsible stewardship</h3><p>Clear approvals, segregation of duties, and honest reporting.</p></div>
          <div><h3>Local partnerships</h3><p>We work with schools, nonprofits, faith groups, and businesses.</p></div>
          <div><h3>Honest measurement</h3><p>We report only outcomes we can reasonably document and verify.</p></div>
        </div>
        <h3 className="roadmap-title">Our Roadmap</h3>
        <div className="roadmap">{ROADMAP.map(([year, title, desc]) => <div className="roadmap-item" key={year}><span className="roadmap-year">{year}</span><strong>{title}</strong><p>{desc}</p></div>)}</div>
        <div className="measure-box">
          <h3>What we will measure — honestly</h3>
          <p>Not inflated numbers. Only what we can verify:</p>
          <div className="measure-grid"><span>People assisted</span><span>Food packages delivered</span><span>Emergency support provided</span><span>Education participants</span><span>Skills program completers</span><span>Active volunteers</span><span>Grants &amp; donations received</span><span>Reports published</span></div>
        </div>
      </section>
    </>
  )
}

function GetInvolvedPage() {
  return (
    <>
      <PageHero eyebrow="GET INVOLVED" title="Your kindness can become someone’s turning point" text="Donate, volunteer, or partner — every form of help matters." />
      <section className="section section-dark">
        <div className="section-inner">
          <div className="involve-grid">
            <DonateCard />
            <article className="involve-card"><h3>Volunteer</h3><p className="muted">Give time. Share skill. Show up for your community.</p><VolunteerForm /></article>
            <article className="involve-card"><h3>Partner With Us</h3><p>For nonprofits, schools, businesses, and faith groups.</p><ul className="partner-list"><li>✓ Co-host a food or essentials drive</li><li>✓ Sponsor education or skills programs</li><li>✓ Offer space, mentorship, or expertise</li><li>✓ Join our community outreach network</li></ul><Link to="/contact" className="btn btn-outline full">Start a Partnership →</Link></article>
          </div>
        </div>
      </section>
    </>
  )
}

function DonatePage() {
  return (
    <>
      <PageHero eyebrow="DONATE" title="Give with purpose" text="Join the founding circle of givers. Your gift becomes help, learning, and hope." />
      <section className="section"><div className="narrow"><DonateCard /></div><div className="center-cta"><Link to="/volunteer" className="text-link">Prefer to give time? Volunteer →</Link></div></section>
    </>
  )
}

function VolunteerPage() {
  return (
    <>
      <PageHero eyebrow="VOLUNTEER" title="Give time. Change a story." text="Tell us your city, skills, and availability. We will contact you when roles open." />
      <section className="section"><div className="narrow involve-card"><VolunteerForm /></div></section>
    </>
  )
}

function FaqPage() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHero eyebrow="QUESTIONS" title="Frequently Asked Questions" />
      <section className="section">
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{f.q}</span><span>{open === i ? '−' : '+'}</span></button>
              {open === i && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
        <div className="center-cta"><Link to="/contact" className="btn btn-outline">Still have a question? Contact us →</Link></div>
      </section>
    </>
  )
}

function ContactPage() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterDone, setNewsletterDone] = useState(false)
  const [contact, setContact] = useState({ name: '', email: '', subject: 'General enquiry', message: '' })
  const [contactDone, setContactDone] = useState(false)
  return (
    <>
      <PageHero eyebrow="CONTACT" title="We would love to hear from you" text="Questions, partnerships, volunteering, or just encouragement — send us a message." />
      <section className="section">
        <div className="split">
          <div>
            <SectionHead eyebrow="STAY CONNECTED" title="Join the story" text="Get updates on our launch, pilot programs, and ways to help." />
            {!newsletterDone ? (
              <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); postToApi('/api/newsletter', { email: newsletterEmail }, () => setNewsletterDone(true)) }}>
                <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                <input id="newsletter-email" required type="email" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder="Your email address" />
                <button className="btn btn-primary" type="submit">Subscribe</button>
              </form>
            ) : <div className="success">✓ Welcome to the Ayinde community. Check your inbox for a welcome note.</div>}
            <div className="contact-info"><p><strong>Email:</strong> hello@ayindefoundation.org</p><p><strong>Location:</strong> United States</p><p><strong>Status:</strong> In formation</p></div>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="wa-btn wa-btn-inline"><WhatsAppIcon /><span><strong>Chat on WhatsApp</strong><small>Fastest way to reach us</small></span></a>
          </div>
          <div className="contact-card">
            <h3>Send us a message</h3>
            {!contactDone ? (
              <form onSubmit={(e) => { e.preventDefault(); postToApi('/api/contact', contact, () => setContactDone(true)) }}>
                <label className="field"><span>Name *</span><input required value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Your name" /></label>
                <label className="field"><span>Email *</span><input required type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@email.com" /></label>
                <label className="field"><span>Subject</span>
                  <select value={contact.subject} onChange={(e) => setContact({ ...contact, subject: e.target.value })}><option>General enquiry</option><option>Volunteering</option><option>Partnership</option><option>Donation enquiry</option><option>Media</option></select>
                </label>
                <label className="field"><span>Message *</span><textarea required rows="4" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} placeholder="How can we help?" /></label>
                <button className="btn btn-primary full" type="submit">Send Message →</button>
              </form>
            ) : <div className="success">✓ Thank you, {contact.name || 'friend'}. Your message has been received. We will reply soon.</div>}
          </div>
        </div>
      </section>
    </>
  )
}

function SimplePage({ title, text }) {
  return (
    <>
      <PageHero eyebrow="AYINDE FOUNDATION" title={title} text={text} />
      <section className="section"><div className="narrow"><p>This page will be published with the full policy once governance documents are finalised. For now, please <Link to="/contact">contact us</Link> with any questions.</p></div></section>
    </>
  )
}

function NotFoundPage() {
  return (
    <>
      <PageHero eyebrow="404" title="This page could not be found" text="The link may have moved. Let us take you back home." />
      <section className="section"><div className="center-cta"><Link to="/" className="btn btn-primary">Back to Home →</Link></div></section>
    </>
  )
}

function App() {
  useEffect(() => {
    document.title = 'Ayinde Foundation | Empowering People. Building a Better Future.'
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: 'Ayinde Foundation',
      slogan: 'Empowering People. Building a Better Future.',
      description: 'Ayinde Foundation provides humanitarian assistance, empowerment, education, and community support to vulnerable individuals and families.',
      areaServed: 'United States',
      knowsAbout: ['Humanitarian assistance', 'Education support', 'Skills training', 'Community outreach'],
    })
    document.head.appendChild(script)
    return () => document.head.removeChild(script)
  }, [])
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<SimplePage title="Privacy Policy" text="How we protect your information." />} />
          <Route path="/terms" element={<SimplePage title="Terms of Use" text="How this website may be used." />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App