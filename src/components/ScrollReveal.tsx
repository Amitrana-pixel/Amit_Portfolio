import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type Direction = 'left' | 'right' | 'up' | 'zoom';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
}

const OFFSETS: Record<Direction, { x: number; y: number; rotate: number; scale: number }> = {
  left: { x: -85, y: 18, rotate: -2.5, scale: 0.96 },
  right: { x: 85, y: 18, rotate: 2.5, scale: 0.96 },
  up: { x: 0, y: 55, rotate: 0, scale: 0.95 },
  zoom: { x: 0, y: 24, rotate: 0, scale: 0.88 },
};

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const from = OFFSETS[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x: from.x, y: from.y, rotate: from.rotate, scale: from.scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        type: 'spring',
        stiffness: 95,
        damping: 18,
        mass: 0.85,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}