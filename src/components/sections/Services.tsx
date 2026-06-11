import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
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
  const serviceList = [
    {
      icon: <Briefcase className="w-6 h-6 text-gold" />,
      title: 'Job Placement & Matching',
      description: 'We align your personal talents, experience level, and languages with tested and verified international employment openings.',
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-gold" />,
      title: 'Candidate Consultation',
      description: 'Receive personal 1-on-1 advice in Amharic on standard live pathways, target wages, culture adjustments, and visa options.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold" />,
      title: 'Employer Verification',
      description: 'We audit foreign employers, security facilities, living arrangements, and verify background safety records before placements are made.',
    },
    {
      icon: <FileText className="w-6 h-6 text-gold" />,
      title: 'Document Processing',
      description: 'Complete assistance handling police clearance records, mandatory medical files, passport stamps, and visa submission forms.',
    },
    {
      icon: <Scale className="w-6 h-6 text-gold" />,
      title: 'Legal Contract Review',
      description: 'We sit down with you and explain every paragraph of your contract in Amharic so that wages and rights are transparent.',
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-gold" />,
      title: 'Pre-Departure Training',
      description: 'Comprehensive instruction on basic foreign vocabulary, safety practices, emotional adjustment, and key workplace values.',
    },
    {
      icon: <Plane className="w-6 h-6 text-gold" />,
      title: 'Travel Coordination',
      description: 'Managing flight reservations, aviation security clearings, and providing an expert pre-flight safety orientation.',
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-gold" />,
      title: 'Post-Arrival Support',
      description: 'Our contact hotlines remain active 24/7. We coordinates with partner agencies to help resolve any local problems.',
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
          <SectionLabel>What We Offer</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-4 tracking-tight">
            Every Service You Need in One Place
          </h2>
          <p className="text-mid text-sm sm:text-base mt-3 leading-relaxed font-normal">
            We handle the heavy lifting of international recruitments so that both candidates and employers enjoy an honest, worry-free, fully legal transition.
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
