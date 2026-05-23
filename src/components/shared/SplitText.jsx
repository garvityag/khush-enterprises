import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function SplitText({ text, className = '', delay = 0, ghost = false }) {
  const ref = useRef(null);
  const [chars, setChars] = useState([]);

  useEffect(() => {
    // Simple character splitting without Splitting.js dependency issues
    if (!ref.current) return;
    const characters = text.split('');
    setChars(characters);
  }, [text]);

  useEffect(() => {
    if (!ref.current || chars.length === 0) return;
    const charEls = ref.current.querySelectorAll('.split-char');
    if (charEls.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(charEls, {
        y: '120%',
        opacity: 0,
        duration: 0.8,
        stagger: 0.025,
        delay,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      });
    });

    return () => ctx.revert();
  }, [chars, delay]);

  return (
    <span ref={ref} className={`split-text-wrapper ${className}`} style={{ display: 'inline-block', overflow: 'hidden' }}>
      {chars.map((char, i) => (
        <span
          key={i}
          className="split-char"
          style={{ display: 'inline-block', willChange: 'transform' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}
