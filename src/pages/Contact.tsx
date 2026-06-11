import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Compass, ShieldCheck, Clock } from 'lucide-react';
import { ContactSection } from '../components/sections/ContactSection';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useLanguage } from '../context/LanguageContext';

export function Contact() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>{t('nav.contact', 'Contact Us')} | All Line Foreign Employment Agency</title>
        <meta 
          name="description" 
          content={t('contact.metaDesc', 'Find directions to our Addis Ababa Bole Road agency headquarters. Phone our direct lines or connect on WhatsApp for immediate Amharic consultations.')} 
        />
      </Helmet>

      <main className="pt-20 bg-white">
        
        {/* Jumbotron Page Header banner */}
        <section className="bg-navy py-20 text-center relative overflow-hidden select-none">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent opacity-80" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <span className="inline-flex bg-gold/25 text-gold rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider mb-2">
              {t('contact.getInTouch', 'Get in Touch')}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight animate-fade-in">
              {t('contact.connectTitle', 'Connect With Us')}
            </h1>
            <p className="text-white/80 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t('contact.connectDesc', 'We welcome candidates, guardians, and employers to visit our compliant offices or reach out via our official communication nodes.')}
            </p>
          </div>
        </section>

        {/* Detailed Office Directory and Maps Grid */}
        <section className="py-16 sm:py-24 bg-white" aria-label="Branch directions and maps segment">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              
              {/* Direct Location copy cards */}
              <div className="flex flex-col justify-between select-none">
                <div>
                  <SectionLabel>{t('contact.hDirectory', 'Headquarters Directory')}</SectionLabel>
                  <h2 className="text-3xl font-extrabold text-navy tracking-tight mt-4">
                    {t('contact.officeBranch', 'Kirkos Office Branch, Addis Ababa')}
                  </h2>
                  <p className="text-mid text-sm mt-4 leading-relaxed font-normal">
                    {t('contact.officeDesc', 'Our central admissions and document verification facilities are located along the prestigious Bole Road sector in Addis Ababa, offering access to public transit pipelines and ample parking slots.')}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                    {/* Map pin cards */}
                    <div className="bg-off-white rounded-xl p-5 border border-light">
                      <div className="p-2.5 bg-gold/10 text-gold rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                        <MapPin size={20} />
                      </div>
                      <h4 className="font-extrabold text-navy text-sm sm:text-base leading-none">{t('contact.registeredAddress', 'Registered Address')}</h4>
                      <p className="text-mid text-xs leading-relaxed mt-2.5">
                        {t('contact.officeContent', 'Kirkos Sub-City, Ward 04, House No. 240, Bole Road, Near Dembel City Centre, Addis Ababa, Ethiopia')}
                      </p>
                    </div>

                    <div className="bg-off-white rounded-xl p-5 border border-light">
                      <div className="p-2.5 bg-gold/10 text-gold rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                        <Clock size={20} />
                      </div>
                      <h4 className="font-extrabold text-navy text-sm sm:text-base leading-none">{t('contact.hoursHeader', 'Office Hours')}</h4>
                      <p className="text-mid text-xs leading-relaxed mt-2.5">
                        {t('contact.hoursContent', 'Monday–Saturday, 8:00 AM – 6:00 PM')} <br />
                        {t('contact.sundayClosed', 'Sunday: Closed for clearances')}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                    <div className="bg-off-white rounded-xl p-5 border border-light">
                      <div className="p-2.5 bg-gold/10 text-gold rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                        <Phone size={20} />
                      </div>
                      <h4 className="font-extrabold text-navy text-sm sm:text-base leading-none">{t('contact.candidateHelplines', 'Candidate Helplines')}</h4>
                      <p className="text-mid text-xs leading-relaxed mt-2.5">
                        {t('contact.phone', 'Phone Number')}: +251 705 446 628 <br />
                        WhatsApp: +251 705 446 628
                      </p>
                    </div>

                    <div className="bg-off-white rounded-xl p-5 border border-light">
                      <div className="p-2.5 bg-gold/10 text-gold rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                        <Mail size={20} />
                      </div>
                      <h4 className="font-extrabold text-navy text-sm sm:text-base leading-none">{t('contact.officialEmails', 'Official Emails')}</h4>
                      <p className="text-mid text-xs leading-relaxed mt-2.5 break-all">
                        alllineforeignemploymentagency@gmail.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compass coordinate assist text */}
                <div className="bg-gold-pale border border-gold/25 rounded-2xl p-5.5 mt-8 flex gap-3.5 items-start">
                  <Compass size={22} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-navy text-xs sm:text-sm tracking-tight leading-none">{t('contact.landmarksHeader', 'Bole Road Landmarks')}</h5>
                    <p className="text-mid text-xs leading-relaxed mt-2 font-normal">
                      {t('contact.landmarksContent', 'Walk 3 minutes from the Dembel City Centre roundabout towards the Olympic Commercial block, our sign boards are visible on the second floor of the certified legal plaza.')}
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT ROW: CSS Simulated Map Visual (No heavy API dependency lookup that breaks dev container ingress) */}
              <div className="bg-navy rounded-3xl p-6 shadow-xl relative overflow-hidden self-stretch flex flex-col justify-between text-white min-h-[350px]">
                {/* Simulated Grid backdrop patterns */}
                <div 
                  className="absolute inset-0 z-0 opacity-15"
                  style={{
                    backgroundImage: 'radial-gradient(circle, rgba(212,146,10,0.5) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}
                />
                
                <div className="relative z-10 flex-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-gold tracking-widest bg-gold/15 px-3 py-1 rounded-full">
                      {t('contact.blueprintMap', 'Location Blueprint Map')}
                    </span>
                    <ShieldCheck size={20} className="text-gold" />
                  </div>

                  {/* Visual Map graphic representations */}
                  <div className="my-8 flex-1 flex flex-col items-center justify-center text-center">
                    <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-lg animate-bounce relative">
                      <MapPin size={28} className="text-white" />
                      <span className="absolute -inset-2 bg-gold/20 rounded-full animate-ping z-[-1]" />
                    </div>
                    <h4 className="font-extrabold text-lg tracking-tight mt-6">{t('contact.admissionsPlaza', 'All Line Admissions Plaza')}</h4>
                    <p className="text-white/60 text-xs mt-1.5 max-w-sm">
                      {t('contact.admissionsSub', 'Olympic Building ground and 2nd Floor, Off Bole Circle roundabout, Addis Ababa, Ethiopia.')}
                    </p>
                  </div>

                  <p className="text-center text-gold text-xxs font-mono tracking-wider uppercase select-none opacity-80">
                    {t('contact.coordinatesChecked', 'Latitude 9.0063° N, Longitude 38.7675° E · Coordinates Checked')}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Embedded Contact Intake segment */}
        <ContactSection />

      </main>
    </>
  );
}
export default Contact;
