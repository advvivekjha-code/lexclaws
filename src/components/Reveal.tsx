import React from 'react';
import { motion } from 'motion/react';

// Fades content up once as it scrolls into view. Do not wrap popups in it: a
// transformed parent breaks position: fixed.
export default function Reveal({ children, delay = 0, className }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  key?: React.Key;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
