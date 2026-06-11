import React from 'react';
import { motion } from 'motion/react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'gold' | 'green' | 'outline';
}

export function Badge({ children, className = '', variant = 'gold' }: BadgeProps) {
  const styles = {
    gold: "bg-gold/15 text-gold border border-gold/20",
    green: "bg-green-500/15 text-green-600 dark:text-green-300 border border-green-500/20",
    outline: "border border-navy/20 text-navy/70",
  };

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${styles[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );
}
export default Badge;
