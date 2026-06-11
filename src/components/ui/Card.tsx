import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
  delay?: number;
}

export function Card({ children, className = '', onClick, id, delay = 0 }: CardProps) {
  return (
    <motion.div
      id={id}
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={onClick ? { y: -4, scale: 1.01 } : { y: -4 }}
      onClick={onClick}
      className={`bg-white text-navy rounded-2xl p-6 border-l-4 border-transparent hover:border-gold hover:shadow-xl transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
export default Card;
