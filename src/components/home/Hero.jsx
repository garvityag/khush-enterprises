import { useRef, useMemo, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { KhushLogo } from '../shared/icons';
import './Hero.css';

/* ============================================================
   THREE.JS SCENE COMPONENTS (DO NOT TOUCH - PRESERVED EXACTLY)
   ============================================================ */

/* ── Fluid Terrain Wave Plane ── */
function TerrainPlane({ positionArr, rotationY }) {
  const meshRef = useRef();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
      uColorA: { value: new THREE.Color(0x050810) },
      uColorB: { value: new THREE.Color(0x132247) },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (meshRef.current) {
      uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={positionArr}
      rotation={[0, rotationY, 0]}
    >
      <planeGeometry args={[24, 24, 128, 128]} />
      <shaderMaterial
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        vertexShader={`
          uniform float uTime;
          uniform float uIntensity;
          varying vec2 vUv;
          varying float vElevation;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float wave1 = sin(pos.x * 0.8 + uTime * 0.8) * 0.8;
            float wave2 = cos(pos.y * 0.7 + uTime * 0.6) * 0.6;
            float wave3 = sin((pos.x + pos.y) * 0.4 + uTime * 0.9) * 0.4;
            pos.z += (wave1 + wave2 + wave3) * uIntensity;
            vElevation = pos.z;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          varying float vElevation;
          varying vec2 vUv;
          void main() {
            float t = (vElevation + 0.8) / 1.6;
            vec3 color = mix(uColorA, uColorB, t);
            float edge = smoothstep(0.0, 0.15, vUv.x) *
                         smoothstep(0.0, 0.15, 1.0 - vUv.x) *
                         smoothstep(0.0, 0.1, vUv.y) *
                         smoothstep(0.0, 0.1, 1.0 - vUv.y);
            gl_FragColor = vec4(color, edge * 0.7);
          }
        `}
      />
    </mesh>
  );
}

/* ── Central Light Beam ── */
function LightBeam() {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      const pulse = 1.0 + 0.4 * Math.sin((t * Math.PI * 2) / 4);
      meshRef.current.scale.set(pulse, 1, pulse);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -8, 0]}>
      <cylinderGeometry args={[0.02, 1.2, 10, 16]} />
      <meshBasicMaterial color={0xc9a84c} opacity={0.04} transparent />
    </mesh>
  );
}

/* ── Floating Particles ── */
function Particles({ count = 600 }) {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 60;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 60;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return arr;
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += 0.008;
      if (pos[i * 3 + 1] > 30) {
        pos[i * 3 + 1] = -30;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color={0xffffff}
        opacity={0.35}
        transparent
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Gold Energy Ring ── */
function EnergyRing({ delay = 0, baseOpacity = 0.15 }) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime() + delay;
      const scale = 0.8 + 0.4 * Math.sin((t * Math.PI * 2) / 6);
      meshRef.current.scale.set(scale, scale, 1);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -1]} rotation={[-0.3, 0, 0]}>
      <ringGeometry args={[2, 2.02, 64]} />
      <meshBasicMaterial color={0xc9a84c} opacity={baseOpacity} transparent />
    </mesh>
  );
}

/* ── Camera mouse-follow controller ── */
function CameraController({ mouseRef }) {
  const { camera } = useThree();

  useFrame(() => {
    if (!mouseRef.current) return;
    camera.position.x += (mouseRef.current.x * 0.3 - camera.position.x) * 0.05;
    camera.position.y += (-mouseRef.current.y * 0.2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ── Full 3D scene composition ── */
function HeroScene({ mouseRef }) {
  return (
    <>
      <CameraController mouseRef={mouseRef} />

      {/* Fluid terrain — two angled planes */}
      <TerrainPlane positionArr={[-8, -3, -2]} rotationY={-0.4} />
      <TerrainPlane positionArr={[8, -3, -2]} rotationY={0.4} />

      {/* Central light beam */}
      <LightBeam />

      {/* Particles */}
      <Particles count={600} />

      {/* Gold energy rings */}
      <EnergyRing delay={0} baseOpacity={0.15} />
      <EnergyRing delay={3} baseOpacity={0.08} />
    </>
  );
}

/* ============================================================
   CHARACTER ANIMATION HELPERS
   ============================================================ */

function AnimatedWord({ text, styleClass, startDelay, baseDelay }) {
  const isSpace = text === ' ';

  if (isSpace) {
    return (
      <span className="hero__title-char hero__title-char--space">
        {'\u00A0'}
      </span>
    );
  }

  return (
    <span className="hero__word-wrap">
      {text.split('').map((char, i) => {
        const classes = [
          'hero__title-char',
          styleClass,
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <span
            key={`${text}-${i}`}
            className={classes}
            style={{ transitionDelay: `${baseDelay + startDelay + i * 0.025}s` }}
            data-char-idx={i}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}

/* ============================================================
   HERO COMPONENT (MAIN EXPORT - ULTRA SLEEK CENTERING REFERENCE STYLE)
   ============================================================ */

export default function Hero() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const btnRef = useRef(null);
  const [charsVisible, setCharsVisible] = useState(false);
  const [eyebrowVisible, setEyebrowVisible] = useState(false);
  const [subVisible, setSubVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [scrollVisible, setScrollVisible] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);

  /* Mouse tracking (normalised -1..1) */
  const handleMouseMove = useCallback((e) => {
    mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;

    // Magnetic effect for primary pill button
    const el = btnRef.current;
    if (el && window.innerWidth >= 768) {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const dist = Math.sqrt(distX * distX + distY * distY);
      const radius = 90;

      if (dist < radius) {
        const factor = (1 - dist / radius) * 16;
        gsap.to(el, { x: distX * factor / radius, y: distY * factor / radius, duration: 0.3, ease: 'power2.out' });
      } else {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
      }
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = btnRef.current;
    if (el) {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    }
  }, []);

  /* Entrance animation sequence */
  useEffect(() => {
    const timers = [];
    timers.push(setTimeout(() => setEyebrowVisible(true), 400));
    timers.push(setTimeout(() => setCharsVisible(true), 800));
    timers.push(setTimeout(() => setSubVisible(true), 1900));
    timers.push(setTimeout(() => setCtaVisible(true), 2300));
    timers.push(setTimeout(() => setScrollVisible(true), 3200));
    return () => timers.forEach(clearTimeout);
  }, []);

  /* Scroll-hide for the scroll indicator */
  useEffect(() => {
    const onScroll = () => {
      setScrollHidden(window.scrollY > 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Title config: [word, styleClass] */
  const line1 = [
    ['WHERE', 'hero__title-char--ghost'],
    [' ', ''],
    ['TECHNOLOGY', 'hero__title-char--white'],
  ];
  const line2 = [
    ['MEETS', 'hero__title-char--ghost'],
    [' ', ''],
    ['TRUST.', 'hero__title-char--gold'],
  ];

  /* Calculate cumulative char offsets for stagger continuity */
  const computeWords = (words, globalOffset) => {
    let charIndex = globalOffset;
    return words.map(([text, cls]) => {
      const startIdx = charIndex;
      charIndex += text.length;
      return { text, cls, startIdx };
    });
  };

  const line1Words = computeWords(line1, 0);
  const totalLine1Chars = line1.reduce((sum, [w]) => sum + w.length, 0);
  const line2Words = computeWords(line2, totalLine1Chars);

  return (
    <section
      className="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic CSS Overrides for Premium Onion AI style Backlit buttons & Glass cards */}
      <style>{`
        .hero__content {
          position: absolute !important;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
          width: 95vw !important;
          max-width: 1350px !important;
          text-align: center !important;
          z-index: 10 !important;
          display: block !important;
          padding: 0 !important;
          margin: 0 !important;
        }

        .hero__eyebrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 8px 20px !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          background: rgba(255, 255, 255, 0.03) !important;
          border-radius: 99px !important;
          font-family: var(--font-mono) !important;
          font-size: 10px !important;
          color: rgba(255, 255, 255, 0.6) !important;
          letter-spacing: 0.15em !important;
          text-transform: uppercase !important;
          margin-bottom: 28px !important;
          line-height: 1.2 !important;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(0, 0, 0, 0.4) !important;
        }

        .hero__title {
          font-family: var(--font-head) !important;
          font-weight: 800 !important;
          font-size: clamp(30px, 4.4vw, 68px) !important;
          line-height: 1.05 !important;
          letter-spacing: -2px !important;
          color: var(--white) !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        @media (max-width: 768px) {
          .hero__title {
            font-size: clamp(30px, 9vw, 56px) !important;
            letter-spacing: -1.5px !important;
            line-height: 1.1 !important;
          }
        }

        .hero__title-line {
          display: block !important;
          white-space: nowrap !important;
          overflow: hidden !important;
          margin-bottom: 2px !important;
          padding-bottom: 0.04em !important;
        }

        .hero__word-wrap {
          display: inline-block !important;
          white-space: nowrap !important;
        }

        .hero__title-char {
          display: inline-block !important;
          opacity: 0;
          transform: translateY(120%);
          will-change: transform, opacity;
        }

        .hero__title-char.is-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition: opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out) !important;
        }

        .hero__title-char--ghost {
          color: rgba(255, 255, 255, 0.12) !important;
        }

        .hero__title-char--white {
          color: #ffffff !important;
        }

        .hero__title-char--space {
          width: 0.28em !important;
        }

        /* Gold Gradient Shimmer Animation */
        .hero__title-char--gold {
          background: linear-gradient(
            90deg,
            #C9A84C 0%,
            #E8C96A 50%,
            #C9A84C 100%
          ) !important;
          background-size: 300% auto !important;
          -webkit-background-clip: text !important;
          background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          animation: gold-shimmer-new 4s linear infinite !important;
        }

        @keyframes gold-shimmer-new {
          0% { background-position: 0% center; }
          100% { background-position: 300% center; }
        }

        .hero__sub {
          font-family: var(--font-body) !important;
          font-weight: 400 !important;
          font-size: clamp(15px, 1.6vw, 18px) !important;
          color: rgba(255, 255, 255, 0.55) !important;
          line-height: 1.65 !important;
          max-width: 580px !important;
          margin: 28px auto 0 !important;
          letter-spacing: -0.01em !important;
        }

        .hero__cta-wrapper {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          margin: 36px auto 0 !important;
          opacity: 0;
          transform: translateY(20px);
        }

        .hero__cta-wrapper.is-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition: opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out) !important;
        }

        /* Backlit White Pill button like reference */
        .hero__cta-primary {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 16px 44px !important;
          height: 52px !important;
          box-sizing: border-box !important;
          border-radius: 99px !important;
          background: #ffffff !important;
          color: #050810 !important;
          font-family: var(--font-body) !important;
          font-weight: 600 !important;
          font-size: 14.5px !important;
          border: none !important;
          cursor: pointer !important;
          box-shadow: 0 0 28px rgba(255, 255, 255, 0.45), 0 0 56px rgba(255, 255, 255, 0.2) !important;
          transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out), background 0.3s !important;
        }

        .hero__cta-primary:hover {
          background: #f4f6fa !important;
          transform: scale(1.03) translateY(-1px) !important;
          box-shadow: 0 0 36px rgba(255, 255, 255, 0.6), 0 0 72px rgba(255, 255, 255, 0.3) !important;
        }

        .hero__cta-sub-link {
          font-family: var(--font-mono) !important;
          font-size: 11px !important;
          letter-spacing: 0.1em !important;
          text-transform: uppercase !important;
          color: rgba(255, 255, 255, 0.35) !important;
          transition: color 0.3s, letter-spacing 0.3s !important;
          display: inline-block !important;
          margin-top: 18px !important;
        }

        .hero__cta-sub-link:hover {
          color: var(--gold) !important;
          letter-spacing: 0.13em !important;
        }

        /* Centered Glassmorphic Icon block on vertical WebGL light column */
        .hero__center-icon-wrap {
          position: relative !important;
          margin: 40px auto 0 !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          width: max-content !important;
          opacity: 0;
          transform: translateY(20px);
        }

        .hero__center-icon-wrap.is-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition: opacity 0.8s var(--ease-out) 0.3s, transform 0.8s var(--ease-out) 0.3s !important;
        }

        .hero__center-icon-glow {
          position: absolute !important;
          width: 90px !important;
          height: 90px !important;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.5) 0%, transparent 70%) !important;
          filter: blur(14px) !important;
          z-index: 0 !important;
          pointer-events: none !important;
        }

        .hero__center-icon {
          position: relative !important;
          z-index: 1 !important;
          width: 72px !important;
          height: 72px !important;
          border-radius: 18px !important;
          background: rgba(10, 15, 30, 0.6) !important;
          backdrop-filter: blur(16px) saturate(180%) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          color: var(--white) !important;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
          transition: transform 0.3s var(--ease-out), border-color 0.3s !important;
        }

        .hero__center-icon:hover {
          transform: translateY(-4px) !important;
          border-color: rgba(201, 168, 76, 0.4) !important;
        }

        .hero__scroll {
          position: absolute !important;
          bottom: 32px !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          z-index: 10 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          gap: 10px !important;
        }
      `}</style>

      {/* Three.js canvas layer */}
      <div className="hero__canvas">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
        >
          <HeroScene mouseRef={mouseRef} />
        </Canvas>
      </div>

      {/* Gradient mesh background */}
      <div className="hero__gradient-mesh">
        <div className="hero__gradient-orb-1" />
        <div className="hero__gradient-orb-2" />
      </div>

      {/* Content overlay */}
      <div className="hero__content">
        {/* Centered Eyebrow badge with four-point star (✧) like reference */}
        <span
          className={`hero__eyebrow${eyebrowVisible ? ' is-visible' : ''}`}
        >
          <span style={{ color: 'var(--gold)', marginRight: '8px', fontSize: '12px' }}>✧</span>
          GOVERNMENT LICENSED · CLASS B CONTRACTOR · EST. 2006
        </span>

        {/* H1 with character animation */}
        <h1 className="hero__title">
          <span className="hero__title-line">
            {line1Words.map(({ text, cls, startIdx }) => (
              <AnimatedWord
                key={text + startIdx}
                text={text}
                styleClass={`${cls}${charsVisible ? ' is-visible' : ''}`}
                startDelay={startIdx * 0.025}
                baseDelay={0}
              />
            ))}
          </span>
          <span className="hero__title-line">
            {line2Words.map(({ text, cls, startIdx }) => (
              <AnimatedWord
                key={text + startIdx}
                text={text}
                styleClass={`${cls}${charsVisible ? ' is-visible' : ''}`}
                startDelay={startIdx * 0.025}
                baseDelay={0}
              />
            ))}
          </span>
        </h1>

        {/* Centered spacious subtext */}
        <p className={`hero__sub${subVisible ? ' is-visible' : ''}`}>
          Complete electrical, networking &amp; interior infrastructure across 5
          districts of Rajasthan. Trusted by India's leading public sector banks
          since 2006.
        </p>

        {/* Centered primary action + sub action wrapper */}
        <div className={`hero__cta-wrapper${ctaVisible ? ' is-visible' : ''}`}>
          <Link
            ref={btnRef}
            to="/services"
            className="hero__cta-primary"
            data-magnetic
          >
            Explore Our Services
          </Link>
          <Link to="/clients" className="hero__cta-sub-link">
            View PSU Clients &amp; Districts &rarr;
          </Link>
        </div>

        {/* Central glassmorphic card sitting exactly along vertical light beam column */}
        <div className={`hero__center-icon-wrap${ctaVisible ? ' is-visible' : ''}`}>
          <div className="hero__center-icon-glow" />
          <div className="hero__center-icon">
            <KhushLogo size={36} variant="portal" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`hero__scroll${scrollVisible ? ' is-visible' : ''}${scrollHidden ? ' is-hidden' : ''}`}
      >
        <span className="hero__scroll-text">SCROLL TO EXPLORE</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
