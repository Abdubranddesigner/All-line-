import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark'; // 'light' is for light bg (navy text), 'dark' is for dark bg (white text)
  className?: string;
}

export function Logo({ variant = 'light', className = '' }: LogoProps) {
  const isDarkBg = variant === 'dark';
  
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* CSS-only logomark: Forward pointing custom chevron */}
      <div 
        className="w-7 h-7 bg-gold flex-shrink-0"
        style={{
          clipPath: 'polygon(15% 0%, 75% 50%, 15% 100%, 35% 100%, 95% 50%, 35% 0%)'
        }}
        aria-hidden="true"
      />
      
      {/* Typography Stack */}
      <div className="flex flex-col select-none">
        <span className={`font-extrabold text-base lg:text-lg tracking-widest leading-none ${isDarkBg ? 'text-white' : 'text-navy'}`}>
          ALL LINE
        </span>
        <span className="font-semibold text-[8px] lg:text-[9px] tracking-widest uppercase text-gold mt-1.5 leading-none">
          FOREIGN EMPLOYMENT AGENCY
        </span>
      </div>
    </div>
  );
}
export default Logo;
