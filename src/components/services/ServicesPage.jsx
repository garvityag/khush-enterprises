import { Link } from 'react-router-dom';
import PageHero from '../shared/PageHero';
import SectionReveal from '../shared/SectionReveal';
import GoldDivider from '../shared/GoldDivider';
import { BoltIcon, NetworkIcon, BuildingIcon, ArrowRightIcon } from '../shared/icons';
import '../shared/pages.css';

const VERTICALS = [
  {
    no: '01',
    id: 'electrical',
    icon: BoltIcon,
    title: 'Electrical & Power Infrastructure',
    intro:
      'We design, supply, and commission complete electrical systems for commercial, institutional, and government facilities — from planning through to final handover.',
    items: [
      'Complete LT/HT Electrical Works',
      'Electrical Component Supply',
      'UPS & Generator Installation',
      'Diesel Generator (DG) Supply & Rental',
      'Power Cabling & Distribution Panels',
    ],
  },
  {
    no: '02',
    id: 'electronics',
    icon: NetworkIcon,
    title: 'Electronics & Networking',
    intro:
      'From branded component distribution to enterprise Wi-Fi and full system integration, we keep your digital infrastructure robust, scalable, and future-ready.',
    items: [
      'Branded Electronic Component Distribution',
      'System Integration & Wi-Fi Setup',
      'Buffer Networking Design & Execution',
      'End-of-Life (EOL) Component Management',
      'On-Demand Logistics & Assembly',
    ],
  },
  {
    no: '03',
    id: 'interior',
    icon: BuildingIcon,
    title: 'Interior Furnishing & Smart Spaces',
    intro:
      'We transform commercial and office spaces with modern interiors, smart lighting, climate control, and modular furniture — integrated seamlessly with the building services.',
    items: [
      'False Ceilings & Lighting Layouts',
      'Modular Furniture Installation',
      'Air Conditioner Installation & Setup',
      'Turnkey Commercial & Office Projects',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        breadcrumb="Services"
        subtitle="Three integrated verticals covering every layer of your infrastructure needs."
      />


      {VERTICALS.map((v, idx) => {
        const Ico = v.icon;
        return (
          <section
            key={v.id}
            id={v.id}
            className={`section svc-block ${idx % 2 ? 'svc-block--alt' : ''}`}
          >
            <div className="container svc-block__grid">
              <SectionReveal direction="up" className="svc-block__meta">
                <span className="svc-block__icon">
                  <Ico size={32} />
                </span>
                <h2>{v.title}</h2>
                <p>{v.intro}</p>
              </SectionReveal>

              <SectionReveal direction="left" delay={0.1} className="svc-block__list">
                <ul>
                  {v.items.map((it) => (
                    <li key={it}>
                      <span className="dot" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              </SectionReveal>
            </div>
            {idx < VERTICALS.length - 1 && (
              <div className="container">
                <GoldDivider />
              </div>
            )}
          </section>
        );
      })}

      <section className="cta-band">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow no-line" style={{ justifyContent: 'center', display: 'flex' }}>
              Start Your Project
            </span>
            <h2>Ready to start your project?</h2>
            <p>Tell us what you need — our team will get back to you within 24 hours.</p>
            <Link to="/contact" className="btn btn-primary">
              Get in Touch <ArrowRightIcon size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
