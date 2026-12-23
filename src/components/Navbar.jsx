import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteContent';

export default function Navbar({ isScrolled, activeSection }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav ${isScrolled ? '' : 'nav-top'} ${isScrolled || open ? 'nav-solid' : ''}`}>
      <div className="shell nav-row">
        <a href="#hero" className="nav-brand" onClick={() => setOpen(false)}>
          SK
        </a>
        <nav id="site-nav" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="icon-btn nav-menu"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
