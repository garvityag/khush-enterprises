import { useRef, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BoltIcon, NetworkIcon, BuildingIcon, ArrowRightIcon } from '../shared/icons';
import './ServicesSection.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: BoltIcon,
    title: 'Electrical & Power Infrastructure',
    desc: 'Complete design, supply, and commissioning of electrical systems for commercial, institutional, and government facilities.',
    items: [
      'Complete LT/HT Electrical Works',
      'Electrical Component Supply',
      'UPS & Generator Installation',
      'Diesel Generator (DG) Supply & Rental',
      'Power Cabling & Distribution Panels',
    ],
  },
  {
    icon: NetworkIcon,
    title: 'Electronics & Networking',
    desc: 'From branded component distribution to enterprise Wi-Fi and full system integration — keeping your digital infrastructure robust and future-ready.',
    items: [
      'Branded Electronic Component Distribution',
      'System Integration & Wi-Fi Setup',
      'Buffer Networking Design & Execution',
      'End-of-Life (EOL) Component Management',
      'On-Demand Logistics & Assembly',
    ],
  },
  {
    icon: BuildingIcon,
    title: 'Interior Furnishing & Smart Spaces',
    desc: 'Transform commercial and office spaces with modern interiors, smart lighting, climate control, and modular furniture — seamlessly integrated.',
    items: [
      'False Ceilings & Lighting Layouts',
      'Modular Furniture Installation',
      'Air Conditioner Installation & Setup',
      'Turnkey Commercial & Office Projects',
    ],
  },
];

/* ── 3D Tilt + Glow Orb handler ── */
function useCardTilt(cardRef) {
  const handleMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;

    const glow = card.querySelector('.service-card__glow');
    if (glow) {
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
    }
  }, [cardRef]);

  const handleLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = '';
  }, [cardRef]);

  return { handleMove, handleLeave };
}

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const { handleMove, handleLeave } = useCardTilt(ref);
  const Ico = service.icon;

  return (
    <div
      ref={ref}
      className="service-card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-card-index={index}
    >
      <div className="service-card__glow" />
      <div className="service-card__content">
        <span className="service-card__icon">
          <Ico size={24} />
        </span>
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.desc}</p>
        <ul className="service-card__list">
          {service.items.map((item) => (
            <li key={item}>
              <span className="service-card__list-arrow">→</span>
              {item}
            </li>
          ))}
        </ul>
        <Link to="/services" className="service-card__link">
          Learn more <ArrowRightIcon size={14} />
        </Link>
      </div>
      <span className="service-card__bar" aria-hidden="true" />
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.service-card');
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services-section" ref={sectionRef}>
      <div className="services-section__header">
        <span className="services-section__eyebrow">WHAT WE DO</span>
        <h2 className="services-section__heading">Complete Infrastructure Solutions</h2>
        <p className="services-section__subtext">
          Three integrated verticals covering every layer of your infrastructure needs — from power to networking to interiors.
        </p>
      </div>

      <div className="services-section__grid">
        {SERVICES.map((svc, i) => (
          <ServiceCard key={svc.title} service={svc} index={i} />
        ))}
      </div>
    </section>
  );
}
