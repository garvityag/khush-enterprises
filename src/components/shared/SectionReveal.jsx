import { motion } from 'framer-motion';

/**
 * Reusable scroll-reveal wrapper.
 *
 * Uses Framer Motion's IntersectionObserver-based `whileInView`, which is
 * decoupled from the scroll mechanism and therefore plays nicely with Lenis.
 *
 * Props:
 *   direction  'up' | 'down' | 'left' | 'right'   (default 'up')
 *   delay      number (seconds)
 *   distance   px offset to travel              (default 40)
 *   as         element / motion tag             (default 'div')
 */
const OFFSETS = {
  up: { x: 0, y: 40 },
  down: { x: 0, y: -40 },
  left: { x: 60, y: 0 },
  right: { x: -60, y: 0 },
};

export default function SectionReveal({
  children,
  direction = 'up',
  delay = 0,
  distance,
  className,
  as = 'div',
  ...rest
}) {
  const base = OFFSETS[direction] ?? OFFSETS.up;
  const from = distance
    ? {
        x: base.x === 0 ? 0 : Math.sign(base.x) * distance,
        y: base.y === 0 ? 0 : Math.sign(base.y) * distance,
      }
    : base;

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
