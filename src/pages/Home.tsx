import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { TrustBar } from '../components/sections/TrustBar';
import { StatsCounter } from '../components/sections/StatsCounter';
import { HowItWorks } from '../components/sections/HowItWorks';
import { Services } from '../components/sections/Services';
import { Destinations } from '../components/sections/Destinations';
import { JobCategories } from '../components/sections/JobCategories';
import { WhyAllLine } from '../components/sections/WhyAllLine';
import { Testimonials } from '../components/sections/Testimonials';
import { CTABanner } from '../components/sections/CTABanner';
import { FAQ } from '../components/sections/FAQ';
import { ContactSection } from '../components/sections/ContactSection';

export function Home() {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "All Line Foreign Employment Agency",
    "description": "Licensed Ethiopian foreign employment agency for international job placements in Gulf countries and beyond",
    "email": "alllineforeignemploymentagency@gmail.com",
    "telephone": "+251705446628",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "ET",
      "addressLocality": "Addis Ababa"
    },
    "url": "https://alllineemployment.com"
  };

  return (
    <>
      {/* Helmet-managed SEO head parameters */}
      <Helmet>
        <title>All Line Foreign Employment Agency | Licensed Jobs Abroad for Ethiopians</title>
        <meta 
          name="description" 
          content="All Line is Ethiopia's licensed foreign employment agency. We place workers in Saudi Arabia, UAE, Qatar and 12+ more countries — legally, transparently, and with full support. Apply today." 
        />
        <meta property="og:title" content="All Line Foreign Employment Agency | Licensed Jobs Abroad for Ethiopians" />
        <meta 
          property="og:description" 
          content="Licensed foreign employment agency connecting Ethiopian workers with verified international employers across Gulf regions and Asia." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://alllineemployment.com" />
        
        {/* Schema JSON-LD LD+JSON injection */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* Main Page Layout Wrapper */}
      <main id="main-content" className="relative">
        <Hero />
        <TrustBar />
        <StatsCounter />
        <HowItWorks />
        <Services />
        <Destinations />
        <JobCategories />
        <WhyAllLine />
        <Testimonials />
        <CTABanner />
        <FAQ />
        <ContactSection />
      </main>
    </>
  );
}
export default Home;
