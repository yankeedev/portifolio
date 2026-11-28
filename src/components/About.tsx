import { experience, languages, profile } from '../data'
import SectionHeading from './SectionHeading'

const strengths = [
  'Comfortable learning new stacks quickly',
  'Care about readable code and good tests',
  'Project management and stakeholder communication',
  'Teamwork, time management and public relations',
]

export default function About() {
  return (
    <section className="section section--about" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="01 / About"
          title="A developer who cares about the details."
          description="Here is a little about where I am coming from and what I am working towards."
        />

        <div className="about-grid">
          <div className="about-copy reveal">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <a className="text-link" href="#contact">
              Let's build something together <span aria-hidden="true">→</span>
            </a>
          </div>

          <aside className="about-side reveal">
            <div className="edu-card">
              <span className="edu-icon" aria-hidden="true">🎓</span>
              <div>
                <p className="eyebrow">Education</p>
                <h3>{profile.degree}</h3>
                <p>{profile.university}</p>
                <p>{profile.location} · Expected {profile.graduationYear} · GPA {profile.gpa}</p>
              </div>
            </div>

            <div className="experience-card">
              <h3>Experience</h3>
              <ul>
                {experience.map((item) => (
                  <li key={`${item.organization}-${item.period}`}>
                    <strong>{item.role}</strong>
                    <span>{item.organization} · {item.period}</span>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="strength-card">
              <h3>What I bring</h3>
              <ul>
                {strengths.map((strength) => (
                  <li key={strength}>
                    <span aria-hidden="true">✓</span>
                    {strength}
                  </li>
                ))}
              </ul>
              <div className="language-row">
                {languages.map((language) => (
                  <span key={language.name}>
                    <strong>{language.name}</strong> · {language.level}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
