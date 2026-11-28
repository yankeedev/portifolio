import { profile } from '../data'
import SectionHeading from './SectionHeading'

const strengths = [
  'Comfortable learning new stacks quickly',
  'Care about readable code and good tests',
  'Enjoy solving problems with practical tools',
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
                <h3>{profile.university}</h3>
                <p>Software development studies · Expected {profile.graduationYear}</p>
              </div>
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
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
