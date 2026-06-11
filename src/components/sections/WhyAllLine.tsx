import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function WhyAllLine() {
  const { t } = useLanguage();

  const differentiators = [
    t('why.diff1', 'The widest country network of any Ethiopian agency — 15+ destinations'),
    t('why.diff2', 'Verified employer contracts — we never place without written agreement'),
    t('why.diff3', 'Fully Amharic-speaking advisory team'),
    t('why.diff4', 'No placement fee deducted from your abroad salary'),
    t('why.diff5', 'We handle the process from Day 1 to Day 1 abroad with honesty'),
  ];

  return (
    <section 
      className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]"
      aria-label="Value proposition comparison segment"
    >
      
      {/* LEFT PANEL: Distinct structural differences (Dark Theme) */}
      <div className="bg-navy p-8 sm:p-16 lg:p-20 flex flex-col justify-center select-none relative overflow-hidden">
        {/* Subtle decorative gold circle background layer */}
        <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-gold/5 rounded-full blur-[40px] z-0 pointer-events-none" />
        
        <div className="relative z-10">
          <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-4">
            {t('why.badgeLeft', 'Safety & Standards')}
          </span>
          <h2 className="text-2xl sm:text-3.5xl font-extrabold text-white tracking-tight leading-tight">
            {t('why.title')}
          </h2>
          
          <div className="mt-8 space-y-6">
            {differentiators.map((diff, index) => (
              <div key={index} className="flex gap-4.5 items-start">
                <div className="bg-gold text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 shadow-md">
                  <Check size={14} className="stroke-[3]" />
                </div>
                <p className="text-white/85 text-xs sm:text-sm font-medium leading-relaxed">
                  {diff}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Purpose Driven Vision Statement (Light Theme) */}
      <div className="bg-off-white p-8 sm:p-16 lg:p-20 flex flex-col justify-center select-none relative overflow-hidden">
        <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-4">
          {t('why.badgeRight', 'Core Commitment')}
        </span>
        <h3 className="text-navy text-xl sm:text-2xl font-bold tracking-tight">
          {t('why.promiseHeader', 'The All Line Promise')}
        </h3>

        {/* Thick golden-left border quote style */}
        <div className="border-l-4 border-gold pl-6 mt-6 max-w-xl">
          <blockquote className="text-navy font-semibold text-base sm:text-lg leading-relaxed italic">
            {t('why.promiseQuote', '"Every line we draw is a path for someone\'s future. We don\'t stop until you arrive safely, legally, and fully supported."')}
          </blockquote>
          <cite className="block text-gold text-xs sm:text-sm font-bold tracking-wider mt-4 not-italic uppercase">
            {t('why.promiseCite', '— All Line Team')}
          </cite>
        </div>

        {/* Desktop Divider line */}
        <div className="w-full h-px bg-navy/10 mt-10" aria-hidden="true" />

        {/* Read About Us CTA link block */}
        <div className="mt-8">
          <Link 
            to="/about" 
            className="text-navy font-bold text-sm sm:text-base inline-flex items-center gap-2 group hover:text-gold transition-colors duration-200"
          >
            {t('why.aboutCTA', 'Read About Us')} 
            <span className="group-hover:translate-x-1.5 transition-transform text-gold text-lg leading-none font-light">
              →
            </span>
          </Link>
        </div>
      </div>

    </section>
  );
}
export default WhyAllLine;
