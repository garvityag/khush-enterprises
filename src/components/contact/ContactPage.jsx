import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../shared/PageHero';
import SectionReveal from '../shared/SectionReveal';
import {
  UserIcon,
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
  WhatsAppIcon,
  ExternalIcon,
} from '../shared/icons';
import '../shared/pages.css';

const TEAM = [
  { label: 'Sunil Vyas — Founder', value: '+91 94143-99833', tel: '+919414399833' },
  { label: 'Sudhir Vyas — Co-Founder', value: '+91 94141-58394', tel: '+919414158394' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null); // { ok: boolean, msg: string }

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setStatus({ ok: false, msg: 'Please fill in your name, phone number, and message.' });
      return;
    }
    // Front-end prototype: no backend wired up yet.
    setStatus({
      ok: true,
      msg: 'Thank you! Your message has been received. We will respond within 24 hours.',
    });
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        breadcrumb="Contact"
        subtitle="We respond within 24 hours. Reach us by phone, email, or WhatsApp."
      />


      <section className="section contact">
        <div className="container contact__grid">
          {/* Form */}
          <SectionReveal className="contact__form-wrap">
            <h2>Send Us a Message</h2>
            <p className="contact__form-sub">
              Fill in your details and we'll get back to you within 24 hours.
            </p>

            <form onSubmit={onSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={update}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">
                    Phone Number <span className="req">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={update}
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={update}
                  autoComplete="email"
                />
              </div>

              <div className="field">
                <label htmlFor="message">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project or requirement..."
                  value={form.message}
                  onChange={update}
                  required
                />
              </div>

              <button type="submit" className="contact__submit">
                <SendIcon size={18} /> Send Message
              </button>

              {status && (
                <p className={`contact__status ${status.ok ? 'ok' : 'err'}`} role="alert">
                  {status.msg}
                </p>
              )}
              <p className="contact__hint">We'll respond within 24 hours on business days.</p>
            </form>
          </SectionReveal>

          {/* Details */}
          <SectionReveal direction="left" delay={0.1} className="contact__details">
            <h2>Get in Touch</h2>

            <div className="contact__group">
              <div className="contact__group-label mono">Our Team</div>
              {TEAM.map((t) => (
                <div className="contact__item" key={t.tel}>
                  <span className="contact__item-icon">
                    <UserIcon size={18} />
                  </span>
                  <div>
                    <div className="contact__item-label">{t.label}</div>
                    <div className="contact__item-value">
                      <a href={`tel:${t.tel}`}>{t.value}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__group">
              <div className="contact__group-label mono">Reach Us</div>
              <div className="contact__item">
                <span className="contact__item-icon">
                  <MailIcon size={18} />
                </span>
                <div>
                  <div className="contact__item-label">Email</div>
                  <div className="contact__item-value">
                    <a href="mailto:Sunilvyas552@gmail.com">Sunilvyas552@gmail.com</a>
                  </div>
                </div>
              </div>
              <div className="contact__item">
                <span className="contact__item-icon">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <div className="contact__item-label">Head Office</div>
                  <div className="contact__item-value">
                    72, Chhoti Brahmpuri, Udaipur – 313001
                  </div>
                </div>
              </div>
              <div className="contact__item">
                <span className="contact__item-icon">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <div className="contact__item-label">Branch Office</div>
                  <div className="contact__item-value">Balicha, Sector 14, Udaipur</div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919414399833"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__whatsapp"
            >
              <WhatsAppIcon size={22} /> Chat on WhatsApp
            </a>
          </SectionReveal>
        </div>
      </section>

      {/* Google Maps embed: 72, Chhoti Brahmpuri, Udaipur, Rajasthan */}
      <section className="contact-map" aria-label="Office location map">
        <iframe
          title="Khush Enterprises — Head Office, Chhoti Brahmpuri, Udaipur"
          src="https://www.google.com/maps?q=Chhoti%20Brahmpuri%2C%20Udaipur%2C%20Rajasthan%20313001&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a
          className="contact-map__link"
          href="https://maps.google.com/?q=Chhoti+Brahmpuri+Udaipur+Rajasthan+313001"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalIcon size={14} /> Open in Google Maps
        </a>
      </section>
    </>
  );
}
