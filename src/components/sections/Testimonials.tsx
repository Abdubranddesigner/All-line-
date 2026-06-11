import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { useLanguage } from '../../context/LanguageContext';

interface Testimonial {
  stars: number;
  quote: string;
  name: string;
  details: string;
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const isHovered = useRef(false);
  const { t } = useLanguage();

  const testimonials: Testimonial[] = [
    {
      stars: 5,
      quote: t('testimonials.t1_quote', "The entire process was so transparent and honest. All Line explained my employment contract terms word-for-word in Amharic, walked me through the Riyadh visa forms, and still contacts me weekly to check on my well-being in Saudi Arabia."),
      name: t('testimonials.t1_worker', "Tigist S."),
      details: t('testimonials.t1_country', "Placed in Saudi Arabia · Domestic Worker"),
    },
    {
      stars: 5,
      quote: t('testimonials.t2_quote', "I was extremely nervous because other agencies had cheated my friends. All Line showed me their official license during my first free consultation. I am currently working an excellent hospitality job in Dubai with a secured legal salary."),
      name: t('testimonials.t2_worker', "Yonas T."),
      details: t('testimonials.t2_country', "Placed in UAE · Hospitality Specialist"),
    },
    {
      stars: 5,
      quote: t('testimonials.t3_quote', "Their pre-departure orientation was outstanding. The cultural advice and basic vocational training prepared me fully. I am now safely placed in Qatar doing technical work, making exactly what my contract promised."),
      name: t('testimonials.t3_worker', "Abebe G."),
      details: t('testimonials.t3_country', "Placed in Qatar · Construction Technician"),
    },
  ];

  // Auto-advance loop every 4 seconds, pausing when cursor hovers
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHovered.current) {
        setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section 
      className="bg-white py-20 sm:py-24 relative select-none"
      aria-label="Worker testimonial slideshow"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Carousel Header */}
        <div className="text-center mb-12 sm:mb-16">
          <SectionLabel className="justify-center mb-4">{t('nav.about')}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {t('testimonials.title')}
          </h2>
          <p className="text-mid text-xs sm:text-sm mt-3 leading-relaxed max-w-lg mx-auto font-normal">
            {t('testimonials.sub')}
          </p>
        </div>

        {/* Carousel Card Container with Hover detection */}
        <div 
          className="relative px-2 sm:px-6"
          onMouseEnter={() => { isHovered.current = true; }}
          onMouseLeave={() => { isHovered.current = false; }}
        >
          <div className="overflow-hidden min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full bg-off-white rounded-2xl p-8 sm:p-10 border-t-4 border-gold shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars Row */}
                  <div className="flex items-center gap-1 text-gold" aria-label="5 out of 5 stars rating">
                    {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                      <span key={i} className="text-xl">★</span>
                    ))}
                  </div>

                  {/* Quote Block */}
                  <blockquote className="text-mid italic text-sm sm:text-base leading-relaxed mt-5">
                    "{testimonials[activeIndex].quote}"
                  </blockquote>
                </div>

                {/* Persona Data */}
                <div className="mt-8 pt-6 border-t border-navy/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h4 className="text-navy font-bold text-base sm:text-lg tracking-tight">
                    {testimonials[activeIndex].name}
                  </h4>
                  <span className="text-gold text-xs sm:text-sm font-semibold tracking-wide uppercase bg-gold/10 px-3 py-1 rounded-full self-start">
                    {testimonials[activeIndex].details}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Navigation Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx 
                    ? 'bg-gold scale-125 w-6' 
                    : 'bg-gold/30 hover:bg-gold/50'
                }`}
                aria-label={`Go to testimonial slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
export default Testimonials;
