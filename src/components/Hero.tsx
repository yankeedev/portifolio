import heroImage from '../../assests/img.jpg'
import { profile, stats } from '../data'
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
            Turning <span className="gradient-text">caffeine</span> into production code.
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

        <div className="hero-visual">
          <div className="visual-ring visual-ring--outer" aria-hidden="true" />
          <div className="visual-ring visual-ring--inner" aria-hidden="true" />
          <div className="profile-panel hero-photo-panel">
            <div className="panel-top">
              <span className="window-dot window-dot--red" />
              <span className="window-dot window-dot--yellow" />
              <span className="window-dot window-dot--green" />
              <span className="panel-file">emery.jpg</span>
            </div>
            <div className="hero-photo-frame">
              <img
                className="hero-photo"
                src={heroImage}
                alt={`${profile.name}, ${profile.role}`}
                width="1920"
                height="2560"
              />
              <div className="hero-photo-caption">
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </div>
            </div>
          </div>
          <div className="floating-badge floating-badge--top" aria-hidden="true">{'< / >'}</div>
          <div className="floating-badge floating-badge--bottom" aria-hidden="true">git push ✓</div>
        </div>
      </div>
    </section>
  )
}
