import { useEffect, useState } from 'react'
import SectionBackground from './SectionBackground'
import { useScrollAnimation } from './hooks/useScrollAnimation'

function CountUp({ to, suffix = '', start }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!start) return
    let raf
    const t0 = performance.now()
    const duration = 1200
    const tick = now => {
      const p = Math.min((now - t0) / duration, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, to])

  return <>{n}{suffix}</>
}

const stats = [
  { to: 4, suffix: '', label: 'Years of\nStudy' },
  { to: 2, suffix: '', label: 'Work\nExperiences' },
  { to: 4, suffix: '+', label: 'Projects\nBuilt' },
]

export default function About() {
  const [sectionRef, visible] = useScrollAnimation()

  const rv = (i = 0, extra = '') => ({
    className: `reveal ${visible ? 'is-visible' : ''} ${extra}`.trim(),
    style: { '--i': i },
  })

  return (
<section id="about" ref={sectionRef}>  <SectionBackground variant="aurora" />
      <div className="container about-grid">
        {/* Text side */}
        <div>
          <p {...rv(0, 'section-label')}>About me</p>
          <h2 {...rv(1, 'section-title')}>
            Detail&#8209;oriented<br />
            <span className="gradient-text">IT Graduate</span>
          </h2>
          <p {...rv(2, 'body-text')}>
            I’m Duan Luiz N. Navarro, a Bachelor of Science in Information Technology graduate from Trace College and former Vice President of the CCS Department. I combine an IT background with hands-on experience in data management, online research, data processing, administrative support, and Excel-based reporting.
          </p>
          <p {...rv(3, 'body-text')}>
            Most recently, I worked as a Valuation Data Specialist at Freedom Property Investors (May – November 2026). I researched property information using CoreLogic/RP Data and realestate.com.au, analyzed comparable sales to support valuation and investment assessments, and reviewed listings, floor plans, and site plans to verify details such as land size, building areas, and amenities. I kept all of it organized in Microsoft Excel and Google Sheets, with a focus on accuracy, consistency, and completeness.
          </p>
          <p {...rv(4, 'body-text')}>
            Before that, I completed my internship at DENR-Ecosystems Research and Development Bureau (August – December 2025), where I developed 8 digital forms and managed a relational database using MySQL Workbench to improve data collection. Alongside this, I work with PHP, Java, JavaScript, HTML, Python, and SQL, and I’m experienced in Google Workspace and Microsoft Office 365 administration. I’m detail-oriented, adaptable, and comfortable working independently, ready to contribute to both IT-related roles and general back-office operations.
          </p>
        </div>

        {/* Right side */}
        <div>
          <div {...rv(2)}>
            <div className="card spotlight flat" style={{ padding: '2.5rem', marginBottom: '1.5rem' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-warm))' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: 800, color: 'white', flexShrink: 0 }}>
                  D
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>Duan Luiz N. Navarro</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent)', marginTop: '2px' }}>BS Information Technology · 2022–2026</div>
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 2 }}>
                <div>📍 Los Baños, Laguna, Philippines</div>
                <div>🎓 Trace College — BSIT Graduate</div>
                <div>🏅 VP, CCS Department (2024–2025)</div>
                <div>🏠 Valuation Data Specialist @ Freedom Property Investors (2026)</div>
                <div>🏢 Intern @ DENR-ERDB (2025)</div>
                <div>📧 duanluiz24@gmail.com</div>
                <div>
                  🔗{' '}
                  <a href="https://www.linkedin.com/in/duan-navarro-a7708a2a1/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
                    linkedin.com/in/duan-navarro
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {stats.map(({ to, suffix, label }, i) => (
              <div key={label} {...rv(3 + i)}>
                <div className="card" style={{ padding: '1.25rem 1rem', textAlign: 'center', borderRadius: '12px' }}>
                  <div className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1, marginBottom: '0.4rem' }}>
                    <CountUp to={to} suffix={suffix} start={visible} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', whiteSpace: 'pre-line', lineHeight: 1.4, letterSpacing: '0.05em' }}>
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}