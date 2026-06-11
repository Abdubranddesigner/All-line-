import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Phone, Mail, MessageSquare, CheckCircle } from 'lucide-react';
import { contactFormSchema, ContactFormData } from '../../lib/validation';
import { SectionLabel } from '../ui/SectionLabel';
import { useLanguage } from '../../context/LanguageContext';

export function ContactSection() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const { t } = useLanguage();

  const countries = [
    'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Bahrain', 
    'Oman', 'Jordan', 'South Korea', 'Malaysia', 'Singapore', 
    'Lebanon', 'Cyprus', 'Israel', 'Libya', 'Sudan', 'Open to Any Country'
  ];

  const translateCountry = (name: string) => {
    const key = `countries.${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    return t(key, name);
  };

  const categories = [
    { key: 'c1', default: 'Domestic Worker' },
    { key: 'c2', default: 'Construction' },
    { key: 'c3', default: 'Factory / Manufacturing' },
    { key: 'c4', default: 'Hospitality' },
    { key: 'c5', default: 'Healthcare Support' },
    { key: 'c6', default: 'Agriculture' },
    { key: 'c7', default: 'Security' },
    { key: 'c8', default: 'Technical & Skilled' },
    { key: 'c9', default: 'Not Sure Yet' }
  ];

  const experiences = [
    { value: 'No experience', label: t('contact.expNone', 'No experience') },
    { value: '1–2 years', label: t('contact.expBeg', '1–2 years (Beginner)') },
    { value: '3–5 years', label: t('contact.expInt', '3–5 years (Intermediate)') },
    { value: '5+ years', label: t('contact.expExp', '5+ years (Expert)') },
  ];


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      whatsapp: '',
      email: '',
      destination: '',
      jobCategory: '',
      experience: '',
      message: '',
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmittedName(data.name);
    setIsSuccess(true);
    reset();
  };

  return (
    <section 
      id="contact"
      className="bg-navy py-20 sm:py-24 relative overflow-hidden"
      aria-label="Contact and Application intake section"
    >
      {/* Dynamic decorative backdrop circles */}
      <div className="absolute top-[10%] right-[-150px] w-96 h-96 bg-gold/5 rounded-full blur-[110px] z-0 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-150px] w-80 h-80 bg-gold/3 rounded-full blur-[90px] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-left mb-12 max-w-2xl">
          <SectionLabel>{t('contact.badge', 'Apply or Consult')}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            {t('contact.title', "Ready? Let's Talk.")}
          </h2>
          <p className="text-white/70 text-xs sm:text-sm mt-3 leading-relaxed">
            {t('contact.sub', 'Fill out the simplified intake questionnaire below. Our legal document advisers will verify your profile and contact you within 24 hours.')}
          </p>
        </div>

        {/* Form and Info Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-start">
          
          {/* LEFT COL: Application Form Container */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 shadow-2xl relative text-navy">
            {isSuccess ? (
              <div className="py-12 text-center flex flex-col items-center justify-center select-none">
                <div className="w-16 h-16 rounded-full bg-green-500/15 text-green-600 flex items-center justify-center mb-6">
                  <CheckCircle size={44} className="stroke-[2.5]" />
                </div>
                <h3 className="text-2xl font-bold text-navy tracking-tight">
                  {t('contact.successHeader', 'Submission Successful!')}
                </h3>
                <p className="text-mid text-sm sm:text-base mt-4 leading-relaxed max-w-md mx-auto">
                  {t('contact.successBody1', 'Thank you so much, ')}<strong className="text-navy">{submittedName}</strong>{t('contact.successBody2', '. We have received your application. Our Amharic-speaking counselors will review your qualifications and phone you shortly.')}
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 bg-gold hover:bg-gold-light text-white px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {t('contact.submitAnother', 'Submit Another Inquiry')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('contact.fullName', 'Full Name')} *
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder={t('contact.fullNamePlaceholder', 'e.g. Tigist Abebe')}
                      {...register('name')}
                      className={`w-full px-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm placeholder-navy/40 focus:bg-white focus:ring-2 focus:ring-gold/40 border outline-none duration-150 ${
                        errors.name ? 'border-red-500' : 'border-transparent'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                        ⚠ {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="phone" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('contact.phone', 'Phone Number')} *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+251 9XX XXX XXX"
                      {...register('phone')}
                      className={`w-full px-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm placeholder-navy/40 focus:bg-white focus:ring-2 focus:ring-gold/40 border outline-none duration-150 ${
                        errors.phone ? 'border-red-500' : 'border-transparent'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                        ⚠ {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* WhatsApp field */}
                  <div>
                    <label htmlFor="whatsapp" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('contact.whatsapp', 'WhatsApp Number')}
                    </label>
                    <input
                      id="whatsapp"
                      type="tel"
                      placeholder={t('contact.whatsappPlaceholder', 'If different from phone')}
                      {...register('whatsapp')}
                      className="w-full px-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm placeholder-navy/40 focus:bg-white border border-transparent focus:ring-2 focus:ring-gold/40 outline-none"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('contact.email', 'Email Address')}
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder={t('contact.emailPlaceholder', 'applicant@gmail.com')}
                      {...register('email')}
                      className={`w-full px-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm placeholder-navy/40 focus:bg-white focus:ring-2 focus:ring-gold/40 border outline-none duration-150 ${
                        errors.email ? 'border-red-500' : 'border-transparent'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                        ⚠ {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {/* Destination Dropdown */}
                  <div>
                    <label htmlFor="destination" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('destinations.title', 'Desired Country')} *
                    </label>
                    <select
                      id="destination"
                      {...register('destination')}
                      className={`w-full px-4 py-3 bg-light rounded-xl font-bold text-navy/80 text-xs sm:text-sm focus:bg-white border outline-none duration-150 focus:ring-2 focus:ring-gold/40 ${
                        errors.destination ? 'border-red-500' : 'border-transparent'
                      }`}
                    >
                      <option value="">{t('contact.chooseCountry', '-- Choose Country --')}</option>
                      {countries.map((c) => (
                        <option key={c} value={c}>{translateCountry(c)}</option>
                      ))}
                    </select>
                    {errors.destination && (
                      <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                        ⚠ {errors.destination.message}
                      </p>
                    )}
                  </div>

                  {/* Category Dropdown */}
                  <div>
                    <label htmlFor="jobCategory" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('contact.category', 'Job Category')} *
                    </label>
                    <select
                      id="jobCategory"
                      {...register('jobCategory')}
                      className={`w-full px-4 py-3 bg-light rounded-xl font-bold text-navy/80 text-xs sm:text-sm focus:bg-white border outline-none duration-150 focus:ring-2 focus:ring-gold/40 ${
                        errors.jobCategory ? 'border-red-500' : 'border-transparent'
                      }`}
                    >
                      <option value="">{t('contact.chooseCategory', '-- Select Category --')}</option>
                      {categories.map((c) => (
                        <option key={c.key} value={c.default}>{t(`categories.${c.key}`, c.default)}</option>
                      ))}
                    </select>
                    {errors.jobCategory && (
                      <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                        ⚠ {errors.jobCategory.message}
                      </p>
                    )}
                  </div>

                  {/* Experience Selector */}
                  <div>
                    <label htmlFor="experience" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                      {t('contact.experience', 'Work Experience')} *
                    </label>
                    <select
                      id="experience"
                      {...register('experience')}
                      className={`w-full px-4 py-3 bg-light rounded-xl font-bold text-navy/80 text-xs sm:text-sm focus:bg-white border outline-none duration-150 focus:ring-2 focus:ring-gold/40 ${
                        errors.experience ? 'border-red-500' : 'border-transparent'
                      }`}
                    >
                      <option value="">{t('contact.chooseExperience', '-- Select Experience --')}</option>
                      {experiences.map((exp) => (
                        <option key={exp.value} value={exp.value}>{exp.label}</option>
                      ))}
                    </select>
                    {errors.experience && (
                      <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                        ⚠ {errors.experience.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                    {t('contact.message', 'Message / Additional Info')}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder={t('contact.messagePlaceholder', 'Describe your skills, previous work, or specific questions...')}
                    {...register('message')}
                    className="w-full px-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm placeholder-navy/40 border border-transparent focus:bg-white focus:ring-2 focus:ring-gold/40 outline-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold text-white font-bold text-base sm:text-lg uppercase tracking-wider rounded-xl py-4 hover:bg-gold-light active:scale-98 transition-all shadow-md cursor-pointer disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? t('contact.submittingBtn', 'Processing Application...') : t('contact.submitBtn', 'Send Application →')}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COL: Contact Info and Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full select-none">
            <div>
              <h3 className="text-white text-xl sm:text-2xl font-bold tracking-tight mb-8">
                {t('contact.directHeader', 'Or Reach Us Directly')}
              </h3>

              {/* Physical items list */}
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl text-gold flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base tracking-tight">{t('contact.officeHeader', 'Our Office Location')}</h4>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed mt-1">
                      {t('contact.officeContent', 'Kirkos Sub-City, Ward 04, House No. 240, Bole Road, Near Dembel City Centre, Addis Ababa, Ethiopia')}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl text-gold flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base tracking-tight">{t('contact.phoneHeader', 'Direct Phone Lines')}</h4>
                    <p className="text-white/70 text-xs sm:text-sm mt-1">
                      +251 705 446 628
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl text-gold flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base tracking-tight">{t('contact.emailHeader', 'Email Correspondence')}</h4>
                    <p className="text-white/70 text-xs sm:text-sm break-all mt-1">
                      alllineforeignemploymentagency@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Massive Green WhatsApp callout card */}
              <a 
                href="https://wa.me/251705446628"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-10 transition-transform hover:-translate-y-1 duration-300"
              >
                <div className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-5 shadow-lg flex items-center justify-between pointer-events-auto">
                  <div className="flex gap-4 items-center">
                    <div className="p-2 bg-white/10 rounded-xl">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base tracking-tight">{t('footer.whatsappUs', 'Chat on WhatsApp')}</h4>
                      <p className="text-white/80 text-xxs sm:text-xs">{t('contact.whatsappSub', 'Immediate Amharic Support')}</p>
                    </div>
                  </div>
                  <span className="text-xl sm:text-2xl font-light pr-1 opacity-80">→</span>
                </div>
              </a>
            </div>

            {/* Hours card */}
            <div className="bg-white/5 rounded-xl p-5 mt-10 border border-white/5 text-center sm:text-left self-stretch">
              <span className="text-gold text-xxs font-bold uppercase tracking-widest block mb-1">
                {t('contact.hoursHeader', 'Consultation Hours')}
              </span>
              <p className="text-white/80 text-xs sm:text-sm font-semibold">
                {t('contact.hoursContent', 'Monday–Saturday, 8:00 AM – 6:00 PM')}
              </p>
              <div className="w-full h-px bg-white/5 my-3" />
              <p className="text-white/50 text-xxs leading-relaxed">
                {t('contact.hoursDesc', 'We respond to all verified WhatsApp inquiries within 2 hours.')}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
export default ContactSection;
