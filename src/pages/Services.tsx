import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  MessageCircle, 
  ShieldCheck, 
  FileText, 
  Scale, 
  GraduationCap, 
  Plane, 
  HeartHandshake,
  DollarSign,
  UserCheck
} from 'lucide-react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useLanguage } from '../context/LanguageContext';

export function Services() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fullServices = [
    {
      icon: <Briefcase className="w-8 h-8 text-gold" />,
      title: t('services.s1Title', 'Job Placement & Matching'),
      summary: t('services.s1Summary', 'Custom profile alignment with international companies matching your personal skillset level.'),
      info: t('services.s1Info', 'Our specialized recruiting algorithms and consultants evaluate individual work backgrounds, language levels, and geographical desires. We match candidates exclusively with legal positions in hotels, manufacturing plants, construction zones, or certified household structures.')
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-gold" />,
      title: t('services.s2Title', 'Candidate Consultation'),
      summary: t('services.s2Summary', 'Private, comprehensive, face-to-face counsel sessions held in Amharic.'),
      info: t('services.s2Info', 'Any worker can visit our Addis Ababa headquarters for a completely free assessment. We sit down with you to outline the living standards in different countries (e.g., UAE, Qatar, Kuwait), expected average monthly wages, security rules, and provide direct feedback on your eligibility.')
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-gold" />,
      title: t('services.s3Title', 'Employer Verification'),
      summary: t('services.s3Summary', 'Strict security audits on overseas business registries and safety registries.'),
      info: t('services.s3Info', 'We never send an Ethiopian citizen to an unchecked work environment. Our overseas field agents visit host employers to inspect living housing quarters, access to healthcare clinics, nutritional provisions, relative security baselines, and verify licensing compliance.')
    },
    {
      icon: <FileText className="w-8 h-8 text-gold" />,
      title: t('services.s4Title', 'Document Processing'),
      summary: t('services.s4Summary', 'Full administrative support filing visas, passports, and medical certificates.'),
      info: t('services.s4Info', 'Our operations team handles the complexity of legal administration. We guide you to secure police clearance records, mandatory medical files from approved clinics, biometric registration plates, passport stamp applications, and consulate approvals.')
    },
    {
      icon: <Scale className="w-8 h-8 text-gold" />,
      title: t('services.s5Title', 'Legal Contract Review'),
      summary: t('services.s5Summary', 'Transparent contract readings with every clause analyzed before signature.'),
      info: t('services.s5Info', 'Before any passport leaves our hands, we review your written agreement word-for-word in Amharic. We clarify exactly your salary, off-duty hours, vacation credits, air-ticket provisions, medical insurance, and termination rights.')
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-gold" />,
      title: t('services.s6Title', 'Pre-Departure Training'),
      summary: t('services.s6Summary', 'Extensive cultural, linguistic, and vocational instruction before flying.'),
      info: t('services.s6Info', 'We ensure you step off the plane fully prepared. Our training center provides basic foreign language lessons (including Arabic guidelines), cultural expectations, host workplace protocols, emotional resilience techniques, and direct flight-security guidance.')
    },
    {
      icon: <Plane className="w-8 h-8 text-gold" />,
      title: t('services.s7Title', 'Travel Coordination'),
      summary: t('services.s7Summary', 'Safe transit planning, airline reservations, and pre-departure briefings.'),
      info: t('services.s7Info', 'We coordinate all aspects of transportation. This includes scheduling flight reservations, securing luggage clearance tags, guiding you through Addis Ababa Bole International Airport security lines, and aligning transit lines directly to your host company.')
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-gold" />,
      title: t('services.s8Title', 'Post-Arrival Support'),
      summary: t('services.s8Summary', 'Continuous 24/7 client backup support lines throughout your deployment.'),
      info: t('services.s8Info', "Our legal responsibility does not end when your flight departs. We maintain constant hotlines via Phone and WhatsApp. If any issue arises with your employer, contract details, or local safety, our team coordinates with local embassy officials to defend your rights.")
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t('services.metaTitle', 'Our Services')} | All Line Foreign Employment Agency</title>
        <meta 
          name="description" 
          content={t('services.metaDesc', 'Explore the comprehensive services of All Line Foreign Employment Agency, including certified job matching, document processing, and Amharic contract review.')} 
        />
      </Helmet>

      <main className="pt-20">
        
        {/* Services Page Header section */}
        <section className="bg-navy py-20 text-center relative overflow-hidden select-none">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-off-white to-transparent opacity-80" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <span className="inline-flex bg-gold/25 text-gold rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider mb-2">
              {t('services.badge', 'Our Expertise')}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
              {t('services.bannerTitle', 'Our Professional Services')}
            </h1>
            <p className="text-white/80 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t('services.bannerDesc', 'Complete, end-to-end recruitment services providing total stability, legal security, and lifelong support.')}
            </p>
          </div>
        </section>

        {/* Detailed Services list segment */}
        <section className="bg-off-white py-16 sm:py-24" aria-label="Detailed catalog of employment services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {fullServices.map((service, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-light flex flex-col lg:flex-row gap-8 items-start hover:border-gold hover:shadow-lg transition-all duration-300 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left segment icon block */}
                  <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    {service.icon}
                  </div>

                  {/* Right segment copy blocks */}
                  <div className="flex-1">
                    <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-1 select-none">
                      {t('services.module', 'Service Module')} 0{index + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-navy/80 font-semibold text-xs sm:text-sm mt-2">
                      {service.summary}
                    </p>
                    <p className="text-mid text-xs sm:text-sm mt-4 leading-relaxed font-normal">
                      {service.info}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Transparency section (Fee structure and audit guarantee) */}
        <section className="py-16 sm:py-20 bg-gold-pale border-t border-b border-gold/15" aria-label="Pricing and audit security parameters">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
              
              {/* Fee transparency fold */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gold/25 shadow-xs flex flex-col justify-between select-none">
                <div>
                  <div className="w-12 h-12 bg-gold/10 text-gold rounded-xl flex items-center justify-center mb-6">
                    <DollarSign size={24} className="stroke-[2.5]" />
                  </div>
                  <h3 className="text-navy font-bold text-lg sm:text-xl tracking-tight">
                    {t('services.feeTitle', 'Strict Fee Transparency')}
                  </h3>
                  <p className="text-mid text-xs sm:text-sm mt-4 leading-relaxed font-normal">
                    {t('services.feeDesc1', 'One of the most rampant scams in East Africa is "Upfront Deposit Fraud." At All Line Foreign Employment Agency, we do not charge any upfront hidden deposit fees.')}
                  </p>
                  <p className="text-mid text-xs sm:text-sm mt-3 leading-relaxed font-normal">
                    {t('services.feeDesc2', 'Initial consultations and candidate profiles are 100% free. Any processing fees or medical test costs are detailed up-front during consultation, with clear legal receipt invoicing.')}
                  </p>
                </div>
                <div className="w-full h-px bg-light my-5" />
                <span className="text-gold font-bold text-xs sm:text-sm flex items-center gap-2">
                  {t('services.feeCheck', '✓ NO SALARY DEDUCTIONS WITHOUT NOTIFICATION')}
                </span>
              </div>

              {/* Safety audits description */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gold/25 shadow-xs flex flex-col justify-between select-none">
                <div>
                  <div className="w-12 h-12 bg-gold/10 text-gold rounded-xl flex items-center justify-center mb-6">
                    <UserCheck size={24} className="stroke-[2.5]" />
                  </div>
                  <h3 className="text-navy font-bold text-lg sm:text-xl tracking-tight">
                    {t('services.auditTitle', 'International Employer Auditing')}
                  </h3>
                  <p className="text-mid text-xs sm:text-sm mt-4 leading-relaxed font-normal">
                    {t('services.auditDesc1', 'We maintain official partner agencies in destination countries (Saudi Arabia, UAE, Qatar) who perform on-site background checks before any visa quota can be requested from Ethiopia.')}
                  </p>
                  <p className="text-mid text-xs sm:text-sm mt-3 leading-relaxed font-normal">
                    {t('services.auditDesc2', 'Our safety criteria include: written insurance proof covering occupational accidents, dedicated sanitary housing blocks separate from industrial noise, and absolute compliance with human rights directives.')}
                  </p>
                </div>
                <div className="w-full h-px bg-light my-5" />
                <span className="text-green-600 font-bold text-xs sm:text-sm flex items-center gap-2">
                  {t('services.auditCheck', '✓ 100% AUDITED AND ON-SITE SECURED PLACEMENTS')}
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* CTA Section footer */}
        <section className="py-16 text-center bg-navy" aria-label="Begin application path">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t('services.ctaTitle', 'Ready to Secure Your Career Abroad?')}
            </h2>
            <p className="text-white/70 text-xs sm:text-sm mt-3">
              {t('services.ctaDesc', 'Begin your application today. Let our experts organize your documentation quickly and legally.')}
            </p>
            <div className="mt-8">
              <Link to="/apply">
                <button className="bg-gold hover:bg-gold-light text-white px-8 py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase cursor-pointer transition-colors outline-none transform active:scale-95 duration-200">
                  {t('services.ctaButton', 'Begin Application Now')}
                </button>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
export default Services;
