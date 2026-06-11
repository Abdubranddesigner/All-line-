import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronDown, HelpCircle, Shield, FileSpreadsheet, HeartHandshake } from 'lucide-react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useLanguage } from '../context/LanguageContext';

interface FaqItem {
  id: string;
  q: string;
  a: string;
  category: 'legal' | 'processing' | 'protection';
}

export function FAQ() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'legal' | 'processing' | 'protection'>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const detailedFaqs: FaqItem[] = [
    // Legal Compliance
    {
      id: 'l1',
      category: 'legal',
      q: t('faq.l1Q', 'Is All Line Foreign Employment Agency officially licensed to operate in Ethiopia?'),
      a: t('faq.l1A', 'Yes. We are fully registered with the relevant Ethiopian civilian government bodies. Our original physical registration licensing paperwork is proudly displayed in our Dembel headquarters and we welcome applicants to examine our legal certification codes.'),
    },
    {
      id: 'l2',
      category: 'legal',
      q: t('faq.l2Q', 'How do I know this is not a scam or illegal transit channel?'),
      a: t('faq.l2A', 'This is a fair and important question given the scams in the region. We encourage you to visit our office in person, analyze our original license stamp, and sit down with our legal advisers. You can also request to connect with workers previously placed by us.'),
    },
    {
      id: 'l3',
      category: 'legal',
      q: t('faq.l3Q', 'Do I sign a legal employment contract before leaving Addis Ababa?'),
      a: t('faq.l3A', 'Yes, absolutely. Every worker placed by All Line Foreign Employment Agency signs an official employment contract with the foreign employer. We sit down and review this contract word-for-word in Amharic before visa endorsement.'),
    },
    // Candidate Processing
    {
      id: 'p1',
      category: 'processing',
      q: t('faq.p1Q', 'What documents do I need to prepare before my first interview?'),
      a: t('faq.p1A', 'You will need a valid Ethiopian passport (or we can help guide you to get one), educational certificates, a set of recent passport-sized photos, a clean police clearance report, and a medical assessment. We provide a tailored document checklist on Day 1.'),
    },
    {
      id: 'p2',
      category: 'processing',
      q: t('faq.p2Q', 'How much does the processing cost end-to-end?'),
      a: t('faq.p2A', 'We are committed to transparent fee rules. We do not demand upfront hidden deposit fees. The entire fee layout is broken down step-by-step during your free consul session, with absolutely no salary deductions without your prior consent.'),
    },
    {
      id: 'p3',
      category: 'processing',
      q: t('faq.p3Q', 'How long does the entire placement process take?'),
      a: t('faq.p3A', 'Most placements take between 6 to 14 weeks from initial folder registration to actual airport departure. This range is determined by host embassy queues or the chosen career category.'),
    },
    {
      id: 'p4',
      category: 'processing',
      q: t('faq.p4Q', 'I have never traveled or worked abroad before. Can I apply?'),
      a: t('faq.p4A', 'Yes! Many of our placed personnel are first-time overseas employees. Our comprehensive pre-departure orientation prepares you fully with basic conversation lessons, safety practices, and cultural standards.'),
    },
    // Protection & support
    {
      id: 's1',
      category: 'protection',
      q: t('faq.s1Q', 'What if I encounter severe problems with my employer abroad?'),
      a: t('faq.s1A', 'We maintain ongoing contact with our workers. Our post-departure helpdesk is available 24/7 on Phone and WhatsApp. We maintain tight escalation protocols with our local consulate and embassy teams to resolve any contract or safety disputes.'),
    },
    {
      id: 's2',
      category: 'protection',
      q: t('faq.s2Q', 'Which countries are currently active and available?'),
      a: t('faq.s2A', 'We have registered placements in 15+ countries, including Saudi Arabia, UAE (Dubai/Abu Dhabi), Qatar, Kuwait, Bahrain, Oman, Jordan, South Korea, Malaysia, Singapore, and Cyprus.'),
    },
  ];

  const categories = [
    { value: 'all', label: t('faq.catAll', 'All Questions'), icon: <HelpCircle size={16} /> },
    { value: 'legal', label: t('faq.catLegal', 'Legal & Licensing'), icon: <Shield size={16} /> },
    { value: 'processing', label: t('faq.catProcessing', 'Processing & Files'), icon: <FileSpreadsheet size={16} /> },
    { value: 'protection', label: t('faq.catProtection', 'Support & Safety'), icon: <HeartHandshake size={16} /> },
  ];

  const filteredFaqs = detailedFaqs.filter((faq) => {
    if (activeCategory === 'all') return true;
    return faq.category === activeCategory;
  });

  return (
    <>
      <Helmet>
        <title>{t('faq.metaTitle', 'FAQ Directory')} | All Line Foreign Employment Agency</title>
        <meta 
          name="description" 
          content={t('faq.metaDesc', 'Find answers about licensing, passport requirements, medical clearances, and transparent fee schedules for working abroad legally.')} 
        />
      </Helmet>

      <main className="pt-20 bg-off-white min-h-screen pb-16">
        
        {/* Page title banner */}
        <section className="bg-navy py-20 text-center relative overflow-hidden select-none">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-off-white to-transparent opacity-80" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <span className="inline-flex bg-gold/25 text-gold rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider mb-2">
              {t('faq.badge', 'Help Desk')}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
              {t('faq.bannerTitle', 'Information Directory')}
            </h1>
            <p className="text-white/80 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t('faq.bannerDesc', 'Find transparent answers to all common questions about licensing compliance, applicant checklists, and post-arrival safety.')}
            </p>
          </div>
        </section>

        {/* Categories navigation and list content */}
        <section className="max-w-5xl mx-auto px-4 mt-12" aria-label="Interactive FAQ catalog">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* LEFT BAR: Category Nav tabs */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-xs border border-light space-y-2 select-none pointer-events-auto">
              <h3 className="font-extrabold text-navy text-xs sm:text-sm mb-4 uppercase tracking-wider pl-1 pb-2 border-b border-light">
                {t('faq.topicsHeader', 'Topics')}
              </h3>
              {categories.map((c) => (
                <button
                  key={c.value}
                  onClick={() => { setActiveCategory(c.value as any); setOpenId(null); }}
                  className={`w-full px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition-all duration-200 cursor-pointer ${
                    activeCategory === c.value
                      ? 'bg-gold text-white shadow-sm'
                      : 'text-navy/70 hover:bg-gold/10 hover:text-gold'
                  }`}
                >
                  {c.icon}
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            {/* RIGHT BAR: List Accordions */}
            <div className="lg:col-span-8 space-y-4">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <details
                    key={faq.id}
                    open={isOpen}
                    className="group bg-white rounded-xl shadow-xs border border-light overflow-hidden transition-all duration-300"
                  >
                    <summary
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenId(isOpen ? null : faq.id);
                      }}
                      className={`font-bold text-sm sm:text-base cursor-pointer flex justify-between items-center px-6 py-4.5 select-none transition-colors duration-200 outline-none ${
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

        {/* Helpline reassurance card */}
        <section className="max-w-3xl mx-auto px-4 mt-16 text-center select-none" aria-label="Still have questions callout">
          <div className="bg-gold-pale border border-gold/25 rounded-2xl p-8 shadow-sm">
            <h4 className="text-navy font-extrabold text-base sm:text-lg tracking-tight">
              {t('faq.reassuranceTitle', 'Still Have Unsolved Doubts?')}
            </h4>
            <p className="text-mid text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
              {t('faq.reassuranceBody', 'We understand. This is a critical life decision. Call our Kirkos center or drop by for a cup of traditional coffee — no obligations whatsoever.')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
              <a 
                href="https://wa.me/251705446628"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold hover:bg-gold-light text-white font-bold text-xs px-6 py-3 rounded-lg uppercase tracking-wider"
              >
                {t('faq.whatsappChatBtn', 'Chat on WhatsApp Now')}
              </a>
              <span className="text-navy/40 font-bold text-xs uppercase hidden sm:inline">{t('faq.orCall', 'or')}</span>
              <a 
                href="tel:+251705446628"
                className="text-navy font-bold text-xs sm:text-sm hover:text-gold"
              >
                {t('faq.callUsText', 'Call')} +251 705 446 628
              </a>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
export default FAQ;
