import { Link } from 'react-router-dom';
import PageHero from '../shared/PageHero';
import SectionReveal from '../shared/SectionReveal';
import {
  SbiLogo,
  PnbLogo,
  CanaraLogo,
  IndianBankLogo,
  HospitalLogo,
  MapPinIcon,
  ArrowRightIcon,
  NetworkIcon,
  BoltIcon,
  BuildingIcon,
  LayersIcon,
} from '../shared/icons';
import '../shared/pages.css';

const CLIENTS = [
  { name: 'State Bank of India', abbr: 'SBI', sector: 'Public Sector Banking', icon: SbiLogo },
  { name: 'Punjab National Bank', abbr: 'PNB', sector: 'Public Sector Banking', icon: PnbLogo },
  { name: 'Indian Bank', abbr: 'IB', sector: 'Public Sector Banking', icon: IndianBankLogo },
  { name: 'Canara Bank', abbr: 'CB', sector: 'Public Sector Banking', icon: CanaraLogo },
  {
    name: 'Government Hospital, Udaipur',
    abbr: 'GOVT.',
    sector: 'Government Healthcare',
    icon: HospitalLogo,
  },
];

const DISTRICTS = ['Udaipur', 'Bhilwara', 'Chittorgarh', 'Sirohi', 'Banswara'];

const INDUSTRIES = [
  { icon: BoltIcon, name: 'Electrical Contracting' },
  { icon: NetworkIcon, name: 'IT & Networking' },
  { icon: BuildingIcon, name: 'Commercial Interiors' },
  { icon: LayersIcon, name: 'Government Infrastructure' },
];

export default function ClientsPage() {
  return (
    <>
      <PageHero
        title="Our Clients"
        breadcrumb="Clients"
        subtitle="Trusted by India's leading public sector institutions and government bodies since 2006."
      />


      {/* Client cards */}
      <section className="section clients-pg">
        <div className="container">
          <SectionReveal className="section-head center">
            <span className="eyebrow">Esteemed Clients</span>
            <h2>Trusted by India's Leading Institutions</h2>
            <p>Empanelled and approved by major public sector banks and government bodies.</p>
          </SectionReveal>

          <div className="clients-pg__grid">
            {CLIENTS.map((c, i) => {
              const LogoIcon = c.icon;
              return (
                <SectionReveal key={c.name} delay={(i % 3) * 0.1} className="client-card">
                  <span className="client-card__logo" style={{ background: c.abbr === 'GOVT.' ? 'rgba(201, 168, 76, 0.1)' : '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', border: c.abbr === 'GOVT.' ? '1px solid var(--border-gold)' : 'none' }}>
                    <LogoIcon size={36} />
                  </span>
                  <span className="client-card__abbr mono">{c.abbr}</span>
                  <span className="client-card__name">{c.name}</span>
                  <span className="client-card__sector">
                    {c.sector}
                  </span>
                </SectionReveal>
              );
            })}
          </div>
          <p className="clients-pg__note">
            Official banking and government symbols are successfully displayed above.
          </p>
        </div>
      </section>

      {/* Footprint */}
      <section className="section footprint">
        <div className="container">
          <SectionReveal className="section-head center">
            <span className="eyebrow">Geographic Reach</span>
            <h2>Our Footprint</h2>
            <p>Serving 5 districts across Rajasthan — from Udaipur to Banswara.</p>
          </SectionReveal>

          <div className="footprint__row">
            {DISTRICTS.map((d, i) => (
              <SectionReveal key={d} as="span" delay={i * 0.08} className="district-chip">
                <MapPinIcon size={14} /> {d}
              </SectionReveal>
            ))}
          </div>

          <SectionReveal className="footprint__office">
            <MapPinIcon size={18} />
            <span>
              Head Office: <strong>Udaipur, Rajasthan</strong>
            </span>
          </SectionReveal>
        </div>
      </section>

      {/* Industries */}
      <section className="section industries">
        <div className="container">
          <SectionReveal className="section-head center">
            <span className="eyebrow">Industries We Serve</span>
            <h2>Sectors We Operate In</h2>
          </SectionReveal>

          <div className="industries__grid">
            {INDUSTRIES.map((ind, i) => {
              const Ico = ind.icon;
              return (
                <SectionReveal key={ind.name} delay={(i % 3) * 0.1} className="industry-card">
                  <span className="industry-card__icon">
                    <Ico size={22} />
                  </span>
                  <span>{ind.name}</span>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow no-line" style={{ justifyContent: 'center', display: 'flex' }}>
              Partner With Us
            </span>
            <h2>Become Our Next Success Story</h2>
            <p>Get in touch to discuss your infrastructure requirements.</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us Today <ArrowRightIcon size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
