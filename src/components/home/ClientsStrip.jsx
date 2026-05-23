import { motion } from 'framer-motion';
import SectionReveal from '../shared/SectionReveal';
import { BankIcon, ActivityIcon } from '../shared/icons';
import './home.css';

const CLIENTS = [
  { name: 'State Bank of India', abbr: 'SBI', cat: 'Banking', icon: BankIcon },
  { name: 'Punjab National Bank', abbr: 'PNB', cat: 'Banking', icon: BankIcon },
  { name: 'Indian Bank', abbr: 'IB', cat: 'Banking', icon: BankIcon },
  { name: 'Canara Bank', abbr: 'CB', cat: 'Banking', icon: BankIcon },
  { name: 'Government Hospital, Udaipur', abbr: 'GH', cat: 'Healthcare', icon: ActivityIcon },
];

export default function ClientsStrip() {
  return (
    <section className="section clients-strip">
      <div className="container">
        <SectionReveal className="section-head center">
          <span className="eyebrow">Trusted By</span>
          <h2 style={{ color: 'var(--white)' }}>Esteemed Clients</h2>
        </SectionReveal>

        {/* Official logos to be added — styled name plates for now */}
        <div className="clients-strip__row">
          {CLIENTS.map((c, i) => {
            const Ico = c.icon;
            return (
              <motion.div
                key={c.name}
                className="client-plate"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="client-plate__icon">
                  <Ico size={26} />
                </span>
                <span className="client-plate__abbr mono">{c.abbr}</span>
                <span className="client-plate__name">{c.name}</span>
                <span className="client-plate__cat">{c.cat}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
