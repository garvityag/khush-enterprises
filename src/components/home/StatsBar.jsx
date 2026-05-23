import { useRef, useEffect, useState, useCallback } from 'react';
import './StatsBar.css';

/* ============================================================
   STATS DATA
   ============================================================ */
const STATS = [
  { value: 2006, label: 'Established', prefix: '' },
  { value: 5, label: 'Districts Served', prefix: '' },
  { value: 4, label: 'PSU Bank Clients', prefix: '' },
  { value: 3, label: 'Service Verticals', prefix: '' },
];

/* ── EaseOutExpo easing ── */
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/* ============================================================
   ANIMATED STAT NUMBER
   ============================================================ */
function AnimatedNumber({ target, isVisible, prefix }) {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const duration = 1800; // 1.8s

  useEffect(() => {
    if (!isVisible) return;

    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);

      setCurrent(Math.round(eased * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible, target]);

  return (
    <span className="statsbar__num">
      {prefix}
      {current}
    </span>
  );
}

/* ============================================================
   STATS BAR COMPONENT
   ============================================================ */
export default function StatsBar() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  /* IntersectionObserver to trigger count-up */
  const observerCallback = useCallback(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      });
    },
    [isVisible]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.3,
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [observerCallback]);

  return (
    <div className="statsbar" ref={containerRef}>
      <div className="statsbar__inner">
        {STATS.map((stat) => (
          <div className="statsbar__item" key={stat.label}>
            <AnimatedNumber
              target={stat.value}
              isVisible={isVisible}
              prefix={stat.prefix}
            />
            <span className="statsbar__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
