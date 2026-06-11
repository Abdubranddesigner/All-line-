import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ClipboardList, Shield, CheckCircle, ArrowLeft } from 'lucide-react';
import { contactFormSchema, ContactFormData } from '../lib/validation';
import { useLanguage } from '../context/LanguageContext';

export function Apply() {
  const [searchParams] = useSearchParams();
  const [isDone, setIsDone] = useState(false);
  const [successName, setSuccessName] = useState('');
  const { t } = useLanguage();

  const destParam = searchParams.get('destination') || '';
  const categoryParam = searchParams.get('category') || '';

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
      destination: destParam,
      jobCategory: categoryParam,
      experience: '',
      message: '',
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const onFormSubmit = async (data: ContactFormData) => {
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSuccessName(data.name);
    setIsDone(true);
    reset();
  };

  return (
    <>
      <Helmet>
        <title>{t('common.applyBtn', 'Apply Online')} | All Line Foreign Employment Agency</title>
        <meta 
          name="description" 
          content="Apply online for certified, legal jobs abroad from Ethiopia. Submit your passport, phone number, work experience, and desired destination today." 
        />
      </Helmet>

      <main className="pt-20 min-h-screen bg-off-white pb-16">
        
        {/* Banner with back button */}
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <Link to="/" className="inline-flex items-center gap-2 text-navy hover:text-gold text-xs sm:text-sm font-bold uppercase tracking-wider select-none">
            <ArrowLeft size={16} /> {t('common.backToHome', 'Backward to home')}
          </Link>
        </div>

        {/* Center Card layout */}
        <div className="max-w-3xl mx-auto px-4 mt-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-light">
            
            {/* Header Banner info */}
            <div className="bg-navy p-6 sm:p-8 text-white relative select-none">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-[40px] z-0 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{t('common.applyHeader', 'Onboarding Intake')}</h1>
                  <p className="text-white/70 text-xs sm:text-sm mt-1">{t('common.applySub', 'Provide your profile metadata to initiate visa checks.')}</p>
                </div>
                
                <div className="bg-white/10 rounded-xl px-4 py-2.5 border border-white/10 self-start sm:self-auto flex items-center gap-2.5">
                  <ClipboardList size={18} className="text-gold" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold">{t('common.intakeActive', 'Intake active')}</span>
                </div>
              </div>
            </div>

            {/* Inner Content */}
            <div className="p-6 sm:p-10">
              {isDone ? (
                <div className="text-center py-12 flex flex-col items-center justify-center select-none">
                  <div className="w-20 h-20 rounded-full bg-green-500/15 text-green-600 flex items-center justify-center mb-6">
                    <CheckCircle size={52} className="stroke-[2.5]" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy tracking-tight">{t('contact.successHeader', 'Candidacy Created Successfully!')}</h2>
                  <p className="text-mid text-sm sm:text-base mt-4 leading-relaxed max-w-md mx-auto">
                    {t('contact.successBody1', 'Outstanding, ')}<strong className="text-navy">{successName}</strong>{t('contact.successBody2', '! All Line Foreign Employment Agency has registered your file. Our documentation and embassy operations team will verify your phone and contact you shortly.')}
                  </p>
                  
                  <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                    <button
                      onClick={() => setIsDone(false)}
                      className="bg-gold hover:bg-gold-light text-white px-6 py-3 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer"
                    >
                      {t('common.processAnother', 'Process Another')}
                    </button>
                    <Link to="/">
                      <button className="border-2 border-navy text-navy hover:bg-navy hover:text-white px-6 py-3 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer">
                        {t('common.returnHome', 'Return Home')}
                      </button>
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6" noValidate>
                  
                  {/* Warning strip */}
                  <div className="bg-gold-pale border border-gold/30 rounded-xl p-4.5 flex gap-3 text-navy select-none">
                    <Shield size={20} className="text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm tracking-tight">{t('common.identityAssurance', 'Identity Assurance & Legal Notice')}</h4>
                      <p className="text-[11px] sm:text-xs leading-relaxed mt-0.5 opacity-90">
                        {t('common.identityDesc', 'Please ensure all inputs (especially Full Name and Phone Number) match your physical passport and local Identification Card. No candidate processing fees or visa contract guarantees will be demanded up front.')}
                      </p>
                    </div>
                  </div>

                  {/* Fields Block */}
                  <div className="space-y-5">
                    
                    {/* Block A: Name & Mobile */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="fullname" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('contact.fullName', 'Full Name')} (as in Passport) *
                        </label>
                        <input
                          id="fullname"
                          type="text"
                          placeholder={t('contact.fullNamePlaceholder', 'e.g. Hana Bekele')}
                          {...register('name')}
                          className={`w-full px-4 py-3 bg-light rounded-xl font-semibold text-navy text-xs sm:text-sm border placeholder-navy/40 focus:bg-white focus:ring-2 focus:ring-gold/30 outline-none duration-150 ${
                            errors.name ? 'border-red-500' : 'border-transparent'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1.5 font-semibold">⚠ {errors.name.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phoneNum" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('contact.phone', 'Ethiopian Phone Number')} *
                        </label>
                        <input
                          id="phoneNum"
                          type="tel"
                          placeholder="+251 9XX XXX XXX"
                          {...register('phone')}
                          className={`w-full px-4 py-3 bg-light rounded-xl font-semibold text-navy text-xs sm:text-sm border placeholder-navy/40 focus:bg-white focus:ring-2 focus:ring-gold/30 outline-none duration-150 ${
                            errors.phone ? 'border-red-500' : 'border-transparent'
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1.5 font-semibold">⚠ {errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Block B: WhatsApp & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="whatsappNum" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('contact.whatsapp', 'WhatsApp Number')} (Optional)
                        </label>
                        <input
                          id="whatsappNum"
                          type="tel"
                          placeholder={t('contact.whatsappPlaceholder', 'If different from phone number')}
                          {...register('whatsapp')}
                          className="w-full px-4 py-3 bg-light rounded-xl font-semibold text-navy text-xs sm:text-sm border border-transparent placeholder-navy/40 focus:bg-white outline-none focus:ring-2 focus:ring-gold/35"
                        />
                      </div>

                      <div>
                        <label htmlFor="emailAddr" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('contact.email', 'Email Address')} (Optional)
                        </label>
                        <input
                          id="emailAddr"
                          type="email"
                          placeholder={t('contact.emailPlaceholder', 'employee@gmail.com')}
                          {...register('email')}
                          className={`w-full px-4 py-3 bg-light rounded-xl font-semibold text-navy text-xs sm:text-sm border placeholder-navy/40 focus:bg-white focus:ring-2 focus:ring-gold/30 outline-none duration-150 ${
                            errors.email ? 'border-red-500' : 'border-transparent'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs mt-1.5 font-semibold">⚠ {errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Block C: Select Dropdowns */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label htmlFor="targetDest" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('destinations.title', 'Target Country')} *
                        </label>
                        <select
                          id="targetDest"
                          {...register('destination')}
                          className={`w-full px-3 py-3 bg-light rounded-xl font-bold text-navy/80 text-xs sm:text-sm focus:bg-white border outline-none focus:ring-2 focus:ring-gold/30 duration-150 ${
                            errors.destination ? 'border-red-500' : 'border-transparent'
                          }`}
                        >
                          <option value="">{t('contact.chooseCountry', '-- Country --')}</option>
                          {countries.map((c) => (
                            <option key={c} value={c}>{translateCountry(c)}</option>
                          ))}
                        </select>
                        {errors.destination && (
                          <p className="text-red-500 text-xs mt-1.5 font-semibold">⚠ {errors.destination.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="catField" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('contact.category', 'Job Category')} *
                        </label>
                        <select
                          id="catField"
                          {...register('jobCategory')}
                          className={`w-full px-3 py-3 bg-light rounded-xl font-bold text-navy/80 text-xs sm:text-sm focus:bg-white border outline-none focus:ring-2 focus:ring-gold/30 duration-150 ${
                            errors.jobCategory ? 'border-red-500' : 'border-transparent'
                          }`}
                        >
                          <option value="">{t('contact.chooseCategory', '-- Category --')}</option>
                          {categories.map((c) => (
                            <option key={c.key} value={c.default}>{t(`categories.${c.key}`, c.default)}</option>
                          ))}
                        </select>
                        {errors.jobCategory && (
                          <p className="text-red-500 text-xs mt-1.5 font-semibold">⚠ {errors.jobCategory.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="expField" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                          {t('contact.experience', 'Your Experience')} *
                        </label>
                        <select
                          id="expField"
                          {...register('experience')}
                          className={`w-full px-3 py-3 bg-light rounded-xl font-bold text-navy/80 text-xs sm:text-sm focus:bg-white border outline-none focus:ring-2 focus:ring-gold/30 duration-150 ${
                            errors.experience ? 'border-red-500' : 'border-transparent'
                          }`}
                        >
                          <option value="">{t('contact.chooseExperience', '-- Experience --')}</option>
                          {experiences.map((exp) => (
                            <option key={exp.value} value={exp.value}>{exp.label}</option>
                          ))}
                        </select>
                        {errors.experience && (
                          <p className="text-red-500 text-xs mt-1.5 font-semibold">⚠ {errors.experience.message}</p>
                        )}
                      </div>
                    </div>

                    {/* TextArea Message */}
                    <div>
                      <label htmlFor="detailsInfo" className="block text-navy font-bold text-xs sm:text-sm mb-1.5 uppercase tracking-wide">
                        {t('contact.message', 'Additional Bio & Skills')} (Optional)
                      </label>
                      <textarea
                        id="detailsInfo"
                        rows={4}
                        placeholder={t('contact.messagePlaceholder', 'Describe any special skills...')}
                        {...register('message')}
                        className="w-full px-4 py-3 bg-light rounded-xl font-medium text-navy text-xs sm:text-sm placeholder-navy/40 border border-transparent focus:bg-white focus:ring-2 focus:ring-gold/30 outline-none"
                      />
                    </div>

                  </div>

                  {/* Footer Submit action row */}
                  <div className="pt-4 border-t border-light flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-mid text-xs font-semibold select-none flex items-center gap-1 opacity-80">
                      ✓ {t('common.dataChecked', 'Complete data checked')}
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-gold hover:bg-gold-light text-white px-8 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm tracking-wider uppercase disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform active:scale-97 outline-none"
                    >
                      {isSubmitting ? t('contact.submittingBtn', 'Registering File...') : t('common.sendOnline', 'Send Online Application →')}
                    </button>
                  </div>

                </form>
              )}
            </div>

          </div>
        </div>

      </main>
    </>
  );
}
export default Apply;
