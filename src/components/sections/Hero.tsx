import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Badge } from '../ui/Badge';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const floatingCards = [
    {
      title: '✈ Newly Placed',
      subtitle: 'Tigist S. · Al Riyadh',
      description: 'Saudi Arabia · Domestic Worker',
      time: '5 days ago',
      bgColor: 'bg-white/10 backdrop-blur-md',
      position: 'lg:top-4 lg:right-12 xl:right-20',
      duration: 3,
    },
    {
      title: '📋 Documents Ready',
      subtitle: 'Abebe K. · Addis',
      description: 'Processing Complete · Departure in 3 days',
      time: 'Aviation Approved',
      bgColor: 'bg-gold/20 backdrop-blur-md border border-gold/30',
      position: 'lg:top-36 lg:left-8',
      duration: 4,
    },
    {
      title: '🌍 Available Now',
      subtitle: 'Verified UAE Employer',
      description: 'Construction · 15 Positions Open',
      time: 'Recruiting Active',
      bgColor: 'bg-white/10 backdrop-blur-md',
      position: 'lg:top-68 lg:right-4 h-auto',
      duration: 3.5,
    },
    {
      title: '⭐⭐⭐⭐⭐ Testimonial snippet',
      subtitle: '"All Line changed my life. Everything from the training to visa stamp was legal and transparent!"',
      description: '— Hana B., Placed in Qatar',
      time: 'Qatar Airways Depot',
      bgColor: 'bg-navy-light/80 backdrop-blur-lg border border-white/10',
      position: 'lg:top-100 lg:left-16 xl:left-24',
      duration: 4.5,
    },
  ];

  return (
    <section 
      className="min-h-screen bg-navy relative overflow-hidden flex items-center pt-24 pb-16 lg:pt-28"
      aria-label="Hero gateway section"
    >
      {/* Background Layer 2: Subtle Gold diagonal grid */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(212,146,10,0.03) 0px, rgba(212,146,10,0.03) 1px, transparent 1px, transparent 60px)',
          opacity: 0.8
        }}
      />
      
      {/* Background Layer 3: Giant blurred gold ambient orb */}
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[140px] z-0 pointer-events-none" />
      <div className="absolute bottom-[-150px] left-[-150px] w-[450px] h-[450px] bg-gold/3 rounded-full blur-[120px] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Highly formatted staggered copy */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 xl:col-span-6 text-left flex flex-col justify-center"
          >
            {/* Badge Indicator */}
            <motion.div variants={itemVariants} className="self-start">
              <Badge variant="gold" className="bg-gold/15 text-gold border border-gold/25 text-sm py-1.5 px-4 font-bold rounded-full">
                🇪🇹 Ethiopia's All-Line Employment Gateway
              </Badge>
            </motion.div>

            {/* Main Header with primary target keyword */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6.5xl font-extrabold text-white leading-[1.1] mt-5 tracking-tight"
            >
              Every Destination. <br className="hidden sm:inline" />
              Every Worker. <br />
              <span className="text-gold">One Agency.</span>
            </motion.h1>

            {/* Explanatory description */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-white/75 mt-6 max-w-xl leading-relaxed font-normal"
            >
              All Line Foreign Employment Agency provides Ethiopians with verified, legally documented pathways to work in 15+ countries — with complete, honest support from your first free consultation to your very first day on the job.
            </motion.p>

            {/* Action buttons with strict design alignment */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <Link to="/apply" className="w-full sm:w-auto">
                <button className="min-h-12 w-full sm:w-auto bg-gold hover:bg-gold-light text-white px-8 py-4 rounded-xl font-bold text-base transition-all cursor-pointer shadow-md text-center block outline-none active:scale-95 duration-200">
                  Start Your Application →
                </button>
              </Link>
              <Link to="/destinations" className="w-full sm:w-auto">
                <button className="min-h-12 w-full sm:w-auto border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/10 transition-all cursor-pointer text-center block outline-none active:scale-95 duration-200">
                  View Destinations
                </button>
              </Link>
            </motion.div>

            {/* Verification strip */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-y-3 gap-x-6 mt-10 text-white/40 text-xxs sm:text-xs font-semibold uppercase tracking-widest border-t border-white/5 pt-8"
            >
              <span className="flex items-center gap-1.5 text-gold-light">✓ Licensed Agency</span>
              <span className="flex items-center gap-1.5 text-gold-light">✓ 15+ Countries</span>
              <span className="flex items-center gap-1.5 text-gold-light">✓ Legal Contracts</span>
              <span className="flex items-center gap-1.5 text-gold-light">✓ No Hidden Fees</span>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Float and overlaps */}
          <div className="lg:col-span-5 xl:col-span-6 relative h-[480px] lg:h-[500px] flex items-center justify-center">
            {/* Desktop Overlapping Stacks */}
            <div className="hidden lg:block w-full h-full relative">
              {floatingCards.map((card, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: card.duration,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${card.position} ${card.bgColor} rounded-2xl p-5 text-white shadow-2xl border border-white/5 w-[280px] xl:w-[310px] select-none hover:border-gold/30 hover:scale-[1.02] transition-colors duration-300`}
                >
                  <p className="text-gold font-bold text-xs uppercase tracking-wider">{card.title}</p>
                  <h4 className="font-bold text-sm tracking-tight mt-1 text-white">{card.subtitle}</h4>
                  <p className="text-white/70 text-xs mt-1 leading-normal">{card.description}</p>
                  <div className="flex justify-between items-center mt-3 border-t border-white/5 pt-2">
                    <span className="text-[10px] text-white/40 font-mono tracking-widest uppercase">{card.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Responsive Staggered Layout Grid (Prevents stacking clipping bugs) */}
            <div className="lg:hidden w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {floatingCards.map((card, idx) => (
                <div
                  key={idx}
                  className={`${card.bgColor} rounded-2xl p-5 text-white border border-white/5 relative shadow-md`}
                >
                  <p className="text-gold font-bold text-xs uppercase tracking-wider">{card.title}</p>
                  <h4 className="font-bold text-base mt-1">{card.subtitle}</h4>
                  <p className="text-white/80 text-sm mt-1">{card.description}</p>
                  <p className="text-[10px] text-white/40 font-mono mt-3 uppercase tracking-wider">{card.time}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
export default Hero;
