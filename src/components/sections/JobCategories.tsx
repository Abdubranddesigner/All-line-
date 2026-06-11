import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionLabel } from '../ui/SectionLabel';
import { useLanguage } from '../../context/LanguageContext';

export function JobCategories() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const categories = [
    { key: 'c1', label: 'Domestic Worker', emoji: '🏠' },
    { key: 'c2', label: 'Construction', emoji: '🏗' },
    { key: 'c3', label: 'Factory / Manufacturing', emoji: '🏭' },
    { key: 'c4', label: 'Hospitality', emoji: '🍽' },
    { key: 'c5', label: 'Healthcare Support', emoji: '💊' },
    { key: 'c6', label: 'Agriculture', emoji: '🌾' },
    { key: 'c7', label: 'Security', emoji: '🛡' },
    { key: 'c8', label: 'Technical & Skilled', emoji: '🔧' },
  ];

  const handlePillClick = (categoryLabel: string) => {
    navigate(`/apply?category=${encodeURIComponent(categoryLabel)}`);
  };

  return (
    <section 
      className="bg-gold-pale py-16 sm:py-20 relative border-t border-b border-gold/10"
      aria-label="Job categories directory section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header segment */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <SectionLabel className="justify-center mb-4">{t('nav.destinations')}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {t('categories.title')}
          </h2>
          <p className="text-mid text-xs sm:text-sm mt-3 leading-relaxed font-normal">
            {t('categories.sub')}
          </p>
        </div>

        {/* Categories Pills Row Grid */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-5xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => handlePillClick(cat.label)}
              className="bg-white text-navy font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-sm border border-navy/5 hover:bg-navy hover:text-white hover:border-navy hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-3 select-none"
            >
              <span className="text-lg md:text-xl" role="img" aria-label={cat.label}>
                {cat.emoji}
              </span>
              <span>{t(`categories.${cat.key}`, cat.label)}</span>
            </button>
          ))}
        </div>

        {/* Helpful Footnote */}
        <p className="text-mid text-center text-xs sm:text-sm mt-10 max-w-xl mx-auto leading-relaxed font-medium">
          {t('categories.footnote', 'Not sure which category fits you? Our team will help you identify the right match during your free consultation.')}
        </p>

      </div>
    </section>
  );
}
export default JobCategories;
