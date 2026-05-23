import { NavLink } from 'react-router-dom';
import { PhoneIcon, MailIcon, MapPinIcon, FacebookIcon, WhatsAppIcon, KhushLogoLockup } from '../shared/icons';
import './Footer.css';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/clients', label: 'Clients' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__grid">
          {/* Column 1: Brand */}
          <div className="footer__col footer__col--brand">
            <NavLink to="/" className="footer__logo" style={{ textDecoration: 'none', display: 'inline-block' }}>
              <KhushLogoLockup size="medium" theme="light" showSubtitle={false} />
            </NavLink>
            <p className="footer__tagline">Where Technology Meets Trust.</p>
            <p className="footer__est">Est. 2006 · Udaipur, Rajasthan</p>
            <div className="footer__socials">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href="https://wa.me/919414399833"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__link-list">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className="footer__nav-link" end={link.to === '/'}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <div className="footer__contact-list">
              <div className="footer__contact-item">
                <PhoneIcon size={14} className="footer__contact-icon" />
                <div>
                  <p>Sunil Vyas: <a href="tel:+919414399833">+91 94143-99833</a></p>
                  <p>Sudhir Vyas: <a href="tel:+919414158394">+91 94141-58394</a></p>
                </div>
              </div>
              <div className="footer__contact-item">
                <MailIcon size={14} className="footer__contact-icon" />
                <a href="mailto:Sunilvyas552@gmail.com">Sunilvyas552@gmail.com</a>
              </div>
              <div className="footer__contact-item">
                <MapPinIcon size={14} className="footer__contact-icon" />
                <div>
                  <p>Head Office: 72 Chhoti Brahmpuri, Udaipur 313001</p>
                  <p>Branch: Balicha Sector 14, Udaipur</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <p className="footer__copyright">© 2026 Khush Enterprises</p>
          <p className="footer__legal">GSTIN: 08ACTPV8795J1Z6 | PAN: ACTPV8795J</p>
        </div>
      </div>
    </footer>
  );
}
