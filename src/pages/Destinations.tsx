import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { Search, Globe, ChevronRight, CheckSquare, Award } from 'lucide-react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useLanguage } from '../context/LanguageContext';

interface DetailedCountry {
  name: string;
  flag: string;
  region: 'Gulf Region' | 'Asia' | 'Europe & Other';
  averageSalary: string;
  contractYears: string;
  requirements: string[];
  status: 'Open Placement' | 'Limited Vacancies' | 'Available' | 'Hiring Now';
}

export function Destinations() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'Gulf Region' | 'Asia' | 'Europe & Other'>('All');
  const navigate = useNavigate();
  const { t } = useLanguage();

  const translateCountry = (name: string) => {
    const key = `countries.${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    return t(key, name);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fullDestinations: DetailedCountry[] = [
    {
      name: 'Saudi Arabia',
      flag: '🇸🇦',
      region: 'Gulf Region',
      averageSalary: '1,000 - 1,500 SAR',
      contractYears: '2 Years (Renewable)',
      requirements: ['Passport (Valid Min 1 Year)', 'Medical Assessment (Gamca Certified)', 'Police Clearance Paperwork', 'Language Orientation Attendance'],
      status: 'Hiring Now',
    },
    {
      name: 'UAE (United Arab Emirates)',
      flag: '🇦🇪',
      region: 'Gulf Region',
      averageSalary: '1,200 - 2,000 AED',
      contractYears: '2 Years (Renewable)',
      requirements: ['Valid Passport', 'Full Medical Clearance', 'Biometric Register Fingerprint', 'Basic English/Arabic Orientation'],
      status: 'Hiring Now',
    },
    {
      name: 'Qatar',
      flag: '🇶🇦',
      region: 'Gulf Region',
      averageSalary: '1,100 - 1,800 QAR',
      contractYears: '2 Years (Renewable)',
      requirements: ['Valid Passport', 'Approved Medical Exam', 'Police Clearance Paperwork', 'Training Orientation Course'],
      status: 'Hiring Now',
    },
    {
      name: 'Kuwait',
      flag: '🇰🇼',
      region: 'Gulf Region',
      averageSalary: '100 - 150 KWD',
      contractYears: '2 Years (Renewable)',
      requirements: ['Valid Passport', 'Gamca Medical Exam', 'Fingerprint Clearance', 'Pre-departure Training Certificate'],
      status: 'Available',
    },
    {
      name: 'Bahrain',
      flag: '🇧🇭',
      region: 'Gulf Region',
      averageSalary: '130 - 200 BHD',
      contractYears: '2 Years',
      requirements: ['Valid Passport', 'Full Diagnostic Medicals', 'No Criminal Convictions Certificate', 'Contract Consent forms'],
      status: 'Available',
    },
    {
      name: 'Oman',
      flag: '🇴🇲',
      region: 'Gulf Region',
      averageSalary: '120 - 180 OMR',
      contractYears: '2 Years (Renewable)',
      requirements: ['Valid Passport', 'Standard Medical Check', 'Police Record Certificate', 'Amharic Review Check'],
      status: 'Hiring Now',
    },
    {
      name: 'Jordan',
      flag: '🇯🇴',
      region: 'Gulf Region',
      averageSalary: '250 - 350 JOD',
      contractYears: '2 Years',
      requirements: ['Passport (Valid Min 12 Months)', 'Local Clinic Medical Stamp', 'Consular Biometrics Entry', 'Legal Guardians Consent ID'],
      status: 'Open Placement',
    },
    {
      name: 'South Korea',
      flag: '🇰🇷',
      region: 'Asia',
      averageSalary: '1,800,000 - 2,200,000 KRW',
      contractYears: '3 Years (Extendable)',
      requirements: ['Minimum EPS-TOPIK Pass Card', 'Advanced General Medicals', 'High School Diploma Stamped', 'Full Criminal Clearance Register'],
      status: 'Available',
    },
    {
      name: 'Malaysia',
      flag: '🇲🇾',
      region: 'Asia',
      averageSalary: '1,500 - 2,200 MYR',
      contractYears: '2 Years (Renewable)',
      requirements: ['Valid Passport', 'Government FOMEMA Medical Certificate', 'Basic English Skills', 'Pre-Departure Briefing Sign'],
      status: 'Hiring Now',
    },
    {
      name: 'Singapore',
      flag: '🇸🇬',
      region: 'Asia',
      averageSalary: '600 - 900 SGD',
      contractYears: '2 Years (Renewable)',
      requirements: ['Passport Copy', 'Strict Medical Panel Clearance', 'English Fluency Verification', 'Post-Arrival Settlement Course'],
      status: 'Limited Vacancies',
    },
    {
      name: 'Cyprus',
      flag: '🇨🇾',
      region: 'Europe & Other',
      averageSalary: '450 - 650 EUR',
      contractYears: '4 Years Max Standard',
      requirements: ['Valid Passport', 'Double-panel Medical Certification', 'Embassy Visa Authentication', 'SLA Contract Review Sheet'],
      status: 'Hiring Now',
    },
    {
      name: 'Lebanon',
      flag: '🇱🇧',
      region: 'Europe & Other',
      averageSalary: '300 - 450 USD',
      contractYears: '2 Years',
      requirements: ['Valid Passport', 'Basic Medical Clearance Stamp', 'Legal Contract Consent', 'Pre-flight Orientation Lesson'],
      status: 'Available',
    },
    {
      name: 'Israel',
      flag: '🇮🇱',
      region: 'Europe & Other',
      averageSalary: '5,000 - 6,500 ILS',
      contractYears: '2 Years Standard',
      requirements: ['Passport Copy', 'Bilateral Agreement Entry Stamps', 'Special Medical Certificate', 'Clean Record Fingerprint Proof'],
      status: 'Available',
    },
    {
      name: 'Libya',
      flag: '🇱🇾',
      region: 'Europe & Other',
      averageSalary: '350 - 550 USD',
      contractYears: '2 Years (Renewable)',
      requirements: ['Valid Passport', 'Physical Fit Stamp', 'Ministry Visa Clearance Ticket', 'Contract Verification Guard'],
      status: 'Available',
    },
    {
      name: 'Sudan',
      flag: '🇸🇩',
      region: 'Europe & Other',
      averageSalary: '300 - 400 USD',
      contractYears: '1 - 2 Years',
      requirements: ['Valid Passport', 'Yellow Fever Vaccination Copy', 'Health Clearance Sticker', 'Embassy Document Stamps'],
      status: 'Available',
    },
  ];

  // Filter countries according to search term and region category
  const filteredDestinations = fullDestinations.filter((dest) => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const handleApplyClick = (countryName: string) => {
    navigate(`/apply?destination=${encodeURIComponent(countryName)}`);
  };

  return (
    <>
      <Helmet>
        <title>{t('nav.destinations')} | All Line Foreign Employment Agency</title>
        <meta 
          name="description" 
          content={t('destinations.sub')} 
        />
      </Helmet>

      <main className="pt-20">
        
        {/* Page title Jumbotron block */}
        <section className="bg-navy py-20 text-center relative overflow-hidden select-none">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-off-white to-transparent opacity-80" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <span className="inline-flex bg-gold/25 text-gold rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider mb-2">
              {t('nav.destinations')}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
              {t('destinations.title')}
            </h1>
            <p className="text-white/80 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t('destinations.sub')}
            </p>
          </div>
        </section>

        {/* Dynamic filter panel section */}
        <section className="py-12 bg-off-white" aria-label="Filters and destination directory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Filter controls wrapper */}
            <div className="bg-white rounded-2xl p-6 shadow-xs border border-light flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
              
              {/* Search input field */}
              <div className="relative w-full md:max-w-sm">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-navy/40" />
                <input
                  type="text"
                  placeholder={t('destinations.searchPlaceholder', 'Search countries (e.g. UAE)')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm border border-transparent focus:bg-white focus:border-gold/40 focus:ring-2 focus:ring-gold/30 outline-none transition-all placeholder-navy/40"
                />
              </div>

              {/* Advanced Region selector buttons */}
              <div className="flex flex-wrap items-center justify-start gap-2 self-stretch md:self-auto">
                {([ 'All', 'Gulf Region', 'Asia', 'Europe & Other' ] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setSelectedRegion(r)}
                    className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      selectedRegion === r
                        ? 'bg-gold text-white shadow-sm'
                        : 'bg-light text-navy/70 hover:bg-gold/10 hover:text-gold'
                    }`}
                  >
                    {r === 'All' ? t('destinations.all', 'All') : r === 'Gulf Region' ? t('destinations.gulf', 'Gulf Region') : r === 'Asia' ? t('destinations.asia', 'Asia') : t('destinations.other', 'Europe & Other')}
                  </button>
                ))}
              </div>

            </div>

            {/* List results block */}
            {filteredDestinations.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-light flex flex-col items-center">
                <Globe size={48} className="text-navy/20 mb-4 animate-spin-slow" />
                <h3 className="text-lg font-bold text-navy">{t('destinations.noMatch', 'No Destinations Match Your Filter')}</h3>
                <p className="text-mid text-xs max-w-sm mt-2 font-medium">
                  {t('destinations.noMatchDesc', 'Try typing another country name or resetting region boundaries.')}
                </p>
                <button 
                  onClick={() => { setSearchTerm(''); setSelectedRegion('All'); }}
                  className="mt-6 bg-gold text-white px-5 py-2 rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-gold-light cursor-pointer"
                >
                  {t('destinations.reset', 'Reset Filtering Parameters')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDestinations.map((dest) => (
                  <div 
                    key={dest.name}
                    className="bg-white rounded-2xl p-6.5 sm:p-8 shadow-sm border border-light hover:border-gold hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Flag and Region heading */}
                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-light select-none">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl" role="img" aria-label={dest.name}>{dest.flag}</span>
                          <div>
                            <h3 className="font-extrabold text-navy text-base sm:text-lg tracking-tight select-text">
                              {translateCountry(dest.name)}
                            </h3>
                            <span className="text-[10px] uppercase font-bold text-gold tracking-widest">
                              {dest.region === 'Gulf Region' ? t('destinations.gulf') : dest.region === 'Asia' ? t('destinations.asia') : t('destinations.other')}
                            </span>
                          </div>
                        </div>

                        {/* Status Stamp */}
                        <span className="bg-gold-pale text-gold font-bold text-[9px] uppercase tracking-wider rounded-full px-2.5 py-1">
                          {dest.status === 'Hiring Now' ? t('destinations.hiringNow', 'Hiring Now') : dest.status === 'Available' ? t('destinations.available', 'Available') : dest.status === 'Open Placement' ? t('destinations.openPlacement', 'Open Placement') : t('destinations.limited', dest.status)}
                        </span>
                      </div>

                      {/* Salary and Contract Parameters */}
                      <div className="grid grid-cols-2 gap-4 mt-4 bg-off-white rounded-xl p-4 select-none">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-navy/40 font-bold mb-1">{t('destinations.salaryLabel', 'Standard Salary')}</p>
                          <p className="text-navy font-extrabold text-xs sm:text-sm tracking-tight">{dest.averageSalary}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-navy/40 font-bold mb-1">{t('destinations.visaLabel', 'Visa Duration')}</p>
                          <p className="text-navy font-bold text-xs sm:text-sm tracking-tight">{dest.contractYears}</p>
                        </div>
                      </div>

                      {/* Requirements Checklist */}
                      <div className="mt-6">
                        <h4 className="text-navy font-bold text-xs sm:text-sm uppercase tracking-wide mb-3 flex items-center gap-2 select-none">
                          <CheckSquare size={16} className="text-gold" />
                          {t('destinations.checklist', 'Mandatory Checklist')}
                        </h4>
                        <ul className="space-y-2">
                          {dest.requirements.map((req, index) => (
                            <li key={index} className="flex gap-2.5 items-start text-xs text-mid leading-relaxed font-medium">
                              <span className="text-gold font-bold select-none">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Direct Applications Button */}
                    <div className="mt-8 pt-5 border-t border-light flex items-center justify-between">
                      <span className="text-mid text-xs font-semibold select-none flex items-center gap-1.5 text-navy/70">
                        <Award size={14} className="text-gold" />
                        {t('destinations.guar', 'Legal Contract Guaranteed')}
                      </span>
                      <button
                        onClick={() => handleApplyClick(dest.name)}
                        className="bg-gold text-white hover:bg-gold-light text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all outline-none"
                      >
                        {t('nav.apply', 'Apply Here')} <ChevronRight size={14} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        </section>

        {/* Global Regulatory section */}
        <section className="bg-navy py-16 text-center select-none" aria-label="Consular processing notice">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              {t('common.processingHeader', 'Aviation & Consular Clearances Handled')}
            </h2>
            <p className="text-white/70 text-xs sm:text-sm mt-3 leading-relaxed max-w-xl mx-auto">
              {t('common.processingDesc', 'Our documentation teams hold direct conduits with the Ministry and embassies in Addis Ababa. We coordinate airport transfers so your transition is clean.')}
            </p>
            <button
              onClick={() => navigate('/apply')}
              className="mt-8 bg-gold hover:bg-gold-light text-white px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest cursor-pointer outline-none transition-colors transform active:scale-95"
            >
              {t('common.applyBtn', 'Start General Application')}
            </button>
          </div>
        </section>

      </main>
    </>
  );

}
export default Destinations;
