import React from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="w-6.5 h-0.5 bg-gold rounded-full inline-block"></span>
      <span className="text-gold text-xs font-bold uppercase tracking-widest leading-none">
        {children}
      </span>
    </div>
  );
}
export default SectionLabel;
