import { navLinks, profile } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#top">
          <span className="brand-name">{profile.name}</span>
          <span className="brand-sub">portfolio</span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name}. Built with React & TypeScript.</p>
        <nav aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
