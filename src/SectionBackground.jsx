const particles = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 41 + 7) % 100,
  size: 3 + ((i * 5) % 5),
  duration: 14 + ((i * 7) % 16),
  delay: -((i * 4) % 20),
  drift: ((i * 17) % 60) - 30,
  warm: i % 5 === 0,
}))

const shapes = [
  { type: 'ring', top: 8, left: 6, size: 90, duration: 18, delay: 0 },
  { type: 'square', top: 18, left: 82, size: 60, duration: 22, delay: -4 },
  { type: 'plus', top: 42, left: 12, size: 34, duration: 16, delay: -8 },
  { type: 'ring', top: 55, left: 90, size: 120, duration: 26, delay: -2 },
  { type: 'square', top: 72, left: 20, size: 48, duration: 20, delay: -10 },
  { type: 'dot', top: 30, left: 48, size: 14, duration: 14, delay: -6 },
  { type: 'plus', top: 85, left: 70, size: 40, duration: 19, delay: -12 },
  { type: 'ring', top: 92, left: 40, size: 70, duration: 24, delay: -7 },
  { type: 'dot', top: 12, left: 62, size: 10, duration: 12, delay: -3 },
  { type: 'square', top: 62, left: 55, size: 30, duration: 17, delay: -9 },
]

const wavePath = 'M0 40 Q 360 0 720 40 T 1440 40 T 2160 40 T 2880 40 V120 H0 Z'

export default function SectionBackground({ variant = 'aurora' }) {
  return (
    <div className={`fx fx-${variant}`} aria-hidden="true">
      {variant === 'aurora' && (
        <>
          <div className="fx-blob b1" />
          <div className="fx-blob b2" />
          <div className="fx-blob b3" />
          <div className="fx-mask"><div className="fx-pan fx-dots" /></div>
        </>
      )}

      {variant === 'grid' && (
        <>
          <div className="fx-blob b2" />
          <div className="fx-mask"><div className="fx-pan fx-lines" /></div>
          <div className="fx-scan" />
        </>
      )}

      {variant === 'shapes' && (
        <>
          <div className="fx-blob b1" />
          <div className="fx-blob b2" />
          {shapes.map((s, i) => (
            <span
              key={i}
              className={`fx-shape ${s.type}`}
              style={{
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: s.size,
                height: s.size,
                animationDuration: `${s.duration}s`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </>
      )}

      {variant === 'particles' && (
        <>
          <div className="fx-blob b1" />
          <div className="fx-blob b2" />
          {particles.map((p, i) => (
            <span
              key={i}
              className={`fx-particle ${p.warm ? 'warm' : ''}`}
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                '--drift': `${p.drift}px`,
              }}
            />
          ))}
        </>
      )}

      {variant === 'waves' && (
        <>
          {['w1', 'w2', 'w3'].map(w => (
            <div key={w} className={`fx-wave ${w}`}>
              <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
                <path d={wavePath} fill="currentColor" />
              </svg>
            </div>
          ))}
        </>
      )}
    </div>
  )
}