import { useEffect, useRef, useState } from 'react'
import ProfilePicture from './ProfilePicture1.png'
import mysqlIcon from './mysql.png'
import VSIcon from './VSIcon.png'
import ClaudeIcon from './ClaudeIcon.webp'
import excelIcon from './excel.png'
import MSIcon from './MSIcon.png'
import workspaceIcon from './googleworkspace.png'

const fullText =
  'IT Graduate with experience in data management, online research, and administrative support, backed by a background in database management, front-end and back-end development, and technical support. Detail-oriented, data-driven, and committed to accuracy and clean digital solutions.'

 const avatarIcons = [
  { label: 'MySQL', src: mysqlIcon, color: '#38bdf8' },
  { label: 'Visual Studio', src: VSIcon, color: '#7c6af7' },
  { label: 'Claude', src: ClaudeIcon, color: '#facc15' },
  { label: 'Excel', src: excelIcon, color: '#4ade80' },
  { label: 'Microsoft 365', src: MSIcon, color: '#60a5fa' },
  { label: 'Google Workspace', src: workspaceIcon, color: '#f472b6' },
]
const focusAreas = ['Data Management', 'Online Research', 'Front-End & Back-End', 'IT Support']

export default function Hero() {
  const canvasRef = useRef(null)
  const [typedText, setTypedText] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const spacing = 40
      const cols = Math.ceil(canvas.width / spacing)
      const rows = Math.ceil(canvas.height / spacing)
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const wave = Math.sin(t * 0.01 + c * 0.3 + r * 0.3) * 0.5 + 0.5
          ctx.beginPath()
          ctx.arc(c * spacing, r * spacing, 1 + wave * 1.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(124,106,247,${0.06 + wave * 0.12})`
          ctx.fill()
        }
      }
      t++
      if (!reduceMotion) animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    let index = 0
    const typeInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(typeInterval)
      }
    }, 28)
    return () => clearInterval(typeInterval)
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="hero-fx" aria-hidden="true">
  <canvas
    ref={canvasRef}
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
  />
  <div className="orb orb-1" />
  <div className="orb orb-2" />
  <div className="orb orb-3" />
</div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          className="fade-in"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 1rem', border: '1px solid var(--border)',
            borderRadius: '100px', marginBottom: '2.5rem',
            background: 'var(--nav-bg)', backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px rgba(74,222,128,0.7)', animation: 'blink 2s ease infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
            Open to opportunities · Los Baños, Laguna, Philippines
          </span>
        </div>

        <div className="hero-grid">
          <div className="avatar-wrap fade-up" style={{ animationDelay: '0.15s' }}>
  <div className="avatar-stage">
    <div className="avatar-aurora" aria-hidden="true" />

    <div className="avatar-orbit o1" aria-hidden="true">
      <span className="orbit-dot" />
    </div>
    <div className="avatar-orbit o2" aria-hidden="true">
      <span className="orbit-dot warm" />
    </div>

    <div className="avatar-frame">
      <img src={ProfilePicture} alt="Duan Luiz N. Navarro" />
    </div>

   {avatarIcons.map((item, i) => (
  <span
    key={item.label}
    className={`avatar-icon i${i + 1}${item.plate ? ' plate' : ''}`}
    style={{ '--c': item.color }}
    title={item.label}
  >
    <img src={item.src} alt={item.label} draggable="false" />
  </span>
))}

    <span className="avatar-spark s1" aria-hidden="true">✦</span>
    <span className="avatar-spark s2" aria-hidden="true">✦</span>
    <span className="avatar-spark s3" aria-hidden="true">✦</span>
  </div>
</div>

          <div className="hero-text">
            <h1 className="fade-up" style={{ animationDelay: '0.2s', fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6.5rem)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', marginBottom: '0.5rem' }}>
              Hi, I'm
            </h1>
            <h1 className="fade-up" style={{ animationDelay: '0.3s', fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6.5rem)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', marginBottom: '2rem' }}>
              <span className="gradient-text">Duan.</span>
            </h1>

            <p
              className="fade-up"
              aria-label={fullText}
              style={{ animationDelay: '0.4s', position: 'relative', fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--text-muted)', maxWidth: '580px', lineHeight: 1.8, marginBottom: '2.5rem' }}
            >
              <span aria-hidden="true" style={{ visibility: 'hidden' }}>{fullText}</span>
              <span aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
                {typedText}
                <span style={{ color: 'var(--accent)', animation: 'blink 1s step-end infinite' }}>|</span>
              </span>
            </p>

            <div className="fade-up" style={{ animationDelay: '0.5s', display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <a href="#projects" className="btn btn-primary">
                View my work <span className="arrow">→</span>
              </a>
              <a href="#contact" className="btn btn-ghost">Get in touch</a>
            </div>

            <div className="fade-up" style={{ animationDelay: '0.6s', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {focusAreas.map(area => (
                <span key={area} className="chip">{area}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint fade-in" style={{ animationDelay: '1s' }} aria-label="Scroll to About section">
        <span>SCROLL</span>
        <span className="line" />
      </a>
    </section>
  )
}