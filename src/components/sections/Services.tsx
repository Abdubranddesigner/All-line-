import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Briefcase, 
  MessageCircle, 
  ShieldCheck, 
  FileText, 
  Scale, 
  GraduationCap, 
  Plane, 
  HeartHandshake 
} from 'lucide-react';

export function Services() {
  const { t } = useLanguage();

  const serviceList = [
    {
      icon: <Briefcase className="w-6 h-6 text-gold" />,
      title: t('services.s1_title'),
      description: t('services.s1_desc'),
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-gold" />,
      title: t('services.s2_title'),
      description: t('services.s2_desc'),
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold" />,
      title: t('services.s3_title'),
      description: t('services.s3_desc'),
    },
    {
      icon: <FileText className="w-6 h-6 text-gold" />,
      title: t('services.s4_title'),
      description: t('services.s4_desc'),
    },
    {
      icon: <Scale className="w-6 h-6 text-gold" />,
      title: t('services.s5_title'),
      description: t('services.s5_desc'),
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-gold" />,
      title: t('services.s6_title'),
      description: t('services.s6_desc'),
    },
    {
      icon: <Plane className="w-6 h-6 text-gold" />,
      title: t('services.s7_title'),
      description: t('services.s7_desc'),
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-gold" />,
      title: t('services.s8_title'),
      description: t('services.s8_desc'),
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: 'easeOut' }
    },
  };

  return (
    <section 
      className="bg-white py-20 sm:py-24 relative"
      aria-label="Our services suite segment"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16 max-w-3xl">
          <SectionLabel>{t('nav.services')}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-4 tracking-tight">
            {t('services.title')}
          </h2>
          <p className="text-mid text-sm sm:text-base mt-2.5 leading-relaxed font-normal">
            {t('services.sub')}
          </p>
        </div>

        {/* 8-Card Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {serviceList.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="bg-off-white rounded-xl p-6.5 border-l-4 border-transparent hover:border-gold hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* 40px square stylized placeholder */}
                <div className="w-11 h-11 bg-gold/10 rounded-xl p-2.5 flex items-center justify-center transition-colors group-hover:bg-gold/20 flex-shrink-0">
                  {service.icon}
                </div>
                
                <h3 className="text-navy font-bold text-base sm:text-lg mt-5 tracking-tight group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-mid text-xs sm:text-sm mt-3 leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>

              {/* Read More Internal Links */}
              <div className="mt-6 pt-4 border-t border-navy/5">
                <Link 
                  to="/services" 
                  className="text-gold font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 hover:text-gold-light group-hover:translate-x-1 transition-all"
                >
                  Learn more <span className="text-xs">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
export default Services;
