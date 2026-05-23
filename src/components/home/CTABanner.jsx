import { Link } from 'react-router-dom';
import SectionReveal from '../shared/SectionReveal';
import { ArrowRightIcon } from '../shared/icons';
import { useMagneticEffect } from '../../hooks/useMagneticEffect';
import './CTABanner.css';

export default function CTABanner() {
  const btnRef = useMagneticEffect(16);

  return (
    <section className="cta-banner-sec">
      <div className="container">
        <SectionReveal className="cta-banner">
          {/* Radial gold glow and mesh gradients */}
          <div className="cta-banner__mesh cta-banner__mesh--1" />
          <div className="cta-banner__mesh cta-banner__mesh--2" />
          <div className="cta-banner__glow" />

          <div className="cta-banner__content">
            <span className="eyebrow eyebrow--gold">Get In Touch</span>
            <h2 className="cta-banner__title">Ready to Build Something Exceptional?</h2>
            <p className="cta-banner__sub">
              Available for consultations, government tenders, and custom infrastructure projects across Rajasthan.
            </p>
            <div className="cta-banner__actions">
              <Link
                ref={btnRef}
                to="/contact"
                className="btn btn-primary cta-banner__btn"
                data-magnetic
              >
                <span>Get in Touch</span>
                <ArrowRightIcon size={18} className="cta-banner__arrow" />
              </Link>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
