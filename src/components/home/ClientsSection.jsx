import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SbiLogo, PnbLogo, CanaraLogo, IndianBankLogo, HospitalLogo } from '../shared/icons';
import './ClientsSection.css';

gsap.registerPlugin(ScrollTrigger);

const CLIENTS = [
  { name: 'State Bank of India (SBI)', category: 'Banking', icon: SbiLogo },
  { name: 'Punjab National Bank (PNB)', category: 'Banking', icon: PnbLogo },
  { name: 'Indian Bank', category: 'Banking', icon: IndianBankLogo },
  { name: 'Canara Bank', category: 'Banking', icon: CanaraLogo },
  { name: 'Government Hospital — Udaipur', category: 'Healthcare', icon: HospitalLogo },
];

const AREAS = ['Udaipur', 'Bhilwara', 'Chittorgarh', 'Sirohi', 'Banswara'];

export default function ClientsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.client-home-card');
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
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

  const topClients = CLIENTS.slice(0, 3);
  const bottomClients = CLIENTS.slice(3);

  return (
    <section className="clients-section" ref={sectionRef}>
      <div className="clients-section__header">
        <span className="clients-section__eyebrow">ESTEEMED CLIENTS</span>
        <h2 className="clients-section__heading">
          Trusted by India&rsquo;s Leading Institutions
        </h2>
      </div>

      <div className="clients-section__grid">
        {topClients.map((client) => {
          const LogoIcon = client.icon;
          const isGov = client.category === 'Healthcare';
          return (
            <div className="client-home-card" key={client.name}>
              <span className="client-home-card__icon" style={{ background: isGov ? 'rgba(201, 168, 76, 0.1)' : '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', border: isGov ? '1px solid var(--border-gold)' : 'none' }}>
                <LogoIcon size={24} />
              </span>
              <span className="client-home-card__name">{client.name}</span>
              <span className="client-home-card__badge">{client.category}</span>
            </div>
          );
        })}
      </div>

      <div className="clients-section__bottom-row">
        {bottomClients.map((client) => {
          const LogoIcon = client.icon;
          const isGov = client.category === 'Healthcare';
          return (
            <div className="client-home-card" key={client.name}>
              <span className="client-home-card__icon" style={{ background: isGov ? 'rgba(201, 168, 76, 0.1)' : '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', border: isGov ? '1px solid var(--border-gold)' : 'none' }}>
                <LogoIcon size={24} />
              </span>
              <span className="client-home-card__name">{client.name}</span>
              <span className="client-home-card__badge">{client.category}</span>
            </div>
          );
        })}
      </div>

      <div className="clients-section__areas">
        {AREAS.map((area) => (
          <span className="clients-section__pill" key={area}>
            <span className="clients-section__pill-dot" />
            {area}
          </span>
        ))}
      </div>
    </section>
  );
}
