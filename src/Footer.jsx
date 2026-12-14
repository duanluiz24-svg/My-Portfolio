import SectionBackground from './SectionBackground'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="has-fx" style={{ padding: '4rem 0 3rem' }}>
      <SectionBackground variant="waves" />
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', letterSpacing: '0.05em' }}>
          &lt;duan /&gt;
        </span>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
          &copy; {year} Duan Luiz N. Navarro · Built with React + Tailwind
        </p>
        <a href="#hero" className="social-link" style={{ letterSpacing: '0.1em', fontSize: '0.75rem' }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}