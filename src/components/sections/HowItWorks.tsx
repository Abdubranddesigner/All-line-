import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { CheckCircle2, Award, FileSpreadsheet, Compass, Globe } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Free Consultation',
      description: 'We assess your profile, discuss destinations, and match you to available verified opportunities.',
      icon: <Compass className="w-5 h-5 text-gold" />,
    },
    {
      number: '2',
      title: 'Job Matching & Contract Review',
      description: 'We connect you with verified employers and review every contract clause with you.',
      icon: <Award className="w-5 h-5 text-gold" />,
    },
    {
      number: '3',
      title: 'Document Processing',
      description: 'Our documentation team handles every form, certificate, embassy, and submission.',
      icon: <FileSpreadsheet className="w-5 h-5 text-gold" />,
    },
    {
      number: '4',
      title: 'Pre-Departure Training',
      description: 'Language preparation, cultural orientation, and work expectations — you go abroad prepared.',
      icon: <CheckCircle2 className="w-5 h-5 text-gold" />,
    },
    {
      number: '5',
      title: 'Departure & Support',
      description: "We stay available 24/7 after you land. You're never alone on this journey.",
      icon: <Globe className="w-5 h-5 text-gold" />,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    },
  };

  return (
    <section 
      id="how-it-works"
      className="bg-off-white py-20 sm:p-24 relative overflow-hidden"
      aria-label="Process and workflow steps"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-left mb-16 md:mb-20 max-w-3xl">
          <SectionLabel>The Process</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-4 tracking-tight">
            Your Complete Journey — Step by Step
          </h2>
          <p className="text-mid text-sm sm:text-base mt-4 leading-relaxed max-w-2xl font-medium">
            We guide you through every single stage — no confusion, no surprises. Here's exactly what happens after you contact All Line.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Desktop Connecting Dashed line */}
          <div 
            className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-gold/5 via-gold/40 to-gold/5 z-0"
            aria-hidden="true"
          />

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                variants={cardVariants}
                className="flex flex-col items-center lg:items-start text-center lg:text-left bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl shadow-sm lg:shadow-none border border-light lg:border-none"
              >
                {/* Visual Circle marker row */}
                <div className="flex items-center gap-4 lg:flex-col lg:items-start mb-4">
                  <div className="w-11 h-11 rounded-full bg-gold text-white font-bold text-base flex items-center justify-center shadow-md select-none flex-shrink-0 z-10 border-4 border-white lg:border-off-white">
                    {step.number}
                  </div>
                  
                  {/* Small icon indicator for mobile view or structural clarity */}
                  <div className="p-2 bg-gold/10 rounded-lg lg:mt-3">
                    {step.icon}
                  </div>
                </div>

                {/* Text explanation */}
                <h3 className="text-navy font-bold text-base sm:text-lg tracking-tight mt-1">
                  {step.title}
                </h3>
                <p className="text-mid text-xs sm:text-sm mt-2 leading-relaxed font-normal">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
export default HowItWorks;
