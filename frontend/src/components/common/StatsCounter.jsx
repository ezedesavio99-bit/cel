import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const parseTarget = (raw) => {
  // Returns numeric target + prefix/suffix to re-render around the number.
  const match = String(raw).match(/([+±−]?)(\d+(?:\.\d+)?)(.*)/);
  if (!match) return { prefix: '', num: 0, suffix: raw };
  return { prefix: match[1] || '', num: parseFloat(match[2]), suffix: match[3] || '' };
};

export const StatNumber = ({ value, duration = 1.4 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [shown, setShown] = useState(0);
  const { prefix, num, suffix } = parseTarget(value);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = (now - start) / 1000;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(num * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, num, duration]);

  const isInteger = Number.isInteger(num);
  const display = isInteger ? Math.round(shown).toLocaleString('es-AR') : shown.toFixed(1);

  return (
    <motion.span
      ref={ref}
      className="font-display font-semibold tabular-nums"
    >
      {prefix}{display}{suffix}
    </motion.span>
  );
};
