import { navLinks, profile } from '../data'
import CVButton from './CVButton'
import { DiscordIcon, LinkedInIcon, MailIcon, StackOverflowIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-inner">
        <a className="brand" href="#top">
          <span className="brand-name">{profile.name}</span>
          <span className="brand-sub">portfolio</span>
        </a>

        <nav aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-actions">
          <CVButton variant="light" compact />

          <div className="footer-social" aria-label="Contact links">
            <a
              className="footer-social-link footer-social-link--email"
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.email}`}
              title={profile.email}
            >
              <MailIcon />
            </a>
            <a
              className="footer-social-link footer-social-link--discord"
              href={profile.discordUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Discord: ${profile.discord}`}
              title={`Discord: ${profile.discord}`}
            >
              <DiscordIcon />
            </a>
            <a
              className="footer-social-link footer-social-link--linkedin"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              className="footer-social-link footer-social-link--stackoverflow"
              href={profile.stackOverflow}
              target="_blank"
              rel="noreferrer"
              aria-label="Stack Overflow profile"
              title="Stack Overflow"
            >
              <StackOverflowIcon />
            </a>
          </div>
        </div>

        <p>© {new Date().getFullYear()} {profile.name}. Built with React & TypeScript.</p>
      </div>
    </footer>
  )
}
