import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'am' | 'ar';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Rich, high-quality translations for English, Amharic, and Arabic
const translations: Record<Language, Record<string, any>> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      destinations: 'Destinations',
      apply: 'Apply',
      contact: 'Contact',
      faq: 'FAQ',
      applyNow: 'Apply Now'
    },
    footer: {
      desc: "Ethiopia's All-Line Employment Gateway — Verified. Legal. Complete. Connecting skilled and dedicated personnel to verified employers worldwide.",
      quickLinks: 'Quick Links',
      ourServices: 'Our Services',
      getInTouch: 'Get In Touch',
      whatsappUs: 'WhatsApp Us',
      rights: 'All Rights Reserved.'
    },
    common: {
      applyNow: 'Apply Online Now',
      talkInPerson: 'Talk In-Person',
      backToHome: 'Backward to home',
      licenseVerified: 'Verified Legal',
      licenseGovt: 'Ethiopian Govt. Compliant'
    },
    hero: {
      badge: 'Ministry Approved Agency',
      title: 'Build a Secure and Legal Career Abroad',
      sub: 'All Line is Ethiopia’s certified global employment agency. We secure verified visa quotas in 15+ countries—100% compliant with the Ministry of Labor and Skills.',
      applyBtn: 'Start Application Now',
      learnMore: 'Our Services',
      safePipeline: '100% Legal Visa Pipelines',
      vettedEmployers: 'Fully Vetted Global Employers',
      compliance: 'Ministry Certified Operations'
    },
    benefits: {
      title: 'Our Licensing Authenticity',
      sub: 'We operate fully inside the law, ensuring legal safety for every candidate.',
      boxTitle: 'Registered Active Status',
      boxDesc: 'Our original physical license is proudly mounted on the wall of our Addis Ababa headquarters. We welcome any applicant to examine our legal certification codes, registration details, or consult with our compliance team in person before signing contracts.'
    },
    stats: {
      placements: 'Placed Candidates',
      destinations: 'Active Countries',
      processTime: 'Average Weeks',
      compliance: 'Compliance Rating'
    },
    howItWorks: {
      title: 'Transparent Processing Steps',
      sub: 'From your first walk-in to landing safely at your destination, we handle everything with care and compliance.',
      step1_title: '1. Free Consultation',
      step1_desc: 'Drop by our center on Bole Road. We map your skills, explain destination guidelines, and outline local average wages.',
      step2_title: '2. Profile Verification',
      step2_desc: 'Assemble your passport, clinical medical files, and police paper. Our compliance team verifies details immediately.',
      step3_title: '3. Legal Contract Signature',
      step3_desc: 'Review your complete work agreement line-by-line, translated into Amharic. Sign only when you are 100% comfortable.',
      step4_title: '4. Departure & Flights',
      step4_desc: 'We manage bios, visa stamps, flights, and prepare your arrival coordinates with the foreign company.'
    },
    services: {
      title: 'Our Professional Services',
      sub: 'Complete, end-to-end recruitment services providing total stability, legal security, and lifelong support.',
      s1_title: 'Job Placement & Matching',
      s1_desc: 'Our specialized recruiting algorithms and consultants evaluate individual work backgrounds, language levels, and geographical desires. We match candidates exclusively with legal positions in hotels, manufacturing plants, construction zones, or certified household structures.',
      s2_title: 'Candidate Consultation',
      s2_desc: 'Any worker can visit our Addis Ababa headquarters for a completely free assessment. We sit down with you to outline the living standards in different countries, expected average monthly wages, security rules, and provide direct feedback on your eligibility.',
      s3_title: 'Employer Verification',
      s3_desc: 'We never send an Ethiopian citizen to an unchecked work environment. Our overseas field agents visit host employers to inspect living housing quarters, access to healthcare clinics, nutritional provisions, relative security baselines, and verify licensing compliance.',
      s4_title: 'Document Processing',
      s4_desc: 'Our operations team handles the complexity of legal administration. We guide you to secure police clearance records, mandatory medical files from approved clinics, biometric registration plates, passport stamp applications, and consulate approvals.',
      s5_title: 'Legal Contract Review',
      s5_desc: 'Before any passport leaves our hands, we review your written agreement word-for-word in Amharic. We clarify exactly your salary, off-duty hours, vacation credits, air-ticket provisions, medical insurance, and termination rights.',
      s6_title: 'Pre-Departure Training',
      s6_desc: 'We ensure you step off the plane fully prepared. Our training center provides basic foreign language lessons (including Arabic guidelines), cultural expectations, host workplace protocols, emotional resilience techniques, and direct flight-security guidance.',
      s7_title: 'Travel Coordination',
      s7_desc: 'We coordinate all aspects of transportation. This includes scheduling flight reservations, securing luggage clearance tags, guiding you through Addis Ababa Bole International Airport security lines, and aligning transit lines directly to your host company.',
      s8_title: 'Post-Arrival Support',
      s8_desc: 'Our legal responsibility does not end when your flight departs. We maintain constant hotlines via Phone and WhatsApp. If any issue arises with your employer, contract details, or local safety, our team coordinates with local embassy officials.',
      fee_title: 'Strict Fee Transparency',
      fee_desc: 'One of the most rampant scams in East Africa is "Upfront Deposit Fraud." At All Line, we do not charge any upfront hidden deposit fees. Initial consultations and candidate profiles are 100% free.',
      fee_bullet: '✓ NO SALARY DEDUCTIONS WITHOUT NOTIFICATION',
      audit_title: 'International Employer Auditing',
      audit_desc: 'We maintain official partner agencies in destination countries who perform on-site background checks before any visa quota can be requested from Ethiopia.',
      audit_bullet: '✓ 100% AUDITED AND ON-SITE SECURED PLACEMENTS'
    },
    destinations: {
      title: 'Destinations & Opportunities',
      sub: 'Compare legally compliant international employment pathways across key global regions.',
      placeholder: 'Search countries (e.g. UAE)',
      all: 'All',
      gulf: 'Gulf Region',
      asia: 'Asia',
      europe: 'Europe & Other',
      noMatch: 'No Destinations Match Your Filter',
      noMatchSub: 'Try typing another country name or resetting region boundaries.',
      resetBtn: 'Reset Filtering Parameters',
      salary: 'Standard Salary',
      duration: 'Visa Duration',
      checklist: 'Mandatory Checklist',
      guar: 'Legal Contract Guaranteed',
      applyBtn: 'Apply Here'
    },
    categories: {
      title: 'Sectors We Recruited',
      sub: 'Browse multiple domains we support with legal documentation and placement services.',
      c1: 'Domestic Helpers',
      c2: 'Construction Crew',
      c3: 'Factory & Assembly',
      c4: 'Hotel & Hospitality',
      c5: 'Healthcare Support',
      c6: 'Agriculture & Farm',
      c7: 'Professional Security',
      c8: 'Technical Maintenance'
    },
    why: {
      title: 'Why Thousands Choose All Line',
      sub: 'We have earned a reputation as the most reliable placement partner through persistent honesty.',
      r1_title: '100% Legal Visas Only',
      r1_desc: 'Every visa is officially stamped by Ethiopian authorities and host country embassies. Zero illegal pathways.',
      r2_title: 'No Salary Deductions',
      r2_desc: 'Your monthly salary is completely yours. We charge no backend hidden recruitment fees from your hard-earned wages.',
      r3_title: '24/7 Welfare Hotline',
      r3_desc: 'Our dedicated team monitors your safe stay. If there are contract breaches, we coordinate embassy interventions directly.',
      r4_title: 'Certified Training Center',
      r4_desc: 'Prepare for your trip with language courses, skill orientations, and travel safety instructions before departure.'
    },
    testimonials: {
      title: 'Candid Welfare Stories',
      sub: 'Read genuine letters from Ethiopian candidates placed safely in international vocations.',
      t1_quote: '"The Amharic contract review made me feel secure. All Line explained everything before I loaded my bags. Today, I am supporting my mother in Addis."',
      t1_worker: 'Hana Bekele',
      t1_country: 'Placed in Dubai, UAE',
      t2_quote: '"Other agencies asked for high upfront cash deposits. All Line was transparent. No hidden charges, legal air tickets, and a verified construction company."',
      t2_worker: 'Yonas Tesfaye',
      t2_country: 'Placed in Riyadh, Saudi Arabia',
      t3_quote: '"Even after landing, the All Line WhatsApp team checked in on my house. When my health was down, they helped talk to my hospital insurer."',
      t3_worker: 'Marta Dejene',
      t3_country: 'Placed in Doha, Qatar'
    },
    cta: {
      title: "Let's Co-create Your Future Career",
      sub: 'Apply online today and let our counsel team match you with official legal employers abroad.'
    },
    faq: {
      title: 'Information Directory',
      sub: 'Find transparent answers to all common questions about licensing compliance, applicant checklists, and post-arrival safety.',
      topics: 'Topics',
      all: 'All Questions',
      legal: 'Legal & Licensing',
      processing: 'Processing & Files',
      support: 'Support & Safety',
      unsolvedTitle: 'Still Have Unsolved Doubts?',
      unsolvedDesc: 'We understand. This is a critical life decision. Call our Kirkos center or drop by for a cup of traditional coffee — no obligations whatsoever.',
      waBtn: 'Chat on WhatsApp Now'
    },
    contact: {
      title: 'Connect With Us',
      sub: 'We welcome candidates, guardians, and employers to visit our compliant offices or reach out via our official communication nodes.',
      label: 'Headquarters Directory',
      branch: 'Kirkos Office Branch, Addis Ababa',
      para: 'Our central admissions and document verification facilities are located along the prestigious Bole Road sector in Addis Ababa, offering access to public transit pipelines.',
      addrLabel: 'Registered Address',
      addrVal: 'Kirkos Sub-City, Ward 04, House No. 240, Bole Road, Around Dembel City Centre, Addis Ababa, Ethiopia',
      hoursLabel: 'Office Hours',
      hoursVal: 'Monday–Saturday: 8:00 AM – 6:00 PM',
      hoursVal2: 'Sunday: Closed for clearances',
      phoneLabel: 'Candidate Helplines',
      emailLabel: 'Official Emails',
      landmarksLabel: 'Bole Road Landmarks',
      landmarksVal: 'Walk 3 minutes from the Dembel City Centre roundabout towards the Olympic Commercial block, our sign boards are visible on the second floor of the certified legal plaza.',
      blueprintLabel: 'Location Blueprint Map',
      blueprintSub: 'Olympic Building ground and 2nd Floor, Off Bole Circle roundabout, Addis Ababa, Ethiopia.'
    },
    apply: {
      back: 'Backward to home',
      card_title: 'Onboarding Intake',
      card_subtitle: 'Provide your profile metadata to initiate visa checks.',
      card_active: 'Intake active',
      success_title: 'Candidacy Created Successfully!',
      success_desc: 'Our documentation and embassy operations team will verify your phone and contact you shortly.',
      success_another: 'Process Another',
      success_btn_home: 'Return Home',
      warning_title: 'Identity Assurance & Legal Notice',
      warning_desc: 'Please ensure all inputs match your physical passport and local Identification Card. No candidate processing fees or visa contract guarantees will be demanded up front.',
      name_label: 'Full Name (as in Passport) *',
      phone_label: 'Ethiopian Phone Number *',
      wa_label: 'WhatsApp Number (Optional)',
      wa_sub: 'If different from phone number',
      email_label: 'Email Address (Optional)',
      dest_label: 'Target Country *',
      cat_label: 'Job Category *',
      exp_label: 'Your Experience *',
      bio_label: 'Additional Bio & Skills (Optional)',
      bio_placeholder: 'Describe any special skills (e.g. basic English, past overseas tours)...',
      submit_btn: 'Send Online Application →',
      submitting_btn: 'Registering File...'
    },
    contact_form: {
      title: 'Send Us a Quick Message',
      sub: 'Our agents reply within 24 hours to help schedule your private consultations.',
      name: 'Your Good Name *',
      phone: 'Phone Number (Ethiopian) *',
      email: 'Email Address',
      subject: 'Subject of Inquiry *',
      msg: 'Your Message / Question *',
      feedback_success: 'Thank you! Your message has been sent successfully.',
      btn: 'Send Message Now',
      submitting_btn: 'Sending...'
    }
  },
  am: {
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኛ',
      services: 'አገልግሎቶች',
      destinations: 'የሥራ መዳረሻዎች',
      apply: 'ያመልክቱ',
      contact: 'ያግኙን',
      faq: 'ጥያቄና መልስ',
      applyNow: 'አሁን ያመልክቱ'
    },
    footer: {
      desc: "የኢትዮጵያ ኦል-ላይን ተመራጭ የውጪ አገር የሥራ ስምሪት — እውነተኛ፣ ሕጋዊና የተሟላ። ጥራትና ብቃት ያላቸውን ሠራተኞችን በዓለም ዙሪያ ካሉ የተረጋገጡ ቀጣሪዎች ጋር እናገናኛለን።",
      quickLinks: 'ጠቃሚ ሊንኮች',
      ourServices: 'አገልግሎቶቻችን',
      getInTouch: 'አድራሻችን',
      whatsappUs: 'በዋትስአፕ ያግኙን',
      rights: 'መብቱ በሕግ የተጠበቀ ነው።'
    },
    common: {
      applyNow: 'በኢንተርኔት አሁን ያመልክቱ',
      talkInPerson: 'በአካል መጥተው ያነጋግሩን',
      backToHome: 'ወደ መነሻ ገጽ ይመለሱ',
      licenseVerified: 'ሕጋዊነቱ የተረጋገጠ',
      licenseGovt: 'ከኢትዮጵያ መንግሥት ሕግ ጋር የሚስማማ'
    },
    hero: {
      badge: 'በሚኒስቴር መሥሪያ ቤት ፈቃድ ያለው ኤጀንሲ',
      title: 'አስተማማኝ እና ሕጋዊ የውጪ አገር የሥራ ዕድል',
      sub: 'ኦል ላይን በኢትዮጵያ የሥራና ክህሎት ሚኒስቴር ሙሉ በሙሉ እውቅና እና ፈቃድ ያገኘ የውጪ አገር የሥራ ስምሪት ኤጀንሲ ነው። ከ15 በላይ በሆኑ አገሮች ውስጥ ተደራሽ የሆኑ ሕጋዊ ቪዛዎችን እናቀርባለን።',
      applyBtn: 'አሁኑኑ ማመልከቻ ይጀምሩ',
      learnMore: 'አገልግሎቶቻችንን ይመልከቱ',
      safePipeline: '15+ ሕጋዊ የቪዛ መስመሮች',
      vettedEmployers: 'የተረጋገጡ የውጪ ቀጣሪዎች',
      compliance: 'እውቅና እና ፈቃድ ያለው አገልግሎት'
    },
    benefits: {
      title: 'የፈቃድ እና ሕጋዊነት ማረጋገጫ',
      sub: 'ለእያንዳንዱ አመልካች ሕጋዊ ደህንነትን ለማረጋገጥ ሙሉ በሙሉ በሕግ ማዕቀፍ ውስጥ እንሰራለን።',
      boxTitle: 'ንቁ እና ተንቀሳቃሽ ሕጋዊ ፈቃድ',
      boxDesc: 'ዋናው ኦሪጅናል የሥራ ፈቃዳችን በአዲስ አበባ በሚገኘው ዋና መሥሪያ ቤታችን ግድግዳ ላይ በክብር ተሰቅሏል። ማንኛውም አመልካች ውል ከመፈረሙ በፊት መጥቶ ፈቃዳችንን መመርመር እና ከሕግ ባለሙያዎቻችን ጋር መወያየት ይችላል።'
    },
    stats: {
      placements: 'የተቀጠሩ አመልካቾች',
      destinations: 'ንቁ የሥራ አገሮች',
      processTime: 'አማካይ የሳምንታት ብዛት',
      compliance: 'የሕግ ታማኝነት ደረጃ'
    },
    howItWorks: {
      title: 'ሕጋዊ የሥራ ሂደት ደረጃዎች',
      sub: 'ከመጀመሪያው የምክር አገልግሎት ጀምሮ እስከ መድረሻዎ ድረስ ሁሉንም ነገሮች በታማኝነት እና በሕጋዊነት እንከታተላለን።',
      step1_title: '1. ነፃ የምክር አገልግሎት',
      step1_desc: 'ቦሌ መንገድ በሚገኘው ቢሮአችን ይምጡ። የእርስዎን ክህሎት በመገምገም ስለሚሄዱበት አገር ደመወዝና የአኗኗር ሁኔታ ዝርዝር ማብራሪያ እንሰጣለን።',
      step2_title: '2. መረጃ ማረጋገጥ',
      step2_desc: 'ፓስፖርትዎን፣ የጤና ምርመራ እና የፖሊስ ማረጋገጫ ፋይሎችን ያዘጋጁ። የባለሙያዎች ቡድናችን መረጃዎን ወዲያውኑ ያረጋግጣል።',
      step3_title: '3. የውል ስምምነት መፈረም',
      step3_desc: 'የተሟላ የሥራ ስምምነት ውልዎን በአማርኛ ተተርጉሞ በዝርዝር ያንቡ። 100% ሙሉ በሙሉ ሲስማሙ ብቻ ውሉን ይፈርማሉ።',
      step4_title: '4. ጉዞ እና በረራ',
      step4_desc: 'የቪዛ ማህተም፣ የበረራ ትኬቶችን እና ሁሉንም የቪዛ ሂደቶች ጨርሰን ከውጭ ቀጣሪ ድርጅት ጋር ጉዞዎን እናስተባብራለን።'
    },
    services: {
      title: 'የሙያ አገልግሎቶቻችን',
      sub: 'ሙሉ አስተማማኝነትን፣ የሕግ ደህንነትን እና የዕድሜ ልክ ድጋፍን የሚሰጡ የተሟሉ የሥራ ቅጥር አገልግሎቶች።',
      s1_title: 'የሥራ ቅጥር እና አመልካች ማዛመድ',
      s1_desc: 'የእርስዎን የሥራ ልምድ፣ የቋንቋ ደረጃ እና ፍላጎት መሠረት በማድረግ በሆቴሎች፣ በፋብሪካዎች፣ በግንባታ ወይም በቤት ውስጥ ሥራዎች ላይ ሕጋዊ የሥራ ዕድል እናዛምዳለን።',
      s2_title: 'ለዕጩዎች የምክር አገልግሎት',
      s2_desc: 'ማንኛውም አመልካች ቦሌ በሚገኘው ዋና መሥሪያ ቤታችን መጥቶ ነፃ የምክር አገልግሎት ማግኘት ይችላል። በተለያዩ አገሮች ያለውን የኑሮ ደረጃ፣ አማካይ ደመወዝ እና የደህንነት ደንቦችን እናስረዳለን።',
      s3_title: 'የቀጣሪ ድርጅት ማረጋገጫ',
      s3_desc: 'የኢትዮጵያ ዜጎችን ካልተረጋገጠ ቀጣሪ ጋር አናገናኝም። በውጭ አገራት ያሉ ወኪሎቻችን የቀጣሪውን ደህንነት፣ የመኖርያ ቤት እና የህክምና አገልግሎቶችን በአካል ሄደው ያረጋግጣሉ።',
      s4_title: 'የሰነዶች አጠቃላይ ሂደት',
      s4_desc: 'የትራንስፖርት፣ የጤና ምርመራ፣ የደህንነት ማረጋገጫ፣ የቪዛ ሂደቶች እና የኤምባሲ ማህተም ሥራዎችን ሁሉ የእኛ የክሊራንስ ቡድን ያከናውናል።',
      s5_title: 'የውል ስምምነት መመርመር',
      s5_desc: 'ፓስፖርት እጅዎ ላይ ከመድረሱ በፊት፣ የተጻፈውን ስምምነት በአማርኛ ቃል በቃል እንገመግማለን። ደመወዝዎን፣ የዕረፍት ጊዜዎን እና መብቶችዎን በግልጽ እናስረዳለን።',
      s6_title: 'ከጉዞ በፊት የሚሰጥ ስልጠና',
      s6_desc: 'ሙሉ ዝግጅት እንዲኖርዎት እናደርጋለን። መሰረታዊ የቋንቋ ትምህርቶች (አረብኛን ጨምሮ)፣ የባህል ሁኔታዎች፣ የስራ ገበታ ደንቦች እና የስነ-ልቦና ዝግጅት ስልጠናዎችን እንሰጣለን።',
      s7_title: 'የጉዞ ትራንስፖርት ዝግጅት',
      s7_desc: 'የበረራ ቦታ ማስያዝ፣ የሻንጣ ክብደት መቆጣጠር፣ እና ቦሌ አየር ማረፊያ ያሉ ሂደቶችን በማገዝ በቀጥታ ወደሚሠሩበት ቀጣሪ ድርጅት በሰላም እንዲደርሱ እናደርጋለን።',
      s8_title: 'ከጉዞ በኋላ የሚደረግ ክትትል',
      s8_desc: 'እርስዎ አገር ከቀየሩ በኋላ ኃላፊነታችን አያበቃም። በስልክ እና በዋትስአፕ የ24 ሰዓት የስልክ መስመር አለን። ከቀጣሪው ጋር ችግር ከተፈጠረ ከኢምባሲ ጋር በመሆን መብትዎን እናስከብራለን።',
      fee_title: 'ግልጽ እና ታማኝ ክፍያ',
      fee_desc: 'በምስራቅ አፍሪካ ትልቁ ማጭበርበር "ያለቅድመ ክፍያ ገንዘብ መቀበል" ነው። በኦል ላይን ኤጀንሲ ምንም ዓይነት የተደበቀ ቅድመ ክፍያ አንጠይቅም። የመጀመሪያው የምክር አገልግሎት ሙሉ በሙሉ ነፃ ነው።',
      fee_bullet: '✓ ያለእርስዎ ማሳወቂያ እና ስምምነት ምንም አይነት የደመወዝ ቅናሽ አይደረግም',
      audit_title: 'የቀጣሪዎች ጥብቅ ፍተሻ',
      audit_desc: 'ቪዛ ከኢትዮጵያ ከመጠየቁ በፊት በሄዱበት አገር ያሉ ወኪሎቻችን የቀጣሪውን የኢንሹራንስ እና የመኖሪያ ሁኔታ በአካል ፍተሻ ያደርጋሉ።',
      audit_bullet: '✓ 100% የተረጋገጡ እና በአካል የተፈተሹ አስተማማኝ ቅጥሮች'
    },
    destinations: {
      title: 'የሥራ መዳረሻዎች እና ዕድሎች',
      sub: 'በተለያዩ የዓለም ክፍሎች ያሉ ሕጋዊ የውጪ አገር የሥራ ዕድሎችን እዚህ ያነጻጽሩ።',
      placeholder: 'አገር ይፈልጉ (ለምሳሌ ዱባይ)',
      all: 'ሁሉም',
      gulf: 'የባህረ ሰላጤ አገራት',
      asia: 'እስያ',
      europe: 'አውሮፓ እና ሌሎች',
      noMatch: 'ከፍለጋዎ ጋር የሚዛመድ አገር አልተገኘም',
      noMatchSub: 'እባክዎ ሌላ አገር ይፈልጉ ወይም አውታረ መረቡን ያስተካክሉ።',
      resetBtn: 'የፍለጋ ማጣሪያዎችን ያስተካክሉ',
      salary: 'መደበኛ ደመወዝ',
      duration: 'የቪዛ ቆይታ',
      checklist: 'የግድ የሚያስፈልጉ ሰነዶች',
      guar: 'ሕጋዊ ውል የተረጋገጠለት',
      applyBtn: 'እዚህ ያመልክቱ'
    },
    categories: {
      title: 'የምናሰማራባቸው የሥራ ዘርፎች',
      sub: 'በሕጋዊ ሰነድ እና በስራ ማዛመድ አገልግሎት የምንደግፋቸውን የተለያዩ የሙያ መስኮች ይመልከቱ።',
      c1: 'የቤት ውስጥ ሥራዎች',
      c2: 'የግንባታ ሠራተኞች',
      c3: 'የፋብሪካ ሥራዎች',
      c4: 'የሆቴልና የእንግዳ ተቀባይነት',
      c5: 'የህክምና ረዳቶች',
      c6: 'ግብርና እና እርሻ ሥራዎች',
      c7: 'የሙያ ደህንነት ጥበቃ',
      c8: 'ቴክኒካዊ ጥገናዎች'
    },
    why: {
      title: 'ለምን በሺዎች የሚቆጠሩ ኦል ላይንን መረጡ?',
      sub: 'በታማኝነት እና በቅንነት ባከናወናቸው ሥራዎች በአስተማማኝነታችን ዝናን አትርፈናል።',
      r1_title: '100% ሕጋዊ ቪዛዎች ብቻ',
      r1_desc: 'እያንዳንዱ ቪዛ በኢትዮጵያ መንግስት እና በተቀባይ አገር ኤምባሲ የታተመ ነው። ሕገ-ወጥ መንገድን በፍጹም አንጠቀምም።',
      r2_title: 'የደመወዝ ቅናሽ የለም',
      r2_desc: 'የሚያገኙት ደመወዝ ሙሉ በሙሉ የእርስዎ ነው። ከሚያገኙት ልፋት ላይ ምንም ዓይነት የተደበቀ ኮሚሽን አንቆርጥም።',
      r3_title: 'የ24 ሰዓት የደህንነት ክትትል',
      r3_desc: 'የእርስዎን ደህንነት በየጊዜው እንከታተላለን። የውል ጥሰት ከተፈጠረ ከኤምባሲ ጋር በመሆን ችግሩን እንፈታለን።',
      r4_title: 'የሰለጠኑ አመልካቾች',
      r4_desc: 'ከጉዞዎ በፊት መሰረታዊ የቋንቋ፣ የባህል እና የጉዞ ደህንነት ስልጠናዎችን እንሰጣለን።'
    },
    testimonials: {
      title: 'የአመልካቾች እውነተኛ ታሪክ',
      sub: 'በሕጋዊ መንገድ በኤጀንሲያችን በኩል ተቀጥረው መኖርያቸውን ስላሻሻሉ አመልካቾች ምስክርነት።',
      t1_quote: '"የአማርኛ ውል ዝርዝር ሁኔታዎችን በደንብ ማስረዳታቸው ደህንነት እንዲሰማኝ አድርጓል። ከመጓዜ በፊት ሁሉንም ነገር ገልጸውልኛል። ዛሬ በአዲስ አበባ የምትኖረውን እናቴን እየረዳሁ ነው።"',
      t1_worker: 'ሃና በቀለ',
      t1_country: 'ዱባይ፣ ዩናይትድ አረብ ኤምሬትስ',
      t2_quote: '"ሌሎች ኤጀንሲዎች ከፍተኛ ቅድመ ክፍያ ጠይቀውኝ ነበር። ኦል ላይን ግን በጣም ታማኝ ነው። ምንም የተደበቀ ክፍያ ሳልከፍል ሕጋዊ የአየር ትኬት አግኝቼ በግንባታ ድርጅት ውስጥ እየሠራሁ ነው።"',
      t2_worker: 'ዮናስ ተስፋዬ',
      t2_country: 'ሪያድ፣ ሳውዲ አረቢያ',
      t3_quote: '"አገር ከቀየርኩ በኋላም ቢሆን የኦል ላይን ቡድን በዋትስአፕ ደህንነቴን ይጠይቀኛል። በታመምኩ ጊዜ የጤና ዋስትናዬን እንድጠቀም ረድተውኛል።"',
      t3_worker: 'ማርታ ደጀኔ',
      t3_country: 'ዶሃ፣ ቃታር'
    },
    cta: {
      title: 'የወደፊት ህይወትዎን አብረን እንገንባ',
      sub: 'ዛሬውኑ በኢንተርኔት ያመልክቱ እና የእኛ አማካሪዎች ከሕጋዊ የውጪ አገር ቀጣሪዎች ጋር ያገናኙዎት።'
    },
    faq: {
      title: 'ጠቃሚ መረጃዎች ማህደር',
      sub: 'ስለ ፈቃድ ሕጋዊነት፣ ስለሚያስፈልጉ ሰነዶች እና ስለ አመልካቾች ደህንነት ለሚነሱ ጥያቄዎች ግልጽ መልሶችን እዚህ ያግኙ።',
      topics: 'ርዕሶች',
      all: 'ሁሉም ጥያቄዎች',
      legal: 'ሕጋዊነትና ፈቃድ',
      processing: 'ሂደቶች እና ዶክመንቶች',
      support: 'ክትትል እና ደህንነት',
      unsolvedTitle: 'ሌላ ያልተመለሰ ጥያቄ አለዎት?',
      unsolvedDesc: 'ይህ በጣም ወሳኝ የህይወት ውሳኔ መሆኑን እንረዳለን። ቦሌ በሚገኘው ቢሮአችን በመምጣት ባህላዊ ቡና እየጠጡ ያነጋግሩን።',
      waBtn: 'በዋትስአፕ አሁኑኑ ያነጋግሩን'
    },
    contact: {
      title: 'ያግኙን',
      sub: 'እጩ አመልካቾች፣ ወላጆች እና አጋሮች ቢሮአችን መጥተው እንዲያነጋግሩን በደስታ እንቀበላለን።',
      label: 'የዋና ቢሮ አድራሻ',
      branch: 'ቂርቆስ ቅርንጫፍ ቢሮ፣ አዲስ አበባ',
      para: 'የሰነድ ማረጋገጫ እና የመጀመሪያ ምዝገባ ማዕከላችን አዲስ አበባ ቦሌ መንገድ ደምበል ሲቲ ሴንተር አቅራቢያ ምቹ ቦታ ላይ ይገኛል።',
      addrLabel: 'ትክክለኛ አድራሻ',
      addrVal: 'ቂርቆስ ክፍለ ከተማ፣ ወረዳ 04፣ የቤት ቁጥር 240፣ ቦሌ መንገድ፣ ደምበል ሲቲ ሴንተር አቅራቢያ፣ አዲስ አበባ፣ ኢትዮጵያ',
      hoursLabel: 'የሥራ ሰዓት',
      hoursVal: 'ከሰኞ እስከ ቅዳሜ: ከጠዋቱ 2:00 ሰዓት እስከ ማታ 12:00 ሰዓት',
      hoursVal2: 'እሁድ: ቢሮ ዝግ ነው',
      phoneLabel: 'የደንበኞች አገልግሎት',
      emailLabel: 'ኢሜይል አድራሻ',
      landmarksLabel: 'አቅጣጫ ጠቋሚ ምልክቶች',
      landmarksVal: 'ከደምበል ሲቲ ሴንተር አደባባይ ወደ ኦሊምፒክ የንግድ ህንጻዎች በኩል የ3 ደቂቃ የእግር መንገድ ሲጓዙ፣ በደረጃ በጠበቀው ሕጋዊ ፕላዛ ሁለተኛ ፎቅ ላይ የኤጀንሲያችንን ታፔላ ያገኛሉ።',
      blueprintLabel: 'የካርታ ዝርዝር',
      blueprintSub: 'ኦሊምፒክ ህንጻ የምድር እና ሁለተኛ ፎቅ፣ ቦሌ አደባባይ አቅራቢያ፣ አዲስ አበባ፣ ኢትዮጵያ።'
    },
    apply: {
      back: 'ወደ መነሻ ገጽ ይመለሱ',
      card_title: 'የአመልካቾች ቅጽ ምዝገባ',
      card_subtitle: 'የቪዛ ሂደቶችን ለመጀመር እባክዎ የእርስዎን መረጃ ያስገቡ።',
      card_active: 'ዝግጁ ነው',
      success_title: 'ማመልከቻዎ በተሳካ ሁኔታ ተመዝግቧል!',
      success_desc: 'የሰነድ አስተባባሪ ቡድናችን መረጃዎን በማጣራት በሚቀጥሉት ሰዓታት ውስጥ በስልክ ያነጋግርዎታል።',
      success_another: 'ሌላ አመልካች መዝግብ',
      success_btn_home: 'ወደ መነሻ ገጽ',
      warning_title: 'የግንዛቤ ማስጨበጫ እና የሕግ ማስታወሻ',
      warning_desc: 'እባክዎ የሚያስገቡት ስም እና ስልክ ከፓስፖርትዎ እና ከቀበሌ መታወቂያዎ ጋር በትክክል መጣጣማቸውን ያረጋግጡ። ምንም ዓይነት ቅድመ ክፍያ አንጠይቅም።',
      name_label: 'ሙሉ ስም (በፓስፖርት ላይ እንዳለው) *',
      phone_label: 'የኢትዮጵያ ስልክ ቁጥር *',
      wa_label: 'የዋትስአፕ ስልክ ቁጥር (ከተፈለገ)',
      wa_sub: 'ከሰማያዊው ስልክ የተለየ ከሆነ',
      email_label: 'ኢሜይል አድራሻ (ካለዎት)',
      dest_label: 'መሄድ የሚፈልጉት አገር *',
      cat_label: 'የሥራ ዘርፍ *',
      exp_label: 'የሥራ ልምድ *',
      bio_label: 'ተጨማሪ ችሎታ እና ማብራሪያ (ከተፈለገ)',
      bio_placeholder: 'ሊጠቅሙ የሚችሉ ክህሎቶችን ይግለጹ (ለምሳሌ እንግሊዝኛ ቋንቋ፣ ከዚህ በፊት በውጪ አገር የሠሩበት)...',
      submit_btn: 'ማመልከቻውን ላክ →',
      submitting_btn: 'በመመዝገብ ላይ...'
    },
    contact_form: {
      title: 'ፈጣን መልዕክት ይላኩልን',
      sub: 'ባለሙያዎቻችን ለምክር ቀጠሮ ለማመቻቸት በ24 ሰዓት ውስጥ ምላሽ ይሰጡዎታል።',
      name: 'ሙሉ ስምዎ *',
      phone: 'የስልክ ቁጥር (ኢትዮጵያ) *',
      email: 'ኢሜይል አድራሻ',
      subject: 'የጉዳዩ ርዕስ *',
      msg: 'መልዕክትዎ / ጥያቄዎ *',
      feedback_success: 'እናመሰግናለን! መልእክትዎ በተሳካ ሁኔታ ተልኳል።',
      btn: 'መልዕክቱን ላክ',
      submitting_btn: 'በመላክ ላይ...'
    }
  },
  ar: {
    nav: {
      home: 'الصفحة الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      destinations: 'وجهات العمل',
      apply: 'قدم الآن',
      contact: 'اتصل بنا',
      faq: 'الأسئلة الشائعة',
      applyNow: 'قدم الآن'
    },
    footer: {
      desc: "بوابة التوظيف الين الإيثيوبية — موثوقة مرخصة متكاملة. نربط العمال المهرة والمتفانين بأصحاب العمل المعتمدين حول العالم.",
      quickLinks: 'روابط سريعة',
      ourServices: 'خدماتنا',
      getInTouch: 'اتصل بنا',
      whatsappUs: 'راسلنا على واتساب',
      rights: 'جميع الحقوق محفوظة.'
    },
    common: {
      applyNow: 'قدم طلبك عبر الإنترنت الآن',
      talkInPerson: 'تحدث معنا شخصياً',
      backToHome: 'العودة إلى الصفحة الرئيسية',
      licenseVerified: 'مرخص رسمياً',
      licenseGovt: 'متوافق مع قوانين الحكومة الإثيوبية'
    },
    hero: {
      badge: 'وكالة معتمدة من وزارة العمل والمهارات',
      title: 'ابنِ مسيرة مهنية آمنة وقانونية في الخارج',
      sub: 'أول لاين هي وكالة التوظيف العالمية المعتمدة في إثيوبيا. نوفر حصص تأشيرات وإجراءات معتمدة في أكثر من 15 دولة بامتثال كامل لوزارة العمل والمهارات.',
      applyBtn: 'ابدأ تقديم الطلب الآن',
      learnMore: 'خدماتنا الاحترافية',
      safePipeline: 'مسارات تأشيرات قانونية بالكامل',
      vettedEmployers: 'أصحاب عمل موثوقين ومفحوصين',
      compliance: 'عمليات معتمدة من الوزارة الإثيوبية'
    },
    benefits: {
      title: 'موثوقية وتراخيص الوكالة',
      sub: 'نعمل بامتثال كامل للقوانين، لضمان السلامة القانونية لكل مرشح.',
      boxTitle: 'حالة ترخيص نشطة ومعتمدة',
      boxDesc: 'رخصتنا الأصلية معلقة بفخر في مقرنا الرئيسي في أديس أبابا. نرحب بأي متقدم لزيارة مكتبنا وفحص وثائق الترخيص والتحدث مع مستشارنا القانوني قبل توقيع أي عقود.'
    },
    stats: {
      placements: 'المرشحين الذين توظيفهم',
      destinations: 'الدول النشطة',
      processTime: 'متوسط الأسابيع للإجراءات',
      compliance: 'تقييم الامتثال القانوني'
    },
    howItWorks: {
      title: 'خطوات إجرائية شفافة',
      sub: 'من استشارتك الأولى وحتى وصولك بأمان إلى وجهتك، نتعامل مع كل شيء بعناية وامتثال قانوني.',
      step1_title: '١. استشارة مجانية',
      step1_desc: 'تفضل بزيارة مركزنا في شارع بول. نحدد مهاراتك ونشرح الميزات والأجور المتوقعة.',
      step2_title: '٢. فحص وتدقيق الملف',
      step2_desc: 'أحضر جواز سفرك والفحوصات الطبية المعتمدة وصحيفة الحالة الجنائية. يدقق فريقنا بالوثائق فوراً.',
      step3_title: '٣. توقيع العقد قانونياً',
      step3_desc: 'راجع اتفاقية عملك بالكامل بنداً بنداً، والمترجمة إلى اللغة الأمهرية. لا توقع إلا عندما تكون راضياً تماماً.',
      step4_title: '٤. المغادرة والرحلات الجوية',
      step4_desc: 'ندير البصمات، وملصقات التأشيرة، وتذاكر الطيران، وننسق استقبالك مع الشركة في بلد العمل.'
    },
    services: {
      title: 'خدماتنا المهنية المعتمدة',
      sub: 'خدمات توظيف شاملة ومتكاملة توفر الأمان القانوني التام، والدعم المستدام.',
      s1_title: 'مطابقة وتنسيق الوظائف',
      s1_desc: 'تقيم خوارزمياتنا ومستشارونا تخصصك، واللغة، ورغبتك الجغرافية. نطابق المرشحين حصرياً مع وظائف معتمدة وقانونية بفنادق أو مصانع أو إنشاءات أو منازل مرخصة.',
      s2_title: 'الاستشارة المهنية للمرشحين',
      s2_desc: 'يمكن لأي عامل زيارة مقرنا في أديس أبابا للحصول على تقييم مجاني بالكامل. نجلس معك لمناقشة مستويات المعيشة والأجور المتوسطة في دول الخليج والقوانين المتبعة.',
      s3_title: 'التحقق من صاحب العمل والجهات الخارجية',
      s3_desc: 'لا نرسل مواطناً إثيوبياً إلى بيئة عمل غير مدروسة. يزور وكلاؤنا الخارجيون مقر العمل للمطالبة بسكن لائق، رعاية صحية ملائمة ووسائل تغذية ومعايير أمنية.',
      s4_title: 'معالجة وتخليص المستندات',
      s4_desc: 'يتولى فريق العمليات تعقيد الشؤون الإدارية القانونية. نوجهك لتأمين التقارير الأمنية ووزارة الصحة والفحوص الطبية المعتمدة والبصمات وتأشيرات السفارة.',
      s5_title: 'مراجعة قانونية لعقود العمل',
      s5_desc: 'قبل إرسال جواز السفر، نراجع اتفاقيتك المكتوبة كلمة بكلمة باللغة الأمهرية. نوضح الراتب وساعات الفراغ والإجازات والرحلات الجوية والتأمين الصحي والتسوية القانونية ግልጽ ውል ነው።',
      s6_title: 'التدريب والتأهيل قبل السفر',
      s6_desc: 'نضمن لك مغادرة الطائرة باستعداد مسبق. يوفر مركز تدريبنا دورات لغوية (بما في ذلك اللغة العربية)، التوقعات الثقافية، قوانين وتوجيهات السلامة وتدريبات نفسية.',
      s7_title: 'إدارة وتنسيق السفر والرحلات',
      s7_desc: 'ننسق جميع تفاصيل النقل والرحلات من حجز التذاكر، فحص الأمتعة، وتوجيهك عبر بوابة مطار بول الدولي وتأمين وصولك إلى الشركة المضيفة.',
      s8_title: 'المتابعة والدعم بعد الوصول',
      s8_desc: 'مسؤوليتنا القانونية لا تنتهي بإقلاع الطائرة. نحن نوفر خط ساخن 24/7 عبر الهاتف والتواصل بـ واتساب. إذا واجهت مشكلة مع صاحب العمل، ننسق مع السفارة فوراً لضمان حقوقك.',
      fee_title: 'شفافية الرسوم التامة',
      fee_desc: 'تعتبر عمليات احتيال السداد المالي المسبق من أكبر العواقب لملفات التوظيف. في وكالة أول لاين، لا توجد أي رسوم أو إيداعات غامضة مسبقة. الاستشارات وملامح الترشيح مجانية 100%.',
      fee_bullet: '✓ لا توجد خصومات على الرواتب دون إشعار مسبق مكتوب وتراضي تام',
      audit_title: 'التدقيق والتحقيق على أصحاب العمل',
      audit_desc: 'نتعامل مع وكالات شريكة رسمية في بلدان العمل للتحقق من المكاتب والشركات ميدانياً قبل تفويض تأشيرات العمال من إثيوبيا.',
      audit_bullet: '✓ وظائف مأمونة ومفحوصة ميدانياً 100%'
    },
    destinations: {
      title: 'الوجهات والفرص الدولية',
      sub: 'قارن مسارات التوظيف القانونية والآمنة في مختلف دول العالم.',
      placeholder: 'البحث عن دولة (مثال: الإمارات)',
      all: 'الكل',
      gulf: 'منطقة الخليج العربي',
      asia: 'آسيا',
      europe: 'أوروبا وغيرها',
      noMatch: 'لا توجد وجهة مطابقة لعملية البحث',
      noMatchSub: 'يرجى محاولة وضع اسم بلد آخر أو تصفير تصفية المناطق.',
      resetBtn: 'تحديث معايير البحث والتصفية',
      salary: 'الراتب المعتمد والوسطي',
      duration: 'مدة صلاحية التأشيرة',
      checklist: 'الوثائق والمستندات المطلوبة',
      guar: 'عقد عمل قانوني مضمون',
      applyBtn: 'قدم طلبك هنا'
    },
    categories: {
      title: 'القطاعات التي نوظف فيها',
      sub: 'تصفح المجالات والمهن المختلفة التي ندعم توثيقها ومسارات عملها الرسمية بالخارج.',
      c1: 'العمالة المنزلية',
      c2: 'قطاع البناء والتشييد',
      c3: 'العمالة الفنية والمصانع',
      c4: 'الفنادق والضيافة',
      c5: 'الرعاية الصحية المساندة',
      c6: 'الزراعة والمزارع',
      c7: 'الأمن والحراسة المهنية',
      c8: 'الفنيين وأعمال الصيانة'
    },
    why: {
      title: 'لماذا يختار الآلاف وكالة أول لاين؟',
      sub: 'بنينا سمعتنا كأكثر الشركاء دقة بالتوظيف في إثيوبيا من خلال الصدق التام المتواصل.',
      r1_title: 'تأشيرات وقنوات رسمية ١٠٠%',
      r1_desc: 'كل تأشيرة معتمدة ومختومة رسمياً بالوزارة الإثيوبية وسفارات دول العمل. تصفير تام لقنوات الهجرة غير النظامية.',
      r2_title: 'صفر اقتطاعات من الرواتب',
      r2_desc: 'راتبك الشهري حقك بالكامل. لا نفرض مبالغ مستقطعة خفية من جهد العامل وعرق جبينه الشريف.',
      r3_title: 'خطوط ساخنة لحماية العامل 24/7',
      r3_desc: 'نتابع سلامتك وأحوالك بانتظام، وفي حال الإخلال بالعقود، ننسق تدخل السفارة مباشرة.',
      r4_title: 'مركز تدريب وخبرات عالمية',
      r4_desc: 'تهيأ لرحلتك التوظيفية بتعلم لغات البلد، الإرشادات وسلوكيات العمل قبل السفر برعاية خبراء.'
    },
    testimonials: {
      title: 'قصص نجاح ورعاية عادلة',
      sub: 'اقرأ رسائل حقيقية من المرشحين الإثيوبيين الذين تم توظيفهم وتوفير حياة كريمة لعائلاتهم.',
      t1_quote: '"مراجعة العقد باللغة الأمهرية جعلتني أشعر بالأمان. شرح لي منسقو أول لاين كل شيء قبل السفر، واليوم أدعم والدتي وأسرتي في أديس أبابا."',
      t1_worker: 'هناء بيكيلي',
      t1_country: 'تم توظيفها في دبي، الإمارات',
      t2_quote: '"طلبت مني وكالات أخرى رسوماً مسبقة غامضة. أول لاين كانت شفافة تماماً وعملت معي بتبسيط. السفر آمن وقانوني عبر شركة إنشاءات موثوقة."',
      t2_worker: 'يونس تسفاي',
      t2_country: 'تم توظيفه في الرياض، السعودية',
      t3_quote: '"حتى بعد السفر، كان منسقو أول لاين يتابعون معي بالواتساب للاطمئنان على السكن. تواصلوا معي للمساعدة بالتأمين الطبي حين أصبت بوعكة صحية."',
      t3_worker: 'مارتا ديجيني',
      t3_country: 'تم توظيفها في الدوحة، قطر'
    },
    cta: {
      title: 'دعنا نبني مستقبلك المهني معاً',
      sub: 'قدم طلبك الإلكتروني اليوم وسيتولى فريقنا المهني مطابقة وثائقك والتواصل المباشر بأصحاب العمل بالخارج.'
    },
    faq: {
      title: 'أرشيف المعلومات والاستفسارات',
      sub: 'اعثر على إجابات واضحة وشفافة لجميع الأسئلة والبنود الإجرائية وتراخيص الوكالة المعتمدة رسميًا.',
      topics: 'قائمة المواضيع',
      all: 'جميع الاستفسارات والأسئلة',
      legal: 'التراخيص والشرعية القانونية',
      processing: 'الأوراق والمعاملات والإجراءات',
      support: 'الأمان والمتابعة والخطوط الساخنة',
      unsolvedTitle: 'هل لديك أسئلة أخرى لم تتم الإجابة عنها؟',
      unsolvedDesc: 'نحن نتفهم صعوبة وخطورة هذا القرار في حياتك. اتصل بفرع كيركوس أو تفضل لزيارتنا لشرب فنجان قهوة إثيوبية طازجة والدردشة دون أي التزامات مسبقة.',
      waBtn: 'دردش معنا في واتساب الآن'
    },
    contact: {
      title: 'تواصل معنا بشكل مباشر',
      sub: 'نرحب بجميع المرشحين، أولياء الأمور، وأصحاب العمل لزيارة مكتبنا الرسمي والتواصل عبر قنواتنا المعتمدة.',
      label: 'دليل المقر الرئيسي للوكالة',
      branch: 'مكتب Kirkos الفرعي، أديس أبابا',
      para: 'تقع منشآت القبول وتدقيق الوثائق التابعة لنا على طول قطاع شارع بول المرموق في أديس أبابا مع توفر مواقف ومرونة في الوصول والمواصلات العامة.',
      addrLabel: 'العنوان القانوني الرائد',
      addrVal: 'ملتقى Kirkos الفرعي، قطاع 04، مكتب رقم 240، طريق بول، محاذاة ديمبل سيتي سنتر، أديس أبابا، إثيوبيا',
      hoursLabel: 'ساعات العمل الرسمية',
      hoursVal: 'الإثنين - السبت: ٨:٠٠ صباحاً - ٦:٠٠ مساءً',
      hoursVal2: 'الأحد: مغلق لأعمال الفحوص الإدارية والسفارة',
      phoneLabel: 'خطوط مساعدة المرشحين',
      emailLabel: 'البريد الإلكتروني للوكالة',
      landmarksLabel: 'علامات دلالة للوصول بشارع بول',
      landmarksVal: 'امشِ مسافة ٣ دقائق من دوار ديمبل سيتي سنتر باتجاه مجمع أولمبيك التجاري، تظهر لوحة وكالة أول لاين بالطابق الثاني بالبلازا القانونية المعتمدة.',
      blueprintLabel: 'خارطة التخطيط الإرشادي اللوجستي',
      blueprintSub: 'مبنى أولمبيك، الطابق الأرضي والطابق الثاني، بالقرب من دوار بول، أديس أبابا، إثيوبيا.'
    },
    apply: {
      back: 'الرجوع إلى الصفحة الرئيسية',
      card_title: 'استمارة استلام الطلبات',
      card_subtitle: 'قدم معلومات ملفك الأساسية للبدء بدراسة وقبول تأشيرتك وسفرك.',
      card_active: 'تلقي الطلبات نشط حالياً',
      success_title: 'تم تسجيل ملفك بنجاح تام!',
      success_desc: 'سيتولى قسم العلاقات الإدارية وتدقيق المعاملات مراجعة هاتفك للاتصال الهاتفي السريع بك وتأكيد خطوات المقابلة.',
      success_another: 'تسجيل طلب ومرشح جديد',
      success_btn_home: 'العودة للرئيسية',
      warning_title: 'إشعار الضمان والمصداقية القانونية',
      warning_desc: 'يرجى التأكد من مطابقة اسمك وهاتفك للتفاصيل المسجلة بـ جواز السفر الرسمي وبطاقة هويتك المحلية في إثيوبيا. لا توجد قروض أو دفعات مقدمة غامضة للملف.',
      name_label: 'الاسم الكامل الثنائي أو الثلاثي (كما بجواز السفر) *',
      phone_label: 'رقم الهاتف الإثيوبي للمرشح *',
      wa_label: 'رقم واتساب الفعال (اختياري)',
      wa_sub: 'إذا كان يختلف عن رقم هاتفك للمكالمات',
      email_label: 'البريد الإلكتروني للوجاهات (اختياري)',
      dest_label: 'بلد العمل المفضل لديك *',
      cat_label: 'قطاع وتخصص العمل *',
      exp_label: 'متوسط الخبرة المهنية المتوفرة *',
      bio_label: 'معلومات كفاءة إضافية ولغات (اختياري)',
      bio_placeholder: 'اكتب مهارات أخرى متميزة تمتلكها (لغة إنجليزية، أعمال صيانة، التوظيف في السفر السابق بالخارج)...',
      submit_btn: 'إرسال وتسجيل المعاملة إلكترونياً ←',
      submitting_btn: 'معالجة وتسجيل طلبك بالخوادم...'
    },
    contact_form: {
      title: 'راسلنا مباشرة وبشكل سريع',
      sub: 'سيرد مستشارونا الإداريون في غضون ٢٤ ساعة لترتيب مقابلات خاصة ومجانية لك لمستقبلك.',
      name: 'اسم المتقدم الكامل *',
      phone: 'رقم الهاتف الإثيوبي *',
      email: 'البريد الإلكتروني',
      subject: 'موضوع الاستفسار المعين *',
      msg: 'تفاصيل رسالتك أو استفسارك القانوني *',
      feedback_success: 'شكرًا جزيلاً لك! تم إرسال رسالتك وقبول إدراجها بنجاح تفوق ممتاز.',
      btn: 'إرسال رسالتي الآن',
      submitting_btn: 'جاري الإرسال والمعالجة...'
    }
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Use localStorage to persist language choice
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('allline_language');
    if (saved === 'en' || saved === 'am' || saved === 'ar') {
      return saved as Language;
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('allline_language', lang);
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  // Apply direction and language code to html element
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', dir);
    html.setAttribute('lang', language);
    
    // Switch dynamic alignment classes on body if needed
    if (language === 'ar') {
      html.classList.add('rtl-active');
      html.classList.remove('ltr-active');
    } else {
      html.classList.add('ltr-active');
      html.classList.remove('rtl-active');
    }
  }, [language, dir]);

  // safe lookup translation utility
  const t = (key: string): string => {
    const keys = key.split('.');
    let current: any = translations[language];

    for (const k of keys) {
      if (current && current[k] !== undefined) {
        current = current[k];
      } else {
        // Safe fallback down to English
        let fallbackCurrent: any = translations['en'];
        let foundFallback = true;
        for (const fk of keys) {
          if (fallbackCurrent && fallbackCurrent[fk] !== undefined) {
            fallbackCurrent = fallbackCurrent[fk];
          } else {
            foundFallback = false;
            break;
          }
        }
        return foundFallback ? fallbackCurrent : key;
      }
    }

    return typeof current === 'string' ? current : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
