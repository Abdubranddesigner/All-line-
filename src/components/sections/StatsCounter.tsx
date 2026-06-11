import React from 'react';
import { useCountUp } from '../../hooks/useCountUp';

interface StatItemProps {
  endValue: number;
  suffix: string;
  label: string;
}

function StatItem({ endValue, suffix, label }: StatItemProps) {
  const [count, setRef] = useCountUp(endValue, 1500);

  return (
    <div 
      ref={setRef as any}
      className="flex flex-col items-center justify-center text-center px-4 py-8 select-none"
    >
      <div className="text-gold text-5xl sm:text-6xl font-extrabold tracking-tight leading-none">
        {count}
        <span>{suffix}</span>
      </div>
      <p className="text-white/70 text-xxs sm:text-xs font-bold uppercase tracking-widest mt-4 max-w-[240px] leading-relaxed mx-auto">
        {label}
      </p>
    </div>
  );
}

export function StatsCounter() {
  const stats = [
    { endValue: 1000, suffix: '+', label: 'Workers Successfully Placed' },
    { endValue: 15, suffix: '+', label: 'Destination Countries' },
    { endValue: 8, suffix: '', label: 'Job Categories Available' },
    { endValue: 100, suffix: '%', label: 'Legal Documentation SLA' },
  ];

  return (
    <section 
      className="bg-navy py-16 sm:py-20 border-y border-white/5 relative"
      aria-label="Agency placement metrics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 relative">
          {stats.map((stat, idx) => (
            <React.Fragment key={idx}>
              <StatItem 
                endValue={stat.endValue}
                suffix={stat.suffix}
                label={stat.label}
              />
              {/* Vertical divider line for desktop */}
              {idx < stats.length - 1 && (
                <div 
                  className="hidden lg:block absolute w-px h-16 bg-gold/15"
                  style={{ left: `${(idx + 1) * 25}%`, top: '50%', transform: 'translateY(-50%)' }}
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
export default StatsCounter;
