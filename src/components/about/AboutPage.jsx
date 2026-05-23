import { Link } from 'react-router-dom';
import PageHero from '../shared/PageHero';
import SectionReveal from '../shared/SectionReveal';
import {
  TargetIcon,
  EyeIcon,
  GradCapIcon,
  PhoneIcon,
  BoltIcon,
  ShieldCheckIcon,
  BankIcon,
  MapPinIcon,
  FileIcon,
  AwardIcon,
} from '../shared/icons';
import '../shared/pages.css';

const TEAM = [
  {
    initials: 'SV',
    name: 'Mr. Sunil Vyas',
    role: 'Founder',
    detail: 'M.Com — Mohanlal Sukhadia University (2000)',
    detailIcon: GradCapIcon,
    phone: '+91 94143-99833',
    tel: '+919414399833',
  },
  {
    initials: 'SDV',
    name: 'Mr. Sudhir Vyas',
    role: 'Co-Founder',
    detail: 'Electrical & Operations',
    detailIcon: BoltIcon,
    phone: '+91 94141-58394',
    tel: '+919414158394',
  },
];

const LEGAL = [
  { icon: FileIcon, label: 'GSTIN', value: '08ACTPV8795J1Z6' },
  { icon: FileIcon, label: 'PAN Number', value: 'ACTPV8795J' },
  { icon: BoltIcon, label: 'License', value: "Class 'B' Govt. Licensed Electrical Contractor" },
  { icon: AwardIcon, label: 'Registration', value: 'Proprietorship — Govt. Registered' },
];

const KPIS = [
  { icon: ShieldCheckIcon, text: "Class 'B' Licensed Electrical Contractor" },
  { icon: BankIcon, text: 'Approved vendor — 4 PSU Banks' },
  { icon: MapPinIcon, text: 'Active across 5 districts in Rajasthan' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        breadcrumb="About"
        subtitle="Nearly two decades of delivering trusted infrastructure across Rajasthan."
      />


      {/* Story */}
      <section className="section about-story">
        <div className="container about-story__grid">
          <SectionReveal>
            <span className="timeline-pill">
              <span className="timeline-pill__dot" /> Est. 2006
            </span>
            <span className="eyebrow" style={{ marginTop: 18, display: 'inline-flex' }}>
              Our Story
            </span>
            <h2>Two Decades of Trusted Infrastructure</h2>
            <p>
              Khush Enterprises was founded in 2006 by Mr.&nbsp;Sunil Vyas in Udaipur,
              Rajasthan, with a clear mission: to deliver reliable, high-quality electrical
              and infrastructure solutions to institutions and businesses across the region.
            </p>
            <p>
              Over nearly two decades, we have grown from a focused electrical contracting
              firm into a multi-vertical infrastructure partner — serving some of India's
              most respected public sector banks, government hospitals, and commercial
              establishments.
            </p>
            <p>
              Today, Khush Enterprises operates across five districts of Rajasthan, backed by
              a Class&nbsp;'B' Government Electrical Contractor License and trusted by four PSU
              banks as an approved vendor.
            </p>
          </SectionReveal>

          <SectionReveal direction="left" delay={0.1} className="about-story__panel">
            <div className="about-story__year">2006</div>
            <div className="about-story__panel-title">Founded in Udaipur</div>
            <span className="about-story__tag">Rajasthan, India</span>
            <ul className="about-story__kpis">
              {KPIS.map((k) => {
                const Ico = k.icon;
                return (
                  <li key={k.text}>
                    <span className="about-story__kpi-icon">
                      <Ico size={18} />
                    </span>
                    {k.text}
                  </li>
                );
              })}
            </ul>
          </SectionReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section about-mv">
        <div className="container">
          <SectionReveal className="section-head center">
            <span className="eyebrow">Our Purpose</span>
            <h2>Mission &amp; Vision</h2>
          </SectionReveal>

          <div className="about-mv__grid">
            <SectionReveal direction="left" className="mv-card">
              <span className="mv-card__accent" />
              <span className="mv-card__icon">
                <TargetIcon size={24} />
              </span>
              <h3>Our Mission</h3>
              <p>
                To deliver high-quality, cost-effective electrical and infrastructure
                solutions backed by technical expertise, a reliable workforce, and an
                uncompromising commitment to safety — creating lasting value for every
                client we serve.
              </p>
            </SectionReveal>

            <SectionReveal direction="right" className="mv-card">
              <span className="mv-card__accent" />
              <span className="mv-card__icon">
                <EyeIcon size={24} />
              </span>
              <h3>Our Vision</h3>
              <p>
                To become Rajasthan's most trusted, innovative, and client-centric
                infrastructure partner — expanding our capabilities, deepening our
                institutional partnerships, and setting new benchmarks for quality and
                integrity.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section about-team">
        <div className="container">
          <SectionReveal className="section-head center">
            <span className="eyebrow">Leadership</span>
            <h2>The People Behind the Work</h2>
          </SectionReveal>

          <div className="about-team__grid">
            {TEAM.map((m, i) => {
              const Det = m.detailIcon;
              return (
                <SectionReveal key={m.name} delay={i * 0.12} className="team-card">
                  {/* Replace avatar with: <img src="/team-xxx.jpg" alt={m.name} /> */}
                  <div className="team-card__avatar" aria-label={`Photo placeholder for ${m.name}`}>
                    <span>{m.initials}</span>
                  </div>
                  <div className="team-card__name">{m.name}</div>
                  <div className="team-card__role">{m.role}</div>
                  <div className="team-card__detail">
                    <Det size={14} /> {m.detail}
                  </div>
                  <div className="team-card__detail">
                    <PhoneIcon size={14} /> <a href={`tel:${m.tel}`}>{m.phone}</a>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legal & Certifications */}
      <section className="section about-legal" id="legal">
        <div className="container">
          <SectionReveal className="section-head center">
            <span className="eyebrow">Credentials</span>
            <h2>Legal &amp; Certifications</h2>
            <p>Government-registered and licensed to operate across Rajasthan.</p>
          </SectionReveal>

          <div className="about-legal__grid">
            {LEGAL.map((l, i) => {
              const Ico = l.icon;
              return (
                <SectionReveal key={l.label} delay={i * 0.08} className="legal-card">
                  <span className="legal-card__icon">
                    <Ico size={20} />
                  </span>
                  <div>
                    <div className="legal-card__label">{l.label}</div>
                    <div className="legal-card__value mono">{l.value}</div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
