import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { useLanguage } from '../../context/LanguageContext';

interface FaqItem {
  q: string;
  a: string;
}

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const { t } = useLanguage();

  const faqs: FaqItem[] = [
    {
      q: t('faq.q1', 'Is All Line Foreign Employment Agency licensed to operate in Ethiopia?'),
      a: t('faq.a1', 'Yes. We are fully registered with the relevant Ethiopian government authorities. Our licensing documentation is available for review at our office or upon request.'),
    },
    {
      q: t('faq.q2', 'What documents do I need before applying?'),
      a: t('faq.a2', 'You will need a valid passport (or we can guide you to get one), educational certificates, recent ID photos, a police clearance certificate, and a medical examination result. We give you a complete document checklist on Day 1.'),
    },
    {
      q: t('faq.q3', 'How much does the process cost?'),
      a: t('faq.a3', 'We are fully transparent about fees. Our fee structure is explained during your free initial consultation — there are no costs hidden in your employment contract or deducted from your salary without your knowledge.'),
    },
    {
      q: t('faq.q4', 'How long does the process take end-to-end?'),
      a: t('faq.a4', 'Most placements are completed within 6–14 weeks from initial consultation to departure, depending on your destination country and selected job category.'),
    },
    {
      q: t('faq.q5', 'Which countries can I work in through All Line?'),
      a: t('faq.a5', 'We have active employer partnerships in 15+ countries including Saudi Arabia, UAE, Qatar, South Korea, Malaysia, Singapore, Cyprus and more.'),
    },
    {
      q: t('faq.q6', 'What if I have a problem with my employer abroad?'),
      a: t('faq.a6', 'Our post-placement support team is reachable by phone and WhatsApp 24/7. We have escalation procedures and maintain contact with agencies in destination countries to assist with any workplace issues.'),
    },
    {
      q: t('faq.q7', 'I have never worked abroad before. Can I still apply?'),
      a: t('faq.a7', 'Absolutely. Many of our workers are first-time overseas employees. Our pre-departure program covers cultural orientation, workplace expectations, and basic language preparation.'),
    },
    {
      q: t('faq.q8', 'Do I sign a legal contract before I leave?'),
      a: t('faq.a8', 'Yes — every worker placed by All Line signs a verified employment contract with the employer before departure. We review this contract with you in Amharic.'),
    },
    {
      q: t('faq.q9', 'How do I know this is not a scam?'),
      a: t('faq.a9', 'Fair question. Visit our office in person, ask to see our license, and ask to speak with workers we have previously placed. We welcome verification. Contact us: alllineforeignemploymentagency@gmail.com'),
    },
  ];

  return (
    <section 
      id="faq"
      className="bg-off-white py-20 sm:py-24 relative"
      aria-label="Frequently asked questions section"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Copy */}
        <div className="text-center mb-12 sm:mb-16">
          <SectionLabel className="justify-center mb-4">{t('nav.faq')}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {t('faq.title', 'Questions We Hear Every Day')}
          </h2>
          <p className="text-mid text-sm mt-3 leading-relaxed max-w-xl mx-auto font-semibold">
            {t('faq.sub', 'This industry has scams. We get it. Here are the honest, direct answers from our team.')}
          </p>
        </div>

        {/* Semantic Accordion list */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <details
                key={idx}
                className="group bg-white rounded-xl shadow-xs border border-light overflow-hidden transition-all duration-350"
                open={isOpen}
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenIdx(isOpen ? null : idx);
                  }}
                  className={`font-bold text-sm sm:text-base cursor-pointer flex justify-between items-center px-6 py-5 select-none transition-colors duration-200 outline-none ${
                    isOpen ? 'text-gold' : 'text-navy hover:text-gold'
                  }`}
                >
                  <span className="pr-4 leading-normal">{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    className={`text-gold stroke-[2.5] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </summary>
                
                {/* Expandable answer panel */}
                <div 
                  className={`px-6 pb-5 transition-all duration-300 ${
                    isOpen ? 'opacity-100 max-h-[300px]' : 'opacity-0 max-h-0'
                  }`}
                >
                  <div className="w-full h-px bg-light mb-4" />
                  <p className="text-mid text-xs sm:text-sm leading-relaxed font-normal">
                    {faq.a}
                  </p>
                </div>
              </details>
            );
          })}
        </div>

      </div>
    </section>
  );
}
export default FAQ;
