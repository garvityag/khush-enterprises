import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { KhushLogoLockup } from '../shared/icons';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/clients', label: 'Clients' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          {/* Left: Brand */}
          <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
            <KhushLogoLockup size="small" theme="light" showSubtitle={true} />
          </NavLink>

          {/* Right: Desktop Nav */}
          <div className="navbar__links">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `navbar__link${isActive ? ' navbar__link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="navbar__hamburger-line navbar__hamburger-line--1" />
            <span className="navbar__hamburger-line navbar__hamburger-line--2" />
            <span className="navbar__hamburger-line navbar__hamburger-line--3" />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`navbar-overlay${menuOpen ? ' navbar-overlay--open' : ''}`}>
        <div className="navbar-overlay__links">
          {NAV_LINKS.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `navbar-overlay__link${isActive ? ' navbar-overlay__link--active' : ''}`
              }
              onClick={closeMenu}
              style={{ transitionDelay: menuOpen ? `${0.08 * (i + 1)}s` : '0s' }}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
