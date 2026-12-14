import { useState } from 'react'
import gmail from './gmail.png'
import linkedin from './linkedin.png'
import github from './github.png'
import facebook from './facebook.png'
import instagram from './instagram.png'
import upwork from './upwork.png'
import SectionBackground from './SectionBackground'

const socials = [
  { label: 'duanluiz24@gmail.com', href: 'mailto:duanluiz24@gmail.com', icon: gmail },
  { label: '+63 09065427963', href: 'tel:+639065427963', icon: '📞' },
  { label: 'linkedin.com/in/duan-navarro-a7708a2a1', href: 'https://www.linkedin.com/in/duan-navarro-a7708a2a1/', icon: linkedin },
  { label: 'github.com/duanluiz24', href: 'https://github.com/duanluiz24-svg', icon: github },
  { label: 'facebook.com/therealduan', href: 'https://www.facebook.com/therealduan/', icon: facebook },
  { label: 'instagram.com/duaannyyy', href: 'https://www.instagram.com/duaannyyy/', icon: instagram },
  { label: 'upwork.com/freelancer', href: 'https://www.upwork.com/freelancers/~016babe322430897f5?mp_source=share', icon: upwork },
  { label: 'Los Baños, Laguna, Philippines', href: '#contact', icon: '📍' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:duanluiz24@gmail.com?subject=${subject}&body=${body}`

    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact">
  <SectionBackground variant="particles" />
      <div className="container">
        <p className="section-label fade-up">Let's talk</p>
        <h2 className="section-title fade-up" style={{ animationDelay: '0.1s' }}>
          Get in <span className="gradient-text">touch</span>
        </h2>

        <div className="contact-grid">
          {/* Left */}
          <div>
            <p className="body-text" style={{ marginBottom: '2.5rem' }}>
              I'm actively looking for opportunities that align with my IT background and recent experience: Data Management and Research roles, Front-End / Back-End Development, IT Support / Helpdesk, and Back-Office roles focused on administrative tasks.
              <br /><br />
              Whether it's a job offer, project collaboration, or just a chat — feel free to reach out!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-link"
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {typeof s.icon === 'string' && s.icon.length <= 2 ? (
                    <span style={{ fontSize: '1.1rem', width: '28px', textAlign: 'center', flexShrink: 0 }}>{s.icon}</span>
                  ) : (
                    <img src={s.icon} alt="" style={{ width: '28px', height: 'auto', flexShrink: 0, objectFit: 'contain' }} />
                  )}
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="card flat" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              <div>
                <label className="field-label" htmlFor="name">NAME</label>
                <input id="name" name="name" type="text" required placeholder="Your name" value={form.name} onChange={handle} className="field" />
              </div>
              <div>
                <label className="field-label" htmlFor="email">EMAIL</label>
                <input id="email" name="email" type="email" required placeholder="you@email.com" value={form.email} onChange={handle} className="field" />
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="message">MESSAGE</label>
              <textarea id="message" name="message" required rows={5} placeholder="What's on your mind?" value={form.message} onChange={handle} className="field" style={{ resize: 'vertical' }} />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ alignSelf: 'flex-start', background: sent ? '#22c55e' : undefined }}
            >
              {sent ? '✓ Opening your email app…' : <>Send message <span className="arrow">→</span></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}