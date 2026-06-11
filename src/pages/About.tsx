import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Users, Eye, Target, Award, CheckCircle } from 'lucide-react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold" />,
      title: t('about.val1Title', '100% Legality & Compliance'),
      description: t('about.val1Desc', 'We follow every protocol mandated by the Ministry of Labor and Skills in Ethiopia, securing verified visa matches with official government stamps.'),
    },
    {
      icon: <Eye className="w-6 h-6 text-gold" />,
      title: t('about.val2Title', 'Absolute Transparency'),
      description: t('about.val2Desc', 'Zero hidden fees, zero unexpected deductions. All contracts are reviewed in detail in Amharic before passport placement or departures.'),
    },
    {
      icon: <Users className="w-6 h-6 text-gold" />,
      title: t('about.val3Title', 'Dignity for All Workers'),
      description: t('about.val3Desc', 'Every domestic helper, tech candidate, or construction worker is treated with respect, matching them with certified and safe housing atmospheres.'),
    },
    {
      icon: <Award className="w-6 h-6 text-gold" />,
      title: t('about.val4Title', 'Vetted Global Partners'),
      description: t('about.val4Desc', 'We do not collaborate with unverified third parties. All international agencies and employers undergo strict background audits.'),
    },
  ];

  return (
    <>
      <Helmet>
        <title>{t('nav.about')} | All Line Foreign Employment Agency</title>
        <meta 
          name="description" 
          content={t('about.metaDesc', 'We are a fully licensed Ethiopian foreign employment agency. Read our mission, core values, and transparent legal recruitment process.')} 
        />
      </Helmet>

      <main className="pt-20">
        
        {/* About Page Hero Banner */}
        <section className="bg-navy py-20 text-center relative overflow-hidden select-none">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-off-white to-transparent opacity-80" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <Badge variant="gold">{t('about.storyBadge', 'Learn Our Story')}</Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
              {t('about.title', 'About All Line Agency')}
            </h1>
            <p className="text-white/80 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t('about.sub', 'Ethiopia’s premier licensed gateway providing trusted, fully documented placement options for international careers.')}
            </p>
          </div>
        </section>

        {/* Story & Mission Split Section */}
        <section className="py-16 sm:py-24 bg-off-white" aria-label="Our founding values">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionLabel>{t('about.missionBadge', 'Our Mission')}</SectionLabel>
                <h2 className="text-3xl font-extrabold text-navy mt-4 tracking-tight">
                  {t('about.missionTitle', 'Empowering Ethiopian Talent to Shine Internationally')}
                </h2>
                <p className="text-mid text-sm sm:text-base mt-4 leading-relaxed">
                  {t('about.missionP1', "Founded with a singular vision, All Line Foreign Employment Agency’s purpose is to replace the historical confusion of overseas jobs with a secure, legal, and completely transparent process.")}
                </p>
                <p className="text-mid text-sm sm:text-base mt-3 leading-relaxed">
                  {t('about.missionP2', 'We believe that every placement is more than just a job; it is a vital lifeline for families in Ethiopia and an opportunity for verified employers to secure highly trained, passionate, and law-abiding personnel. No scams, no false listings, just direct government-verified pathways.')}
                </p>

                {/* Staggered Goals blocks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                  <div className="bg-white p-5 rounded-xl border border-light">
                    <div className="flex items-center gap-3 mb-2 text-gold">
                      <Target size={18} className="stroke-[2.5]" />
                      <h4 className="font-bold text-navy text-sm sm:text-base">{t('about.goalHeader', 'Our Goal')}</h4>
                    </div>
                    <p className="text-mid text-xs leading-relaxed">
                      {t('about.goalBody', 'To place 5,000+ workers safely in verified career tracks across 15+ destination pipelines over the next three years.')}
                    </p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-light">
                    <div className="flex items-center gap-3 mb-2 text-gold">
                      <Eye size={18} className="stroke-[2.5]" />
                      <h4 className="font-bold text-navy text-sm sm:text-base">{t('about.visionHeader', 'Our Vision')}</h4>
                    </div>
                    <p className="text-mid text-xs leading-relaxed">
                      {t('about.visionBody', 'To lead as the gold-standard agency in East Africa for ethical, legal, and life-changing foreign job placements.')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Graphic Quote container */}
              <div className="bg-navy rounded-2xl p-8 sm:p-12 text-white relative shadow-xl overflow-hidden self-stretch flex flex-col justify-between">
                <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-gold/5 rounded-full blur-[60px]" />
                
                <div>
                  <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-4">
                    {t('about.directorBadge', 'Director Statement')}
                  </span>
                  <blockquote className="text-lg sm:text-xl italic leading-relaxed text-white">
                    {t('about.directorQuote', '"When we send an applicant abroad, we represent the spirit and integrity of Ethiopia. Our commitment is simple: we never leave any applicant isolated. We stand by you from the day you interview until the day you return home safety."')}
                  </blockquote>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="font-bold text-white text-base">{t('about.directorName', '— General Director, All Line Agency')}</p>
                  <p className="text-gold text-xs font-semibold mt-1 uppercase tracking-wide">{t('about.directorCity', 'Addis Ababa, Ethiopia')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-white py-16 sm:py-24" aria-label="Our core principles">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <SectionLabel className="justify-center mb-4">{t('about.valuesBadge', 'Our Values')}</SectionLabel>
              <h2 className="text-3xl font-extrabold text-navy tracking-tight">
                {t('about.valuesTitle', 'How We Maintain Our Standard')}
              </h2>
              <p className="text-mid text-sm mt-3">
                {t('about.valuesSub', 'Our code is absolute. These core principles govern how we deal with candidates, consulates, and international partners.')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-off-white rounded-xl p-6.5 border-l-4 border-transparent hover:border-gold hover:shadow-md transition-all duration-300">
                  <div className="w-11 h-11 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                    {v.icon}
                  </div>
                  <h3 className="text-navy font-bold text-base sm:text-lg tracking-tight">
                    {v.title}
                  </h3>
                  <p className="text-mid text-xs sm:text-sm mt-2 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official License Transparency Section */}
        <section className="py-16 sm:py-20 bg-gold-pale border-t border-b border-gold/15" aria-label="Official verification credentials">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <SectionLabel className="justify-center mb-4">{t('about.licenseBadge', 'Licensing Transparency')}</SectionLabel>
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-navy tracking-tight">
              {t('about.licenseTitle', 'Fully Registered with the Ethiopian Ministry of Labor & Skills')}
            </h2>
            <p className="text-mid text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed font-semibold">
              {t('about.licenseSub', 'Under Ethiopian Civil Legislation, foreign recruitment placements must only be handled through fully licensed agencies. All Line holds official registered license permits.')}
            </p>

            <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto mt-8 shadow-sm border border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
              <div>
                <p className="text-gold text-xs font-bold uppercase tracking-widest">{t('about.licenseStatusBadge', 'Office License Status')}</p>
                <h4 className="text-navy font-extrabold text-lg sm:text-xl tracking-tight mt-1">{t('about.licenseStatus', 'Status: Active & Certified')}</h4>
                <p className="text-mid text-xs sm:text-sm mt-2 leading-relaxed">
                  {t('about.licenseDesc', 'Our original physical license is proudly mounted on the wall of our Addis Ababa headquarters. We welcome any applicant to examine our legal certification codes, registration details, or consult with our compliance team in person before signing contracts.')}
                </p>
              </div>

              {/* Verified Sticker stamp */}
              <div className="bg-green-500/10 text-green-700 rounded-xl px-5 py-4 border border-green-500/20 text-center flex-shrink-0">
                <CheckCircle className="mx-auto text-green-600 mb-2" size={28} />
                <span className="font-extrabold text-xs sm:text-sm block uppercase tracking-wider">{t('about.verifiedLegal', 'Verified Legal')}</span>
                <span className="text-[10px] block opacity-85 mt-0.5">{t('about.govtCompliant', 'Ethiopian Govt. Compliant')}</span>
              </div>
            </div>

            {/* Verification manual instructions */}
            <p className="text-mid text-xs mt-6 leading-relaxed max-w-lg mx-auto">
              {t('about.licenseContact', 'Want to verify us? Drop by our office at kirkos sub-city or correspond directly at our email alllineforeignemploymentagency@gmail.com for legal details and verify codes.')}
            </p>
          </div>
        </section>

        {/* Quick CTA bottom fold */}
        <section className="py-16 text-center bg-navy" aria-label="Start application link">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {t('about.ctaTitle', "Let's Co-create Your Future Career")}
            </h2>
            <p className="text-white/70 text-sm mt-3 leading-relaxed max-w-md mx-auto">
              {t('about.ctaSub', 'Apply online today and let our counsel team match you with official legal employers abroad.')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/apply">
                <button className="bg-gold hover:bg-gold-light text-white px-8 py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase cursor-pointer transition-colors active:scale-95 duration-200">
                  {t('common.applyNow', 'Apply Online Now')}
                </button>
              </Link>
              <Link to="/contact">
                <button className="border border-white/30 text-white px-8 py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase hover:bg-white/10 cursor-pointer transition-all active:scale-95 duration-200">
                  {t('about.talkBtn', 'Talk In-Person')}
                </button>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}

// Internal Mini badge for semantic safety
function Badge({ variant = 'gold', children }: { variant?: 'gold'; children: React.ReactNode }) {
  return (
    <span className="inline-flex bg-gold/20 text-gold rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider">
      {children}
    </span>
  );
}

export default About;
