import { useScrollAnimation } from './hooks/useScrollAnimation'
import SectionBackground from './SectionBackground'

const experiences = [
  {
    company: 'Freedom Property Investors',
    role: 'Valuation Data Specialist',
    period: 'May – November 2026',
    accent: '#38bdf8',
    points: [
      'Conducted property research and gathered real estate information using CoreLogic/RP Data and realestate.com.au',
      'Researched and analyzed comparable property sales to support property valuation and investment assessments',
      'Reviewed property listings, floor plans, and site plans to identify features, dimensions, layouts, and specifications',
      'Verified and processed property information, including land size, building areas, amenities, and property details',
      'Organized and maintained property data using Microsoft Excel and Google Sheets',
      'Ensured data accuracy, consistency, and completeness while meeting research and reporting requirements',
    ],
  },
  {
    company: 'DENR-Ecosystems Research and Development Bureau',
    role: 'Intern',
    period: 'August – December 2025',
    accent: '#7c6af7',
    points: [
      'Developed and implemented 8 digital forms for the ERDB Forms Management System to streamline data collection and processing',
      'Designed and managed a relational database to store and organize user-submitted form data using MySQL Workbench',
      'Created user-friendly form designs to improve usability and workflow efficiency',
      'Ensured data accuracy and consistency, reducing errors in submissions',
    ],
  },
]

const projects = [
  {
    title: 'Web-Based Unified Platform for Environmental and Civic Engagement',
    type: 'Thesis (2025)',
    description: 'Designed and developed a web-based platform to streamline environmental and civic reporting processes. Built the full front-end interface and integrated back-end data handling.',
    tags: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL', 'Microsoft PowerPoint', 'Visual Studio Code'],
    accent: '#7c6af7',
    icon: '🌿',
  },
  {
    title: 'ERDB Forms Management System',
    type: 'On-the-Job Training (2025)',
    description: 'Built and structured the front-end interface, including layout design, buttons, and navigation components. Developed 8 digital forms and managed a relational database using MySQL Workbench at DENR-ERDB.',
    tags: ['MySQL Workbench', 'Visual Studio Code', 'Front-End Dev', 'Back-End Dev', 'Database Design', 'XAMPP', 'Smarty Templates', 'TPL', 'PHP', 'XML'],
    accent: '#e05cf7',
    icon: '🗂️',
  },
  {
    title: 'Arduino Automated Smart Fan',
    type: 'Project (2024)',
    description: 'Assembled and configured hardware components including sensors and wiring. Programmed the microcontroller to automate fan speed based on temperature sensor readings.',
    tags: ['Arduino IDE', 'C++', 'Hardware', 'IoT'],
    accent: '#f7955c',
    icon: '🌀',
  },
  {
    title: "Payroll Calculator & User's Guide",
    type: 'Work Immersion (2022)',
    description: 'Designed a user-friendly payroll calculator interface for accurate data input. Created a comprehensive user guide to assist operators in using the system correctly.',
    tags: ['Excel', 'UI Design', 'Documentation', 'Microsoft Office'],
    accent: '#4ade80',
    icon: '🧮',
  },
]

export default function Projects() {
  const [sectionRef, visible] = useScrollAnimation()

  const rv = (i = 0, extra = '') => ({
    className: `reveal ${visible ? 'is-visible' : ''} ${extra}`.trim(),
    style: { '--i': i },
  })

  return (
   <section id="projects" ref={sectionRef}>
  <SectionBackground variant="shapes" />
      <div className="container">
        {/* WORK EXPERIENCE */}
        <p {...rv(0, 'section-label')}>Where I've worked</p>
        <h2 {...rv(1, 'section-title')}>
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.company} className="timeline-item" style={{ '--card-accent': exp.accent }}>
              <span className="timeline-dot" />
              <div {...rv(2 + index)}>
                <div className="card spotlight flat" style={{ padding: '1.75rem 2rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '220px' }}>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: exp.accent, letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
                      {exp.period}
                    </p>
                    <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{exp.company}</h3>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{exp.role}</p>
                  </div>
                  <ul style={{ flex: 2, minWidth: '260px', listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {exp.points.map(point => (
                      <li key={point} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '0.6rem', lineHeight: 1.6 }}>
                        <span style={{ color: exp.accent, flexShrink: 0 }}>›</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PROJECTS */}
        <p {...rv(4, 'section-label')}>What I've built</p>
        <h2 {...rv(5, 'section-title')}>
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {projects.map((project, index) => (
            <div key={project.title} {...rv(6 + index)} style={{ '--i': 6 + index, '--card-accent': project.accent }}>
              <article className="card spotlight" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '2rem' }}>{project.icon}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: '4px', padding: '0.2rem 0.6rem', letterSpacing: '0.04em' }}>
                    {project.type}
                  </span>
                </div>

                <h3 style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.3 }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.7, flex: 1 }}>{project.description}</p>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: 'var(--font-mono)', fontSize: '0.7rem', padding: '0.2rem 0.7rem',
                        borderRadius: '100px', background: `${project.accent}18`,
                        border: `1px solid ${project.accent}40`, color: project.accent, letterSpacing: '0.04em',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}