import { useScrollAnimation } from './hooks/useScrollAnimation'
import SectionBackground from './SectionBackground'

const skillGroups = [
  {
    category: 'Data & Research',
    icon: '◉',
    skills: [
      { name: 'Data Cleaning & Validation', level: 90 },
      { name: 'Excel / Google Sheets', level: 90 },
      { name: 'Property Research & Analysis', level: 85 },
      { name: 'SQL / MySQL', level: 80 },
    ],
  },
  {
    category: 'Programming & Dev',
    icon: '◈',
    skills: [
      { name: 'HTML / CSS / JavaScript', level: 85 },
      { name: 'PHP', level: 70 },
      { name: 'Python', level: 65 },
      { name: 'Java', level: 60 },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '◎',
    skills: [
      { name: 'Microsoft Office 365', level: 90 },
      { name: 'Google Workspace', level: 90 },
      { name: 'Git / VS Code', level: 75 },
      { name: 'VMware', level: 60 },
    ],
  },
]

const tagGroups = [
  {
    label: 'SOFT SKILLS',
    tags: ['Attention to Detail', 'Quality-Focused', 'Clear Communication', 'Problem Escalation', 'Data Integrity', 'Teamwork', 'Adaptability', 'Fast-Learner', 'Works Independently'],
  },
  {
    label: 'OTHER TOOLS',
    tags: ['CoreLogic / RP Data', 'realestate.com.au', 'property.com.au', 'MySQL Workbench', 'HubSpot', 'Slack', 'Zoho', 'OnShape', 'Canva', 'Visual Studio', 'Cisco Packet Tracer'],
  },
  {
    label: 'AI-ASSISTED PRODUCTIVITY',
    tags: ['Claude', 'Gemini', 'ChatGPT', 'Cursor', 'Perplexity'],
  },
]

function SkillBar({ name, level, visible }) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text)' }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{level}%</span>
      </div>
      <div className="bar">
        <div className="bar-fill" style={{ width: visible ? `${level}%` : '0%' }} />
      </div>
    </div>
  )
}

export default function Skills() {
  const [sectionRef, visible] = useScrollAnimation()

  const rv = (i = 0, extra = '') => ({
    className: `reveal ${visible ? 'is-visible' : ''} ${extra}`.trim(),
    style: { '--i': i },
  })

  return (
    <section id="skills" ref={sectionRef}>
  <SectionBackground variant="grid" />
      <div className="container">
        <p {...rv(0, 'section-label')}>What I work with</p>
        <h2 {...rv(1, 'section-title')}>
          My <span className="gradient-text">Skills</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {skillGroups.map((group, index) => (
            <div key={group.category} {...rv(2 + index)}>
              <div className="card spotlight" style={{ padding: '2rem', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
                  <span style={{ fontSize: '1.5rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{group.icon}</span>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '0.02em' }}>{group.category}</h3>
                </div>
                {group.skills.map(skill => (
                  <SkillBar key={skill.name} {...skill} visible={visible} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {tagGroups.map((group, index) => (
            <div key={group.label} {...rv(5 + index)}>
              <div className="card flat" style={{ padding: '1.75rem', height: '100%' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: '1rem' }}>
                  {group.label}
                </p>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {group.tags.map(tag => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}