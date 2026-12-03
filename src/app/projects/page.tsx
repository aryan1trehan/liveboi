'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const DISPLAY = "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif"
const BODY = "var(--font-geist-sans), sans-serif"

function FadeIn({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect() } }, { threshold: 0.06 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(32px)', transition: `opacity .85s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .85s cubic-bezier(.16,1,.3,1) ${delay}ms`, ...style }}>
      {children}
    </div>
  )
}

const projects = [
  {
    id: 'boat',
    title: 'boAt',
    category: 'Consumer Tech · SEO',
    year: '2024',
    tags: ['SEO', 'Content'],
    goal: 'Compete with global audio giants on organic search and win high-intent, non-brand category terms at scale — without increasing ad spend.',
    result: '+200% non-brand organic traffic in 90 days. 3,500 blogs published, 200 backlinks acquired, 250+ keywords in the top 5.',
    image1: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/files/About_us_banner.png',
    image2: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/files/I_Am_A_boathead.jpg',
    featured: true,
  },
  {
    id: 'rangat',
    title: 'Rangat',
    category: 'Luxury Ethnic Wear · SEO',
    year: '2024',
    tags: ['SEO', 'Meta Ads'],
    goal: 'Make Rangat Jaipur the most searched ethnic wear brand in its city and grow organic sessions while maintaining 7x peak ROAS on paid.',
    result: '+23% organic sessions, 19 AI search citations per month, 80 keywords ranked, +6% MoM traffic growth. 7x peak ROAS on Meta.',
    image1: 'https://rangatjaipur.com/cdn/shop/files/1M2A2357_result.jpg?v=1779593603&width=900',
    image2: 'https://rangatjaipur.com/cdn/shop/files/4_14132178-e03b-4404-9a9d-128de52b160e_1080x1080.png?v=1748161148',
    featured: true,
  },
  {
    id: 'astrotalk',
    title: 'Astrotalk',
    category: 'Astrology Platform · SEO',
    year: '2024',
    tags: ['SEO'],
    goal: 'Turn organic search into Astrotalk\'s primary acquisition channel and grow domain authority enough to compete on highly contested astrology keywords.',
    result: '1,200+ keywords ranked, Domain Authority grew to 40, +12% MoM organic growth. Organic is now the brand\'s biggest acquisition channel.',
    image1: 'https://d1gcna0o0ldu5v.cloudfront.net/fit-in/1662x926/assets/images/tech-team-about-us.webp',
    image2: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=900&q=85&fit=crop',
    featured: false,
  },
  {
    id: 'vsure',
    title: 'V-Sure',
    category: 'Insurance · Social Media',
    year: '2025',
    tags: ['Social Media'],
    goal: 'Build V-Sure\'s social presence from scratch and get the brand in front of founders, CXOs, and investors on platforms where they actually spend time.',
    result: '3.35L+ total views on Instagram, 33.6K views across 2 viral reels, +15% MoM new followers, grid and visual identity fully set up.',
    image1: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85&fit=crop',
    image2: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=85&fit=crop',
    featured: false,
  },
  {
    id: 'bunai',
    title: 'Bunai',
    category: 'Fashion · Branding',
    year: '2024',
    tags: ['Branding'],
    goal: 'Build a visual identity for Bunai that could carry the brand from a local label to a nationally recognised fashion name.',
    result: 'Complete brand system — identity, typography, art direction and positioning — that underpins every touchpoint of the brand today.',
    image1: 'https://www.bunai.com/cdn/shop/collections/new_arrival.jpg?v=1705985773',
    image2: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=85&fit=crop',
    featured: false,
  },
  {
    id: 'floristry',
    title: 'Floristry Boutique',
    category: 'Luxury Retail · Branding',
    year: '2024',
    tags: ['Branding'],
    goal: 'Position Floristry Boutique as the premium floral destination in its market with an identity that matched the quality of its arrangements.',
    result: 'A refined brand identity and digital presence that elevated perception and directly increased average order value.',
    image1: 'https://floralboutique.in/cdn/shop/files/Floral_Boutique_banner_new_image.webp?v=1773928759&width=900',
    image2: 'https://floralboutique.in/cdn/shop/files/roses_bg_img.webp?v=1773929282&width=900',
    featured: false,
  },
  {
    id: 'outro',
    title: 'Outro',
    category: 'D2C · Branding + Growth',
    year: '2025',
    tags: ['Branding', 'SEO'],
    goal: 'Give Outro a brand identity strong enough to stand out in a crowded D2C market and build the organic infrastructure to support long-term growth.',
    result: 'Brand system delivered and SEO foundation built, with consistent month-on-month organic growth tracking from month one.',
    image1: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=900&q=85&fit=crop',
    image2: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=900&q=85&fit=crop',
    featured: false,
  },
  {
    id: 'vako',
    title: 'Vako',
    category: 'D2C · Meta Ads',
    year: '2025',
    tags: ['Meta Ads'],
    goal: 'Run profitable Meta campaigns for Vako that could scale without eroding margins, using creative strategy and data-led optimisation.',
    result: 'Campaigns built and scaled with positive ROAS from month one. Catalogue ads and conversion retargeting performing consistently.',
    image1: 'https://www.vakovestments.in/cdn/shop/files/VAKO_-46_1x1.jpg?v=1784924816',
    image2: 'https://www.vakovestments.in/cdn/shop/files/VAKO_-24_1_1x1.webp?v=1747900879',
    featured: false,
  },
]

const filters = ['All', 'SEO', 'Meta Ads', 'Social Media', 'Branding']

export default function ProjectsPage() {
  const [active, setActive] = useState('All')
  const featured = projects.filter(p => p.featured)
  const filtered = active === 'All' ? projects : projects.filter(p => p.tags.includes(active))

  return (
    <>
      <style>{`
        @keyframes proj-fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes marquee-proj { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

        .proj-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          background: #111;
          border: 1px solid rgba(255,255,255,.06);
          border-radius: 16px;
          transition: border-color .3s;
        }
        .proj-card:hover { border-color: rgba(255,255,255,.18); }
        .proj-card-img {
          width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block;
          filter: brightness(.7) saturate(.8);
          transition: transform .8s cubic-bezier(.16,1,.3,1), filter .4s;
        }
        .proj-card:hover .proj-card-img { transform: scale(1.05); filter: brightness(.85) saturate(.9); }
        .proj-arrow {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,.2);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,.6);
          font-size: 18px;
          transition: all .3s;
          flex-shrink: 0;
        }
        .proj-card:hover .proj-arrow {
          background: #fff; color: #0d0d0d; border-color: #fff;
        }
        .proj-filter-btn {
          padding: .45rem 1.1rem;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,.12);
          background: transparent;
          color: rgba(255,255,255,.45);
          font-family: ${BODY};
          font-size: 11px;
          letter-spacing: .15em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all .25s;
        }
        .proj-filter-btn:hover, .proj-filter-btn.active {
          background: #fff; color: #0d0d0d; border-color: #fff;
        }
        .feat-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          filter: brightness(.6) saturate(.75);
          transition: transform 10s ease;
        }
        .feat-section:hover .feat-img { transform: scale(1.03); }
        .tag-pill {
          display: inline-block;
          padding: .3rem .8rem;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 100px;
          font-family: ${BODY};
          font-size: 10px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: rgba(255,255,255,.4);
        }
      `}</style>

      <Navbar />

      <main style={{ background: '#0d0d0d', overflowX: 'hidden' }}>

        {/* ── HERO ── */}
        <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(7rem, 14vw, 12vh) clamp(1.5rem, 5vw, 6rem) clamp(3rem, 8vw, 6rem)', position: 'relative', overflow: 'hidden' }}>
          {/* mesh gradient */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 20% 60%, rgba(255,255,255,.03) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 30%, rgba(255,255,255,.02) 0%, transparent 60%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 2, maxWidth: 1400, width: '100%', margin: '0 auto' }}>
            <p style={{ fontFamily: BODY, fontSize: 11, letterSpacing: '.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '1.5rem', opacity: 0, animation: 'proj-fadeUp .9s ease .3s forwards' }}>
              ✦ Selected work — 40+ brands
            </p>

            <h1 style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(4.5rem, 16vw, 16rem)', lineHeight: .88, letterSpacing: '-0.02em', color: '#fff', textTransform: 'uppercase', marginBottom: 'clamp(2rem, 5vw, 4rem)', opacity: 0, animation: 'proj-fadeUp 1.1s ease .5s forwards' }}>
              OUR<br /><span style={{ color: 'rgba(255,255,255,.18)' }}>WORK</span>
            </h1>

            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', opacity: 0, animation: 'proj-fadeUp .9s ease .75s forwards' }}>
              <p style={{ fontFamily: BODY, fontSize: 'clamp(.85rem, 2vw, 1rem)', lineHeight: 1.8, color: 'rgba(255,255,255,.45)', maxWidth: 480, fontWeight: 300 }}>
                Real results for real brands — SEO, Meta Ads, Social Media and Branding, built for D2C and B2B brands that refuse to blend in.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
                <span style={{ fontFamily: BODY, fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)' }}>Accepting new clients</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,.06)', borderBottom: '1px solid rgba(255,255,255,.06)', padding: '.85rem 0' }}>
          <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'marquee-proj 22s linear infinite', width: '200%' }}>
            {Array(14).fill(null).map((_, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', fontFamily: BODY, fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,.18)', paddingRight: '2rem' }}>
                <span style={{ opacity: .5 }}>✦</span> SELECTED WORK — ENHANCCEE
              </span>
            ))}
          </div>
        </div>

        {/* ── FEATURED PROJECTS ── */}
        {featured.map((p, idx) => (
          <section key={p.id} className="feat-section" style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', minHeight: '85vh' }}>

              {/* Image — alternates side */}
              {idx % 2 === 0 && (
                <div style={{ overflow: 'hidden', position: 'relative', minHeight: 'min(55vh, 500px)' }}>
                  <img src={p.image1} alt={p.title} className="feat-img" />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 55%, rgba(13,13,13,.6) 100%)' }} />
                </div>
              )}

              {/* Content */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(3rem, 7vw, 7rem) clamp(2rem, 6vw, 6rem)' }}>
                <FadeIn>
                  <div style={{ display: 'flex', gap: '.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    {p.tags.map(t => <span key={t} className="tag-pill">{t}</span>)}
                    <span className="tag-pill">{p.year}</span>
                  </div>
                </FadeIn>

                <FadeIn delay={80}>
                  <h2 style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: .9, letterSpacing: '-0.02em', color: '#fff', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                    {p.title}
                  </h2>
                </FadeIn>

                <FadeIn delay={150}>
                  <p style={{ fontFamily: BODY, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '.6rem' }}>Goal</p>
                  <p style={{ fontFamily: BODY, fontSize: 'clamp(.83rem, 1.8vw, .95rem)', lineHeight: 1.85, color: 'rgba(255,255,255,.5)', marginBottom: '2rem', fontWeight: 300 }}>
                    {p.goal}
                  </p>
                </FadeIn>

                <FadeIn delay={220}>
                  <p style={{ fontFamily: BODY, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '.6rem' }}>Results</p>
                  <p style={{ fontFamily: BODY, fontSize: 'clamp(.83rem, 1.8vw, .95rem)', lineHeight: 1.85, color: 'rgba(255,255,255,.5)', marginBottom: '2.5rem', fontWeight: 300 }}>
                    {p.result}
                  </p>
                </FadeIn>

                <FadeIn delay={280}>
                  <Link href="/contact"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '.7rem', fontFamily: BODY, fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.5)', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,.15)', paddingBottom: '.4rem', transition: 'all .3s' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.5)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.15)' }}
                  >
                    Start a similar project <span style={{ fontSize: '1rem' }}>→</span>
                  </Link>
                </FadeIn>
              </div>

              {idx % 2 !== 0 && (
                <div style={{ overflow: 'hidden', position: 'relative', minHeight: 'min(55vh, 500px)' }}>
                  <img src={p.image1} alt={p.title} className="feat-img" />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to left, transparent 55%, rgba(13,13,13,.6) 100%)' }} />
                </div>
              )}
            </div>
          </section>
        ))}

        {/* ── ALL PROJECTS GRID ── */}
        <section style={{ padding: 'clamp(4rem, 10vw, 8rem) clamp(1.5rem, 5vw, 6rem)' }}>

          {/* Section heading */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
            <FadeIn>
              <h2 style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: .9, letterSpacing: '-0.02em', color: '#fff', textTransform: 'uppercase', margin: 0 }}>
                ALL PROJECTS
              </h2>
            </FadeIn>

            {/* Filters */}
            <FadeIn delay={100}>
              <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                {filters.map(f => (
                  <button key={f} className={`proj-filter-btn${active === f ? ' active' : ''}`} onClick={() => setActive(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '1.25rem' }}>
            {filtered.map((p, i) => (
              <FadeIn key={p.id} delay={i * 60}>
                <div className="proj-card">
                  <div style={{ overflow: 'hidden' }}>
                    <img src={p.image1} alt={p.title} className="proj-card-img" />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                        {p.tags.map(t => <span key={t} className="tag-pill">{t}</span>)}
                      </div>
                      <span style={{ fontFamily: BODY, fontSize: 11, color: 'rgba(255,255,255,.25)', letterSpacing: '.1em' }}>{p.year}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem' }}>
                      <h3 style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: .95, letterSpacing: '-0.02em', color: '#fff', textTransform: 'uppercase', margin: 0 }}>
                        {p.title}
                      </h3>
                      <Link href="/contact" className="proj-arrow" aria-label={`View ${p.title}`}>→</Link>
                    </div>
                    <p style={{ fontFamily: BODY, fontSize: '.8rem', lineHeight: 1.7, color: 'rgba(255,255,255,.35)', marginTop: '.85rem', fontWeight: 300 }}>
                      {p.category}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ background: '#f0f0f0', padding: 'clamp(5rem, 12vw, 12rem) clamp(1.5rem, 5vw, 6rem)', textAlign: 'center' }}>
          <FadeIn>
            <p style={{ fontFamily: BODY, fontSize: 11, letterSpacing: '.3em', textTransform: 'uppercase', color: 'rgba(0,0,0,.35)', marginBottom: '1.5rem' }}>✦ Work with us</p>
          </FadeIn>
          <FadeIn delay={100}>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(3rem, 10vw, 10rem)', lineHeight: .9, letterSpacing: '-0.02em', color: '#0d0d0d', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              START A<br /><span style={{ color: 'rgba(0,0,0,.15)' }}>PROJECT</span>
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p style={{ fontFamily: BODY, fontSize: 'clamp(.85rem, 2vw, 1rem)', lineHeight: 1.8, color: 'rgba(0,0,0,.5)', maxWidth: 440, margin: '0 auto 2.5rem', fontWeight: 300 }}>
              A confidential conversation to begin with clarity. Let&apos;s build something that lasts.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <Link href="/contact"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '.75rem', background: '#0d0d0d', color: '#fff', fontFamily: BODY, fontSize: 12, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '1.1rem 2.5rem', borderRadius: '100px', transition: 'opacity .3s' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '.8'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Book a consultation <span>→</span>
            </Link>
          </FadeIn>
        </section>

      </main>

      <Footer />
    </>
  )
}
