import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { useLanguage } from '../../context/LanguageContext';

interface CountryItem {
  name: string;
  flag: string;
  region: 'Gulf' | 'Asia' | 'Other';
  status: 'Hiring Now' | 'Available';
}

export function Destinations() {
  const [activeTab, setActiveTab] = useState<'All' | 'Gulf' | 'Asia'>('All');
  const navigate = useNavigate();
  const { t } = useLanguage();

  const countries: CountryItem[] = [
    // Gulf Region
    { name: 'Saudi Arabia', flag: '🇸🇦', region: 'Gulf', status: 'Hiring Now' },
    { name: 'UAE', flag: '🇦🇪', region: 'Gulf', status: 'Hiring Now' },
    { name: 'Qatar', flag: '🇶🇦', region: 'Gulf', status: 'Hiring Now' },
    { name: 'Kuwait', flag: '🇰🇼', region: 'Gulf', status: 'Available' },
    { name: 'Bahrain', flag: '🇧🇭', region: 'Gulf', status: 'Available' },
    { name: 'Oman', flag: '🇴🇲', region: 'Gulf', status: 'Hiring Now' },
    { name: 'Jordan', flag: '🇯🇴', region: 'Gulf', status: 'Available' },
    // Asia
    { name: 'South Korea', flag: '🇰🇷', region: 'Asia', status: 'Available' },
    { name: 'Malaysia', flag: '🇲🇾', region: 'Asia', status: 'Hiring Now' },
    { name: 'Singapore', flag: '🇸🇬', region: 'Asia', status: 'Available' },
    // Others
    { name: 'Lebanon', flag: '🇱🇧', region: 'Other', status: 'Available' },
    { name: 'Cyprus', flag: '🇨🇾', region: 'Other', status: 'Hiring Now' },
    { name: 'Israel', flag: '🇮🇱', region: 'Other', status: 'Available' },
    { name: 'Libya', flag: '🇱🇾', region: 'Other', status: 'Available' },
    { name: 'Sudan', flag: '🇸🇩', region: 'Other', status: 'Available' },
  ];

  // Filter countries according to active tab selection
  const filteredCountries = countries.filter((country) => {
    if (activeTab === 'All') return true;
    return country.region === activeTab;
  });

  const handleCardClick = (countryName: string) => {
    // Navigate straight to applications, pre-populating with selected country
    navigate(`/apply?destination=${encodeURIComponent(countryName)}`);
  };

  // Helper to translate country names
  const translateCountry = (name: string) => {
    const key = `countries.${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    return t(key, name);
  };

  return (
    <section 
      className="bg-navy py-20 sm:py-24 relative overflow-hidden"
      aria-label="International employment destinations segment"
    >
      {/* Visual Ambient styling */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 bg-gold/5 rounded-full blur-[100px] z-0 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-100px] w-96 h-96 bg-gold/3 rounded-full blur-[120px] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Segment Typography block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="text-left max-w-2xl">
            <SectionLabel>{t('nav.destinations')}</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
              {t('destinations.title')}
            </h2>
            <p className="text-white/70 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
              {t('destinations.sub')}
            </p>
          </div>

          {/* Filter Navigation Tabs */}
          <div className="flex bg-white/5 backdrop-blur-sm self-start pointer-events-auto p-1 rounded-xl border border-white/10 flex-shrink-0">
            {(['All', 'Gulf', 'Asia'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 cursor-pointer ${
                  (activeTab === tab) 
                    ? 'bg-gold text-white shadow-md' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab === 'Gulf' ? t('destinations.gulf') : tab === 'Asia' ? t('destinations.asia') : t('destinations.all')}
              </button>
            ))}
          </div>
        </div>

        {/* Countries Grid Segment */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4.5"
        >
          <AnimatePresence mode="popLayout">
            {filteredCountries.map((country) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                onClick={() => handleCardClick(country.name)}
                key={country.name}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-5 text-center flex flex-col items-center justify-between border border-white/5 hover:bg-gold/15 hover:border-gold/40 cursor-pointer transition-all duration-300 relative group"
              >
                <div>
                  {/* Flag Emoji Icon */}
                  <span className="text-4xl block group-hover:scale-110 transition-transform duration-300 select-none">
                    {country.flag}
                  </span>
                  
                  {/* Country Name */}
                  <p className="text-white font-bold text-sm tracking-tight mt-3">
                    {translateCountry(country.name)}
                  </p>
                </div>

                {/* Status Badge */}
                <span 
                  className={`inline-block text-[10px] uppercase tracking-wider font-bold rounded-full px-3 py-1 mt-3.5 select-none ${
                    country.status === 'Hiring Now'
                      ? 'bg-green-500/15 text-green-300 border border-green-500/20'
                      : 'bg-white/10 text-white/60'
                  }`}
                >
                  {country.status === 'Hiring Now' ? t('destinations.hiringNow', 'Hiring Now') : t('destinations.available', 'Available')}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Global Catalog Button */}
        <div className="text-center mt-12 sm:mt-16">
          <button 
            onClick={() => navigate('/destinations')}
            className="border border-gold text-gold px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gold hover:text-white cursor-pointer transition-all active:scale-95 duration-200 outline-none"
          >
            {t('destinations.cta', 'Explore All Destinations →')}
          </button>
        </div>

      </div>
    </section>
  );
}
export default Destinations;
