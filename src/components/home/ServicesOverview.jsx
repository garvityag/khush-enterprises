import { Link } from 'react-router-dom';
import SectionReveal from '../shared/SectionReveal';
import { BoltIcon, NetworkIcon, BuildingIcon, ArrowRightIcon } from '../shared/icons';
import './home.css';

const SERVICES = [
  {
    icon: BoltIcon,
    title: 'Electrical & Power Infrastructure',
    desc: 'LT/HT works, UPS, DG sets, power distribution & cabling.',
    to: '/services',
  },
  {
    icon: NetworkIcon,
    title: 'Electronics & Networking',
    desc: 'Component supply, Wi-Fi setup & full system integration.',
    to: '/services',
  },
  {
    icon: BuildingIcon,
    title: 'Interior Furnishing & Smart Spaces',
    desc: 'False ceilings, modular furniture & AC installation.',
    to: '/services',
  },
];

export default function ServicesOverview() {
  return (
    <section className="section services-ov">
      <div className="container">
        <SectionReveal className="section-head center">
          <span className="eyebrow">What We Do</span>
          <h2>Complete Infrastructure Solutions</h2>
          <p>
            Three integrated verticals that cover every layer of your facility —
            from the first cable to the finished workspace.
          </p>
        </SectionReveal>

        <div className="services-ov__grid">
          {SERVICES.map((s, i) => {
            const Ico = s.icon;
            return (
              <SectionReveal
                key={s.title}
                direction="up"
                delay={i * 0.15}
                className="svc-card"
              >
                <span className="svc-card__icon">
                  <Ico size={30} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to={s.to} className="svc-card__link">
                  Learn more <ArrowRightIcon size={15} />
                </Link>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal className="services-ov__cta" delay={0.2}>
          <Link to="/services" className="text-link">
            View All Services <ArrowRightIcon size={16} />
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}
