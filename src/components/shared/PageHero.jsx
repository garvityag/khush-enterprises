import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './PageHero.css';

/**
 * Shared hero banner for inner pages.
 * Props: title, breadcrumb, subtitle (optional)
 */
export default function PageHero({ title, breadcrumb, subtitle }) {
  return (
    <header className="page-hero">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="page-hero__inner">
        <motion.nav
          className="page-hero__breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link to="/">Home</Link>
          <span className="page-hero__sep">/</span>
          <span>{breadcrumb}</span>
        </motion.nav>

        <motion.h1
          className="page-hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            className="page-hero__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          className="page-hero__line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </header>
  );
}
