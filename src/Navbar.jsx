import { useState, useEffect } from 'react'
import linkedin from './linkedin.png'
import jobstreet from './jobstreet.png'
import indeed from './indeed.png'
import glassdoor from './glassdoor.png'
import gmail from './gmail.png'

const links = ['About', 'Skills', 'Projects', 'Contact']

const RESUME_URL = `${import.meta.env.BASE_URL}Navarro - Resume.pdf`

const modalLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/duan-navarro-a7708a2a1/', icon: linkedin, external: true },
  { label: 'JobStreet', href: 'https://ph.jobstreet.com/profiles/duan-navarro-v3VSRZp1kk', icon: jobstreet, external: true },
  { label: 'Indeed - DUAN NAVARRO', href: 'https://www.indeed.com', icon: indeed, external: true },
  { label: 'Glassdoor - DUAN NAVARRO', href: 'https://www.glassdoor.com', icon: glassdoor, external: true },
  { label: 'duanluiz24@gmail.com', href: 'mailto:duanluiz24@gmail.com', icon: gmail, external: false },
]

function ResumeIcon() {
  return (
    <svg className="resume-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="14" y2="17" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'contact']
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    sections.forEach(section => {
      const element = document.getElementById(section)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [showModal])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1.25rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: '1px solid transparent',
      }}>
        <a href="#" style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--accent)', textDecoration: 'none', fontWeight: 500, letterSpacing: '0.05em' }}>
          &lt;duan /&gt;
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-nav">
          {links.map(link => {
            const isActive = activeSection === link.toLowerCase()
            return (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                  textDecoration: 'none',
                  letterSpacing: '0.1em',
                  transition: 'color 0.2s',
                  fontWeight: isActive ? 500 : 400,
                  position: 'relative'
                }}
                onMouseEnter={e => e.currentTarget.style.color = isActive ? 'var(--accent)' : 'var(--text)'}
                onMouseLeave={e => e.currentTarget.style.color = isActive ? 'var(--accent)' : 'var(--text-muted)'}
              >
                {isActive && <span style={{ position: 'absolute', bottom: '-4px', left: 0, right: 0, height: '2px', background: 'var(--accent)', borderRadius: '1px' }} />}
                {link}
              </a>
            )
          })}

          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="resume-btn">
            <ResumeIcon />
            <span>Resume</span>
          </a>

          <button
            onClick={toggleTheme}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.2rem',
              padding: '0.5rem',
              border: '1px solid var(--border)',
              background: 'transparent',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <button
            onClick={() => setShowModal(true)}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '0.5rem 1.25rem', border: '1px solid var(--accent)', color: 'var(--accent)', background: 'transparent', borderRadius: '4px', transition: 'all 0.2s', letterSpacing: '0.08em', cursor: 'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = 'white' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent)' }}
          >
            Hire me
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '5px'
          }}
        >
          <span style={{ width: '25px', height: '2px', background: 'var(--text)', transition: 'all 0.3s ease', transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none' }} />
          <span style={{ width: '25px', height: '2px', background: 'var(--text)', transition: 'all 0.3s ease', opacity: mobileMenuOpen ? 0 : 1 }} />
          <span style={{ width: '25px', height: '2px', background: 'var(--text)', transition: 'all 0.3s ease', transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none' }} />
        </button>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: '70px',
              left: 0,
              right: 0,
              background: 'var(--bg)',
              borderBottom: '1px solid var(--border)',
              padding: '1rem 2rem',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              animation: 'slideDown 0.3s ease'
            }}
          >
            {links.map(link => {
              const isActive = activeSection === link.toLowerCase()
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                    textDecoration: 'none',
                    letterSpacing: '0.1em',
                    padding: '0.5rem 0',
                    transition: 'color 0.2s',
                    fontWeight: isActive ? 500 : 400
                  }}
                >
                  {link}
                </a>
              )
            })}

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn"
              onClick={() => setMobileMenuOpen(false)}
              style={{ alignSelf: 'flex-start', padding: '0.6rem 1.5rem', fontSize: '0.8rem' }}
            >
              <ResumeIcon />
              <span>Resume</span>
            </a>

            <button
              onClick={toggleTheme}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                padding: '0.5rem 0',
                border: '1px solid var(--border)',
                background: 'transparent',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'left'
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>

            <button
              onClick={() => {
                setShowModal(true)
                setMobileMenuOpen(false)
              }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                padding: '0.6rem 1.5rem',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
                background: 'transparent',
                borderRadius: '4px',
                transition: 'all 0.2s',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                alignSelf: 'flex-start'
              }}
            >
              Hire me
            </button>
          </div>
        )}

        <style>{`
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes resumeShine {
            0%   { transform: translateX(-150%) skewX(-20deg); }
            55%, 100% { transform: translateX(250%) skewX(-20deg); }
          }
          @keyframes resumePulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(124, 106, 247, 0.45); }
            50%      { box-shadow: 0 0 0 8px rgba(124, 106, 247, 0); }
          }

          .resume-btn {
            position: relative;
            overflow: hidden;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1.1rem;
            font-family: var(--font-mono);
            font-size: 0.75rem;
            letter-spacing: 0.08em;
            color: white;
            text-decoration: none;
            background: linear-gradient(135deg, var(--accent), var(--accent-2));
            border-radius: 4px;
            animation: resumePulse 2.5s ease-in-out infinite;
            transition: transform 0.2s ease, filter 0.2s ease;
          }
          .resume-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0;
            width: 40%; height: 100%;
            background: rgba(255, 255, 255, 0.35);
            animation: resumeShine 3.5s ease-in-out infinite;
            pointer-events: none;
          }
          .resume-btn:hover {
            transform: translateY(-2px);
            filter: brightness(1.1);
            animation-play-state: paused;
          }
          .resume-btn .resume-icon {
            width: 14px;
            height: 14px;
            transition: transform 0.25s ease;
          }
          .resume-btn:hover .resume-icon {
            transform: translateY(-2px) rotate(-8deg) scale(1.15);
          }

          @media (prefers-reduced-motion: reduce) {
            .resume-btn, .resume-btn::before { animation: none; }
          }
          @media (max-width: 640px) {
            .desktop-nav { display: none !important; }
            .mobile-menu-btn { display: flex !important; }
          }
        `}</style>
      </nav>

      {/* Hire me modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '2rem',
              width: '400px',
              maxWidth: '90vw',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setShowModal(false)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: '1.5rem',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              ×
            </button>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text)' }}>
              Hire Me
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Connect with me through these platforms:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {modalLinks.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.85rem 1rem',
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--accent)'
                    e.currentTarget.style.color = 'var(--accent)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text-muted)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    style={{ width: '28px', height: item.label.includes('@') ? 'auto' : '28px', objectFit: 'contain', flexShrink: 0 }}
                  />
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}