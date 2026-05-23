import SectionReveal from '../shared/SectionReveal';
import { ShieldCheckIcon, ClockIcon, MapPinIcon, LayersIcon } from '../shared/icons';
import './home.css';

const POINTS = [
  {
    icon: ShieldCheckIcon,
    title: 'PSU Bank Approved',
    desc: 'Empanelled vendor for SBI, PNB, Indian Bank & Canara Bank infrastructure works.',
  },
  {
    icon: ClockIcon,
    title: '16+ Years Experience',
    desc: 'Established in 2006 — nearly two decades of dependable on-ground delivery.',
  },
  {
    icon: MapPinIcon,
    title: '5-District Reach',
    desc: 'Active across Udaipur, Bhilwara, Chittorgarh, Sirohi & Banswara.',
  },
  {
    icon: LayersIcon,
    title: 'End-to-End Solutions',
    desc: 'Electrical, electronics, networking & interiors — under one trusted roof.',
  },
];

export default function WhyUs() {
  return (
    <section className="section why-us">
      <div className="container">
        <SectionReveal className="section-head center">
          <span className="eyebrow">Why Choose Us</span>
          <h2>Built on Trust. Delivered with Precision.</h2>
        </SectionReveal>

        <div className="why-us__grid">
          {POINTS.map((p, i) => {
            const Ico = p.icon;
            // Alternate slide-in direction for a dynamic 2x2 entrance.
            const dir = i % 2 === 0 ? 'left' : 'right';
            return (
              <SectionReveal key={p.title} direction={dir} delay={(i % 2) * 0.1} className="why-card">
                <span className="why-card__icon">
                  <Ico size={24} />
                </span>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
