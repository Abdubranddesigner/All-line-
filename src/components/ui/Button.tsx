import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline-white' | 'navy';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const baseStyle = "px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer outline-none focus:ring-2 focus:ring-gold/50";
  
  const variants = {
    primary: "bg-gold text-white hover:bg-gold-light rounded-xl shadow-sm",
    secondary: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
    'outline-white': "border-2 border-white/30 text-white hover:bg-white/10 rounded-xl",
    navy: "bg-navy text-white hover:bg-navy-dark rounded-xl shadow-sm",
  };

  const selectedClass = variants[variant] || variants.primary;

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${selectedClass} ${className}`}
      {...props as any}
    >
      {children}
    </motion.button>
  );
}
export default Button;
