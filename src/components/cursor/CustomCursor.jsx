import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './CustomCursor.css';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsVisible(false);
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Laser dot follows instantly with offset centering
      gsap.set(dot, { x: mouseX - 2, y: mouseY - 2 });
    };

    let rafId;
    const lerp = () => {
      // Smooth kinetic damping (lerp coefficient 0.12)
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      gsap.set(ring, { x: ringX - 16, y: ringY - 16 });
      rafId = requestAnimationFrame(lerp);
    };

    // Spotlight Morphing when hovering interactive nodes
    const onMouseEnterInteractive = () => {
      gsap.to(ring, {
        width: 60,
        height: 60,
        x: ringX - 30,
        y: ringY - 30,
        background: 'radial-gradient(circle, rgba(201, 168, 76, 0.25) 0%, rgba(201, 168, 76, 0.05) 50%, transparent 100%)',
        borderColor: 'var(--gold)',
        borderWidth: 1.5,
        boxShadow: '0 0 20px rgba(201, 168, 76, 0.3)',
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2 });
    };

    const onMouseLeaveInteractive = () => {
      gsap.to(ring, {
        width: 32,
        height: 32,
        x: ringX - 16,
        y: ringY - 16,
        background: 'transparent',
        borderColor: 'rgba(201, 168, 76, 0.45)',
        borderWidth: 1.0,
        boxShadow: 'none',
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.2 });
    };

    // Cinematic rotating dashed border on headers
    const onMouseEnterHeading = () => {
      gsap.to(ring, {
        width: 84,
        height: 84,
        x: ringX - 42,
        y: ringY - 42,
        borderStyle: 'dashed',
        borderColor: 'var(--gold-light)',
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2 });
    };

    const onMouseLeaveHeading = () => {
      gsap.to(ring, {
        width: 32,
        height: 32,
        x: ringX - 16,
        y: ringY - 16,
        borderStyle: 'solid',
        borderColor: 'rgba(201, 168, 76, 0.45)',
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.2 });
    };

    // Kinetic Click scale physics
    const onClick = () => {
      gsap.timeline()
        .to(ring, { scale: 0.75, duration: 0.08, ease: 'power2.out' })
        .to(ring, { scale: 1.0, duration: 0.3, ease: 'elastic.out(1, 0.3)' });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);
    rafId = requestAnimationFrame(lerp);

    // Dynamic observer triggers for DOM node updates
    const addListeners = () => {
      document.querySelectorAll('a, button, [data-magnetic], .section-dot').forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
        el.addEventListener('mouseenter', onMouseEnterInteractive);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });
      document.querySelectorAll('h1, h2, h3, .about-story__year').forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterHeading);
        el.removeEventListener('mouseleave', onMouseLeaveHeading);
        el.addEventListener('mouseenter', onMouseEnterHeading);
        el.addEventListener('mouseleave', onMouseLeaveHeading);
      });
    };

    addListeners();
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
