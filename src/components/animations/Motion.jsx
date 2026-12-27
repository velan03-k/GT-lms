import { useEffect, useState } from 'react';
import { motion, animate, useReducedMotion } from 'motion/react';
import { Box } from '@mui/material';

export function Reveal({ children, delay = 0, y = 24, ...props }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.4, delay }} {...props}>
      {children}
    </motion.div>
  );
}

// Responsive grid whose children enter one after another.
export function StaggerGrid({ children, min = 260, gap = 2.5, sx }) {
  return (
    <Box sx={{ display: 'grid', gap, gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}px), 1fr))`, ...sx }}>
      {[children].flat(2).filter(Boolean).map((child, i) => (
        <motion.div key={child.key ?? i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.06, 0.5), duration: 0.35 }} style={{ minWidth: 0 }}>
          {child}
        </motion.div>
      ))}
    </Box>
  );
}

export function CountUp({ value, suffix = '' }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduce) { setShown(value); return undefined; }
    const controls = animate(0, value, { duration: 1.1, onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [value, reduce]);
  return <>{shown.toLocaleString()}{suffix}</>;
}

export function Blobs({ opacity = 0.45 }) {
  const blobs = [
    { c: '#7C3AED', s: 420, top: -120, left: -100 },
    { c: '#EC4899', s: 340, top: '30%', right: -120, d: '-5s' },
    { c: '#06B6D4', s: 300, bottom: -100, left: '35%', d: '-9s' },
  ];
  return (
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {blobs.map(({ c, s, d, ...pos }) => (
        <span key={c} className="blob" style={{ width: s, height: s, background: c, opacity, animationDelay: d, ...pos }} />
      ))}
    </Box>
  );
}
