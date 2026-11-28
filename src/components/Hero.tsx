import { profile, skills, stats } from '../data'
import CVButton from './CVButton'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" aria-hidden="true" />
            {profile.availability}
          </div>

          <h1>
            Hi, I'm <span className="gradient-text">{profile.name}</span>.
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions">
            <a className="button button--primary" href="#projects">
              View my work
              <span aria-hidden="true">→</span>
            </a>
            <CVButton />
            <a className="button button--secondary" href="#contact">
              Get in touch
            </a>
          </div>

          <dl className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-ring visual-ring--outer" />
          <div className="visual-ring visual-ring--inner" />
          <div className="profile-panel">
            <div className="panel-top">
              <span className="window-dot window-dot--red" />
              <span className="window-dot window-dot--yellow" />
              <span className="window-dot window-dot--green" />
              <span className="panel-file">about-emery.tsx</span>
            </div>
            <div className="panel-body">
              <div className="avatar" aria-hidden="true">
                <span>{'</>'}</span>
              </div>
              <p className="panel-label">const developer = {'{'}</p>
              <p className="panel-line"><span>name:</span> "{profile.name}",</p>
              <p className="panel-line"><span>role:</span> "{profile.role}",</p>
              <p className="panel-line"><span>school:</span> "{profile.university}",</p>
              <p className="panel-line"><span>graduating:</span> {profile.graduationYear},</p>
              <p className="panel-label">{'}'}</p>
              <div className="panel-chips">
                {skills.map((skill) => (
                  <span key={skill.name}>{skill.name}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="floating-badge floating-badge--top">{'< / >'}</div>
          <div className="floating-badge floating-badge--bottom">git push ✓</div>
        </div>
      </div>
    </section>
  )
}
