import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function CTABanner() {
  const { t } = useLanguage();

  return (
    <section 
      className="bg-gold py-16 sm:py-20 text-center relative pointer-events-auto"
      aria-label="Candidacy onboarding trigger banner"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Dynamic header stack */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {t('cta.title', 'Every Line Leads to Your Opportunity')}
        </h2>
        
        {/* Supporting description text */}
        <p className="text-white/90 font-medium text-base sm:text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
          {t('cta.sub', 'Over 1,000 Ethiopian workers have started their international careers through All Line. Your direct path to a secure, verified future starts with one call.')}
        </p>

        {/* Dynamic Multi-route Conversion CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Link to="/apply" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-navy hover:bg-navy-dark text-white px-10 py-4.5 rounded-xl font-bold text-base sm:text-lg uppercase tracking-wide transition-all duration-300 shadow-lg cursor-pointer outline-none transform active:scale-95">
              {t('common.applyNow', 'Apply Today')}
            </button>
          </Link>
          
          <a 
            href="https://wa.me/251705446628" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto block"
          >
            <button className="w-full bg-white/15 hover:bg-white/25 text-white border border-white/40 px-10 py-4.5 rounded-xl font-bold text-base sm:text-lg uppercase tracking-wide transition-all duration-300 cursor-pointer outline-none transform active:scale-95">
              {t('footer.whatsappUs', 'WhatsApp Us Now')}
            </button>
          </a>
        </div>

      </div>
    </section>
  );
}
export default CTABanner;
