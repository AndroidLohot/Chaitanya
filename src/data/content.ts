import { ALL_STATE_OPTIONS, ALL_STATE_PORTALS } from './states';

export type Lang = 'en' | 'mr' | 'hi';
export type ThemeMode = 'light' | 'dark' | 'high-contrast';
export type PortalCategory = 'all' | 'id' | 'financial' | 'education' | 'rehab' | 'services' | 'state';
export type DisabilityType =
  | 'all'
  | 'locomotor'
  | 'visual'
  | 'hearing'
  | 'intellectual'
  | 'autism'
  | 'multiple';

export type LocalizedText = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export interface PortalItem {
  id: string;
  scope: 'central' | 'state';
  stateCode?: string;
  stateName?: LocalizedText;
  category: Exclude<PortalCategory, 'all' | 'state'>;
  name: LocalizedText;
  department: LocalizedText;
  domainLabel: string;
  url: string;
  helpline: string;
  helplineTel: string;
  helplineNote: LocalizedText;
  email?: string;
  whatsappBot?: string;
  lastVerified?: string;
  disabilityTypes?: DisabilityType[];
  summary: LocalizedText;
  highlights: LocalizedList;
  keywords: string[];
  documents: LocalizedList;
}

export interface StateOption {
  code: string;
  name: LocalizedText;
  isUT?: boolean;
}

export const STATE_OPTIONS: StateOption[] = ALL_STATE_OPTIONS;

export const PORTALS: PortalItem[] = [
  {
    id: 'udid',
    scope: 'central',
    category: 'id',
    name: {
      en: 'UDID Card (Swavlamban)',
      mr: 'UDID कार्ड (स्वावलंबन)',
      hi: 'UDID कार्ड (स्वावलंबन)',
    },
    department: {
      en: 'Ministry of Social Justice & Empowerment',
      mr: 'सामाजिक न्याय व अधिकारिता मंत्रालय',
      hi: 'सामाजिक न्याय और अधिकारिता मंत्रालय',
    },
    domainLabel: 'swavlambancard.gov.in',
    url: 'https://www.swavlambancard.gov.in',
    helpline: '011-24365019',
    helplineTel: '+911124365019',
    helplineNote: {
      en: 'UDID Support Desk (Mon–Fri, office hours)',
      mr: 'UDID मदत कक्ष (सोम–शुक्र, कार्यालयीन वेळ)',
      hi: 'UDID सहायता डेस्क (सोम–शुक्र, कार्यालय समय)',
    },
    email: 'disability-udid@gov.in',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'Apply online for the single Unique Disability ID card, renew your card, check application status, or download your digital e-UDID from home.',
      mr: 'एकमेव युनिक डिसेबिलिटी आयडी (UDID) कार्डसाठी ऑनलाइन अर्ज करा, नूतनीकरण करा, अर्जाची स्थिती तपासा किंवा डिजिटल कार्ड डाउनलोड करा.',
      hi: 'यूनिक डिसेबिलिटी आईडी (UDID) कार्ड के लिए ऑनलाइन आवेदन करें, नवीनीकरण करें, स्थिति जांचें या डिजिटल कार्ड घर से डाउनलोड करें।',
    },
    highlights: {
      en: ['New UDID application', 'Track & download e-UDID', 'Accepted nationwide'],
      mr: ['नवीन UDID अर्ज', 'अर्ज स्थिती आणि डाउनलोड', 'देशभरात वैध कार्ड'],
      hi: ['नया UDID आवेदन', 'स्थिति जांचें व डाउनलोड करें', 'पूरे देश में मान्य'],
    },
    keywords: ['udid', 'card', 'id', 'swavlamban', 'certificate', 'disability card', 'renewal', 'identiy', 'पहचान', 'कार्ड', 'प्रमाणपत्र'],
    documents: {
      en: [
        'Recent passport-size photo (20 KB – 50 KB, JPG)',
        'Scanned signature or thumb impression (10 KB – 30 KB)',
        'Aadhaar Card or valid address proof (under 100 KB)',
        'Existing Disability Certificate, if you already have one',
        'Active mobile number and email for OTP updates',
      ],
      mr: [
        'अलीकडील पासपोर्ट साईज फोटो (20 KB – 50 KB, JPG)',
        'स्कॅन केलेली सही किंवा अंगठ्याचा ठसा (10 KB – 30 KB)',
        'आधार कार्ड किंवा वैध पत्ता पुरावा (100 KB च्या आत)',
        'जुने अपंगत्व प्रमाणपत्र (असल्यास)',
        'ओटीपी आणि अपडेट्ससाठी चालू मोबाईल नंबर',
      ],
      hi: [
        'हाल ही की पासपोर्ट फोटो (20 KB – 50 KB, JPG)',
        'स्कैन हस्ताक्षर या अंगूठे का निशान (10 KB – 30 KB)',
        'आधार कार्ड या वैध पता प्रमाण (100 KB से कम)',
        'मौजूदा दिव्यांगता प्रमाणपत्र (यदि हो तो)',
        'OTP और अपडेट के लिए चालू मोबाइल नंबर',
      ],
    },
  },
  {
    id: 'depwd',
    scope: 'central',
    category: 'rehab',
    name: {
      en: 'DEPwD Central Portal',
      mr: 'DEPwD केंद्रीय पोर्टल',
      hi: 'DEPwD केंद्रीय पोर्टल',
    },
    department: {
      en: 'Department of Empowerment of Persons with Disabilities',
      mr: 'दिव्यांगजन सशक्तीकरण विभाग, भारत सरकार',
      hi: 'दिव्यांगजन सशक्तिकरण विभाग, भारत सरकार',
    },
    domainLabel: 'depwd.gov.in',
    url: 'https://www.depwd.gov.in',
    helpline: '011-44739626',
    helplineTel: '+911144739626',
    helplineNote: {
      en: 'National Disability Voicebot · Office: 011-24365019',
      mr: 'राष्ट्रीय दिव्यांग व्हॉइसबॉट · कार्यालय: 011-24365019',
      hi: 'राष्ट्रीय दिव्यांग वॉयसबॉट · कार्यालय: 011-24365019',
    },
    whatsappBot: '9646622622',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'Official hub for central disability laws (RPwD Act), ADIP free wheelchairs and hearing aids, scholarships, Accessible India initiatives, and official circulars.',
      mr: 'केंद्रीय दिव्यांग कायदे (RPwD कायदा), ADIP मोफत व्हीलचेअर व श्रवणयंत्रे, शिष्यवृत्ती आणि सुगम्य भारत योजनांची अधिकृत माहिती.',
      hi: 'केंद्रीय दिव्यांग कानून (RPwD अधिनियम), ADIP निःशुल्क व्हीलचेयर व श्रवण यंत्र, छात्रवृत्ति और सुगम्य भारत योजनाओं की आधिकारिक जानकारी।',
    },
    highlights: {
      en: ['ADIP aids & appliances', 'RPwD rights & rules', 'National schemes index'],
      mr: ['ADIP सहाय्यक साधने', 'RPwD हक्क व नियम', 'केंद्रीय योजना यादी'],
      hi: ['ADIP सहायक उपकरण', 'RPwD अधिकार व नियम', 'केंद्रीय योजना सूची'],
    },
    keywords: ['depwd', 'wheelchair', 'hearing aid', 'adip', 'aids', 'appliances', 'rpwd', 'rights', 'voicebot', 'साधने', 'व्हीलचेअर', 'उपकरण'],
    documents: {
      en: [
        'UDID Card or Disability Certificate (40% or above)',
        'Aadhaar Card for identity verification',
        'Income Certificate (family annual income within scheme limit)',
        'Passport-size photograph (20 KB – 50 KB)',
        'Recent medical recommendation for assistive device, if applying under ADIP',
      ],
      mr: [
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र (40% किंवा अधिक)',
        'ओळख पडताळणीसाठी आधार कार्ड',
        'उत्पन्नाचा दाखला (योजनेच्या मर्यादेतील कौटुंबिक उत्पन्न)',
        'पासपोर्ट साईज फोटो (20 KB – 50 KB)',
        'ADIP साधनासाठी डॉक्टरांची शिफारस (लागू असल्यास)',
      ],
      hi: [
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र (40% या अधिक)',
        'पहचान सत्यापन के लिए आधार कार्ड',
        'आय प्रमाणपत्र (योजना सीमा के भीतर पारिवारिक आय)',
        'पासपोर्ट फोटो (20 KB – 50 KB)',
        'ADIP उपकरण के लिए चिकित्सा अनुशंसा (यदि लागू हो)',
      ],
    },
  },
  {
    id: 'national-trust',
    scope: 'central',
    category: 'financial',
    name: {
      en: 'The National Trust Schemes',
      mr: 'नॅशनल ट्रस्ट योजना',
      hi: 'द नेशनल ट्रस्ट योजनाएं',
    },
    department: {
      en: 'Statutory Body for Autism, Cerebral Palsy, ID & Multiple Disabilities',
      mr: 'ऑटिझम, सेरेब्रल पाल्सी, बौद्धिक व बहुविकलांगता संस्था',
      hi: 'ऑटिज्म, सेरेब्रल पाल्सी, बौद्धिक व बहु-दिव्यांगता संस्थान',
    },
    domainLabel: 'thenationaltrust.in',
    url: 'https://www.thenationaltrust.in',
    helpline: '011-20897959',
    helplineTel: '+911120897959',
    helplineNote: {
      en: 'General Helpline · Niramaya Claims: 040-68178569',
      mr: 'सामान्य मदत · निरामया क्लेम: 040-68178569',
      hi: 'सामान्य हेल्पलाइन · निरामया क्लेम: 040-68178569',
    },
    email: 'contactus@thenationaltrust.in',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['intellectual', 'autism', 'multiple'],
    summary: {
      en: 'Health insurance up to ₹1 lakh under Niramaya, legal guardianship services, residential homes (Gharaunda), and care support for developmental disabilities.',
      mr: 'निरामया अंतर्गत ₹1 लाखापर्यंत आरोग्य विमा, कायदेशीर पालकत्व, घरौंदा निवास योजना आणि विकासविषयक दिव्यांगत्वासाठी विशेष सहाय्य.',
      hi: 'निरामया के तहत ₹1 लाख तक स्वास्थ्य बीमा, कानूनी अभिभावकत्व, घरौंदा आवास योजना और विकासात्मक दिव्यांगता के लिए विशेष सहायता।',
    },
    highlights: {
      en: ['Niramaya health cover', 'Legal guardianship', 'Gharaunda & Samarth homes'],
      mr: ['निरामया आरोग्य विमा', 'कायदेशीर पालकत्व', 'घरौंदा व समर्थ केंद्रे'],
      hi: ['निरामया स्वास्थ्य बीमा', 'कानूनी अभिभावकत्व', 'घरौंदा व समर्थ केंद्र'],
    },
    keywords: ['national trust', 'niramaya', 'health insurance', 'autism', 'cerebral palsy', 'guardianship', 'gharaunda', 'निरामया', 'विमा', 'बीमा', 'ऑटिझम'],
    documents: {
      en: [
        'Disability Certificate or UDID Card (Autism, CP, MR/ID, or Multiple Disabilities)',
        'Aadhaar Card of the person with disability',
        'Address proof & Date of Birth proof',
        'BPL Card or Income Certificate (for fee exemption where applicable)',
        'Guardian identity proof & bank passbook copy',
      ],
      mr: [
        'अपंगत्व प्रमाणपत्र किंवा UDID कार्ड (ऑटिझम, सेरेब्रल पाल्सी, बौद्धिक किंवा बहुविकलांगता)',
        'दिव्यांग व्यक्तीचे आधार कार्ड',
        'पत्त्याचा व जन्मतारखेचा पुरावा',
        'दारिद्र्यरेषेखालील (BPL) कार्ड किंवा उत्पन्नाचा दाखला',
        'पालकाचा ओळखपुरावा व बँक पासबुक प्रत',
      ],
      hi: [
        'दिव्यांगता प्रमाणपत्र या UDID कार्ड (ऑटिज्म, CP, बौद्धिक या बहु-दिव्यांगता)',
        'दिव्यांग व्यक्ति का आधार कार्ड',
        'पता और जन्मतिथि का प्रमाण',
        'BPL कार्ड या आय प्रमाणपत्र (शुल्क छूट हेतु यदि लागू हो)',
        'अभिभावक का पहचान प्रमाण और बैंक पासबुक प्रति',
      ],
    },
  },
  {
    id: 'niepid',
    scope: 'central',
    category: 'rehab',
    name: {
      en: 'NIEPID — National Institute',
      mr: 'NIEPID — राष्ट्रीय संस्था',
      hi: 'NIEPID — राष्ट्रीय संस्थान',
    },
    department: {
      en: 'National Institute for Empowerment of Persons with Intellectual Disabilities',
      mr: 'राष्ट्रीय बौद्धिक दिव्यांगजन सशक्तीकरण संस्था',
      hi: 'राष्ट्रीय बौद्धिक दिव्यांगजन सशक्तिकरण संस्थान',
    },
    domainLabel: 'niepid.nic.in',
    url: 'https://niepid.nic.in',
    helpline: '1800-572-6422',
    helplineTel: '18005726422',
    helplineNote: {
      en: 'Toll-Free Helpline (Mon–Fri, 9:00 AM – 5:30 PM)',
      mr: 'टोल-फ्री मदत क्रमांक (सोम–शुक्र, स. 9:00 – सायं. 5:30)',
      hi: 'टोल-फ्री हेल्पलाइन (सोम–शुक्र, सुबह 9:00 – शाम 5:30)',
    },
    lastVerified: 'Dec 2026',
    disabilityTypes: ['intellectual', 'autism', 'multiple'],
    summary: {
      en: 'Access clinical assessments, early intervention therapies, special education guidance, parent training programs, and regional rehabilitation centres.',
      mr: 'वैद्यकीय तपासणी, लवकर उपचार व थेरपी, विशेष शिक्षण मार्गदर्शन, पालक प्रशिक्षण आणि विभागीय पुनर्वसन सेवांची माहिती.',
      hi: 'क्लीनिकल जांच, अर्ली इंटरवेंशन थेरेपी, विशेष शिक्षा मार्गदर्शन, अभिभावक प्रशिक्षण और क्षेत्रीय पुनर्वास केंद्रों की सुविधा।',
    },
    highlights: {
      en: ['Toll-free guidance', 'Therapy & early intervention', 'Special education centres'],
      mr: ['टोल-फ्री मार्गदर्शन', 'थेरपी व उपचार सेवा', 'विशेष शिक्षण केंद्रे'],
      hi: ['टोल-फ्री मार्गदर्शन', 'थेरेपी व उपचार सेवा', 'विशेष शिक्षा केंद्र'],
    },
    keywords: ['niepid', 'rehab', 'therapy', 'assessment', 'intellectual', 'training', 'education', 'clinic', 'थेरपी', 'पुनर्वसन', 'प्रशिक्षण'],
    documents: {
      en: [
        'Previous medical reports or school assessment notes (if available)',
        'Aadhaar Card of applicant and parent/guardian',
        'UDID Card or Disability Certificate (optional for first assessment)',
        'Passport-size photograph (20 KB – 50 KB)',
      ],
      mr: [
        'मागील वैद्यकीय अहवाल किंवा शाळेतील मूल्यांकन नोंदी (असल्यास)',
        'अर्जदार आणि पालकाचे आधार कार्ड',
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र (पहिल्या तपासणीसाठी ऐच्छिक)',
        'पासपोर्ट साईज फोटो (20 KB – 50 KB)',
      ],
      hi: [
        'पिछली मेडिकल रिपोर्ट या स्कूल मूल्यांकन नोट्स (यदि उपलब्ध हो)',
        'आवेदक और अभिभावक का आधार कार्ड',
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र (पहली जांच के लिए वैकल्पिक)',
        'पासपोर्ट फोटो (20 KB – 50 KB)',
      ],
    },
  },
  {
    id: 'nsp',
    scope: 'central',
    category: 'education',
    name: {
      en: 'National Scholarship Portal',
      mr: 'राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP)',
      hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)',
    },
    department: {
      en: 'Government of India — Divyangjan Scholarships',
      mr: 'भारत सरकार — दिव्यांगजन शिष्यवृत्ती योजना',
      hi: 'भारत सरकार — दिव्यांगजन छात्रवृत्ति योजनाएं',
    },
    domainLabel: 'scholarships.gov.in',
    url: 'https://scholarships.gov.in',
    helpline: '0120-6619540',
    helplineTel: '+911206619540',
    helplineNote: {
      en: 'NSP Student Helpdesk (Mon–Sat, office hours)',
      mr: 'NSP विद्यार्थी मदत कक्ष (सोम–शनि)',
      hi: 'NSP छात्र सहायता डेस्क (सोम–शनि)',
    },
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'Apply for Pre-Matric, Post-Matric, Top Class Education, and National Fellowship scholarships specifically reserved for students with disabilities.',
      mr: 'दिव्यांग विद्यार्थ्यांसाठी प्री-मॅट्रिक, पोस्ट-मॅट्रिक, उच्च शिक्षण आणि राष्ट्रीय फेलोशिप शिष्यवृत्तीसाठी ऑनलाइन अर्ज करा.',
      hi: 'दिव्यांग छात्रों के लिए प्री-मैट्रिक, पोस्ट-मैट्रिक, टॉप क्लास शिक्षा और राष्ट्रीय फेलोशिप छात्रवृत्ति हेतु आवेदन करें।',
    },
    highlights: {
      en: ['Pre & Post-Matric aid', 'Direct bank transfer (DBT)', 'Higher education grants'],
      mr: ['प्री व पोस्ट-मॅट्रिक मदत', 'थेट बँक खात्यात रक्कम', 'उच्च शिक्षण अनुदान'],
      hi: ['प्री व पोस्ट-मैट्रिक सहायता', 'सीधे बैंक खाते में राशि', 'उच्च शिक्षा अनुदान'],
    },
    keywords: ['scholarship', 'student', 'school', 'college', 'education', 'nsp', 'study', 'fees', 'शिष्यवृत्ती', 'विद्यार्थी', 'छात्रवृत्ति', 'शिक्षा'],
    documents: {
      en: [
        'One-Time Registration (OTR) / Aadhaar Card of student',
        'UDID Card or Disability Certificate (40% or above)',
        'School/College Bonafide Certificate & fee receipt (under 200 KB PDF)',
        'Previous year mark sheet',
        'Family Income Certificate & Aadhaar-seeded bank passbook',
      ],
      mr: [
        'विद्यार्थ्याचे वन-टाईम रजिस्ट्रेशन (OTR) / आधार कार्ड',
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र (40% किंवा अधिक)',
        'शाळा/महाविद्यालयाचे बोनाफाईड प्रमाणपत्र व फी पावती (200 KB PDF)',
        'मागील वर्षाचे गुणपत्रक',
        'कौटुंबिक उत्पन्नाचा दाखला व आधार लिंक बँक पासबुक',
      ],
      hi: [
        'छात्र का वन-टाइम रजिस्ट्रेशन (OTR) / आधार कार्ड',
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र (40% या अधिक)',
        'स्कूल/कॉलेज बोनाफाइड प्रमाणपत्र व फीस रसीद (200 KB PDF)',
        'पिछले वर्ष की अंकतालिका (मार्कशीट)',
        'पारिवारिक आय प्रमाणपत्र व आधार लिंक बैंक पासबुक',
      ],
    },
  },
  {
    id: 'nhfdc',
    scope: 'central',
    category: 'financial',
    name: {
      en: 'NHFDC Concessional Loans',
      mr: 'NHFDC सवलतीचे कर्ज पोर्टल',
      hi: 'NHFDC रियायती ऋण पोर्टल',
    },
    department: {
      en: 'National Divyangjan Finance & Development Corporation',
      mr: 'राष्ट्रीय दिव्यांगजन वित्त आणि विकास महामंडळ',
      hi: 'राष्ट्रीय दिव्यांगजन वित्त एवं विकास निगम',
    },
    domainLabel: 'nhfdc.nic.in',
    url: 'https://www.nhfdc.nic.in',
    helpline: '011-45803730',
    helplineTel: '+911145803730',
    helplineNote: {
      en: 'NHFDC Loan Enquiry Desk',
      mr: 'NHFDC कर्ज चौकशी कक्ष',
      hi: 'NHFDC ऋण पूछताछ डेस्क',
    },
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'Low-interest loans to start a small business, pursue higher studies, or purchase adapted vehicles and assistive equipment for self-reliance.',
      mr: 'लहान व्यवसाय सुरू करण्यासाठी, उच्च शिक्षणासाठी किंवा स्वावलंबनासाठी अनुकूल वाहन घेण्यासाठी कमी व्याजदराचे कर्ज.',
      hi: 'छोटा व्यवसाय शुरू करने, उच्च शिक्षा या आत्मनिर्भरता के लिए अनुकूल वाहन खरीदने हेतु कम ब्याज दर पर ऋण।',
    },
    highlights: {
      en: ['Business & startup loans', 'Higher education loans', 'Adapted vehicle finance'],
      mr: ['व्यवसाय कर्ज योजना', 'उच्च शिक्षण कर्ज', 'वाहन खरेदी सवलत कर्ज'],
      hi: ['व्यवसाय ऋण योजना', 'उच्च शिक्षा ऋण', 'वाहन खरीद रियायती ऋण'],
    },
    keywords: ['loan', 'business', 'job', 'employment', 'self employed', 'finance', 'vehicle', 'nhfdc', 'कर्ज', 'व्यवसाय', 'रोजगार', 'ऋण'],
    documents: {
      en: [
        'UDID Card or Disability Certificate',
        'Aadhaar Card & PAN Card',
        'Passport-size photo (20 KB – 50 KB)',
        'Business proposal / fee quote / vehicle quotation',
        'Bank statement and address proof',
      ],
      mr: [
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र',
        'आधार कार्ड आणि पॅन कार्ड',
        'पासपोर्ट साईज फोटो (20 KB – 50 KB)',
        'व्यवसाय आराखडा / फी पत्रक / वाहन कोटेशन',
        'बँक स्टेटमेंट आणि पत्ता पुरावा',
      ],
      hi: [
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र',
        'आधार कार्ड और पैन कार्ड',
        'पासपोर्ट फोटो (20 KB – 50 KB)',
        'व्यवसाय प्रस्ताव / फीस पत्र / वाहन कोटेशन',
        'बैंक स्टेटमेंट और पता प्रमाण',
      ],
    },
  },
  {
    id: 'ccpd',
    scope: 'central',
    category: 'services',
    name: {
      en: 'CCPD — Grievance & Rights Portal',
      mr: 'CCPD — तक्रार निवारण व हक्क पोर्टल',
      hi: 'CCPD — शिकायत निवारण व अधिकार पोर्टल',
    },
    department: {
      en: 'Chief Commissioner for Persons with Disabilities',
      mr: 'दिव्यांगजन मुख्य आयुक्त कार्यालय, भारत सरकार',
      hi: 'दिव्यांगजन मुख्य आयुक्त कार्यालय, भारत सरकार',
    },
    domainLabel: 'ccdisabilities.nic.in',
    url: 'https://www.ccdisabilities.nic.in',
    helpline: '011-20892364',
    helplineTel: '+911120892364',
    helplineNote: {
      en: 'CCPD Office · Alt: 011-20892275 · Court: ccpdcourt.gov.in',
      mr: 'CCPD कार्यालय · पर्यायी: 011-20892275',
      hi: 'CCPD कार्यालय · वैकल्पिक: 011-20892275',
    },
    email: 'ccpd@nic.in',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'File official complaints if you face discrimination, inaccessible public places, job reservation issues, or denial of disability rights under the RPwD Act.',
      mr: 'भेदभाव, दुर्गम सार्वजनिक ठिकाणे, नोकरी आरक्षण समस्या किंवा RPwD कायद्यानुसार हक्क नाकारले गेल्यास येथे अधिकृत तक्रार नोंदवा.',
      hi: 'भेदभाव, दुर्गम सार्वजनिक स्थलों, नौकरी आरक्षण समस्याओं या RPwD अधिनियम के तहत अधिकार न मिलने पर आधिकारिक शिकायत दर्ज करें।',
    },
    highlights: {
      en: ['Online rights complaints', 'Accessibility grievances', 'Track court case status'],
      mr: ['ऑनलाइन हक्क तक्रार', 'सुगम्यता तक्रारी', 'केस स्थिती तपासा'],
      hi: ['ऑनलाइन अधिकार शिकायत', 'सुगम्यता शिकायतें', 'केस स्थिति जांचें'],
    },
    keywords: ['grievance', 'complaint', 'rights', 'ccpd', 'discrimination', 'rpwd', 'court', 'accessibility', 'तक्रार', 'हक्क', 'शिकायत', 'अधिकार'],
    documents: {
      en: [
        'UDID Card or Disability Certificate copy',
        'Aadhaar Card or valid ID proof',
        'Written complaint describing date, office/place, and issue',
        'Supporting letters, emails, or photos (if available)',
      ],
      mr: [
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्राची प्रत',
        'आधार कार्ड किंवा वैध ओळखपुरावा',
        'तारीख, कार्यालय/ठिकाण व समस्येचा लेखी तपशील',
        'पुरावे, पत्रे, ईमेल किंवा फोटो (असल्यास)',
      ],
      hi: [
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र की प्रति',
        'आधार कार्ड या वैध पहचान प्रमाण',
        'तारीख, कार्यालय/स्थान और समस्या का लिखित विवरण',
        'सहायक पत्र, ईमेल या फोटो (यदि उपलब्ध हों)',
      ],
    },
  },
  {
    id: 'railways',
    scope: 'central',
    category: 'services',
    name: {
      en: 'Indian Railways Divyangjan Photo ID',
      mr: 'भारतीय रेल्वे दिव्यांगजन फोटो आयडी',
      hi: 'भारतीय रेलवे दिव्यांगजन फोटो आईडी',
    },
    department: {
      en: 'Indian Railways — Travel Concession Card',
      mr: 'भारतीय रेल्वे — प्रवास सवलत ओळखपत्र',
      hi: 'भारतीय रेलवे — यात्रा रियायत पहचान पत्र',
    },
    domainLabel: 'divyangjanid.indianrail.gov.in',
    url: 'https://divyangjanid.indianrail.gov.in',
    helpline: '139',
    helplineTel: '139',
    helplineNote: {
      en: 'Rail Madad 24×7 Toll-Free Unified Helpline',
      mr: 'रेल मदत 24×7 टोल-फ्री हेल्पलाइन',
      hi: 'रेल मदद 24×7 टोल-फ्री हेल्पलाइन',
    },
    lastVerified: 'Dec 2026',
    disabilityTypes: ['locomotor', 'visual', 'hearing', 'intellectual', 'multiple'],
    summary: {
      en: 'Apply online for your official Railway Divyangjan Photo Identity Card to book discounted train tickets and avail escort concessions without standing in station queues.',
      mr: 'रेल्वे तिकिटात सवलत व मदतनीस सवलत मिळवण्यासाठी घरबसल्या अधिकृत रेल्वे दिव्यांग फोटो ओळखपत्रासाठी अर्ज करा.',
      hi: 'रेलवे टिकट रियायत और सहायक छूट का लाभ लेने के लिए घर से आधिकारिक रेलवे दिव्यांग फोटो पहचान पत्र के लिए आवेदन करें।',
    },
    highlights: {
      en: ['Train ticket concession', 'Apply online from home', 'Valid for escort discount'],
      mr: ['रेल्वे प्रवास सवलत', 'घरबसल्या ऑनलाइन अर्ज', 'सोबतीदारासाठी सवलत'],
      hi: ['ट्रेन टिकट में छूट', 'घर से ऑनलाइन आवेदन', 'सहायक हेतु भी रियायत'],
    },
    keywords: ['railway', 'train', 'travel', 'concession', 'ticket', 'pass', 'divyangjan id', 'escort', 'रेल्वे', 'प्रवास', 'रेलवे', 'यात्रा'],
    documents: {
      en: [
        'Prescribed Railway Concession Certificate signed by Govt. Doctor',
        'UDID Card or Disability Certificate',
        'Aadhaar Card / PAN / Voter ID as identity & address proof',
        'Passport-size photograph (clear JPG)',
        'Birth certificate or age proof',
      ],
      mr: [
        'सरकारी डॉक्टरांनी स्वाक्षरी केलेले रेल्वे सवलत प्रमाणपत्र',
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र',
        'आधार कार्ड / पॅन / मतदार ओळखपत्र',
        'पासपोर्ट साईज फोटो (स्वच्छ JPG)',
        'जन्मतारखेचा पुरावा',
      ],
      hi: [
        'सरकारी डॉक्टर द्वारा हस्ताक्षरित रेलवे रियायत प्रमाणपत्र',
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र',
        'आधार कार्ड / पैन / मतदाता पहचान पत्र',
        'पासपोर्ट फोटो (स्पष्ट JPG)',
        'जन्मतिथि का प्रमाण',
      ],
    },
  },
  {
    id: 'pmdaksh',
    scope: 'central',
    category: 'services',
    name: {
      en: 'PM-DAKSH — Skill Training & Jobs',
      mr: 'PM-DAKSH — कौशल्य प्रशिक्षण व रोजगार',
      hi: 'PM-DAKSH — कौशल प्रशिक्षण व रोजगार',
    },
    department: {
      en: 'Ministry of Social Justice & Empowerment',
      mr: 'सामाजिक न्याय व अधिकारिता मंत्रालय',
      hi: 'सामाजिक न्याय और अधिकारिता मंत्रालय',
    },
    domainLabel: 'pmdaksh.dosje.gov.in',
    url: 'https://pmdaksh.dosje.gov.in',
    helpline: '011-44739626',
    helplineTel: '+911144739626',
    helplineNote: {
      en: 'DEPwD Voicebot Support · On-portal Samajik Sahayak',
      mr: 'DEPwD व्हॉइसबॉट मदत · पोर्टलवर सामाजिक सहाय्यक',
      hi: 'DEPwD वॉयसबॉट सहायता · पोर्टल पर सामाजिक सहायक',
    },
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'Free government skill development courses, digital training, entrepreneurship programs, and job placement support across India for persons with disabilities.',
      mr: 'दिव्यांग व्यक्तींसाठी मोफत कौशल्य विकास अभ्यासक्रम, संगणक प्रशिक्षण, उद्योजकता आणि नोकरी सहाय्य.',
      hi: 'दिव्यांगजनों के लिए निःशुल्क कौशल विकास पाठ्यक्रम, डिजिटल प्रशिक्षण, उद्यमिता और रोजगार प्लेसमेंट सहायता।',
    },
    highlights: {
      en: ['Free skill courses', 'Job placement links', 'Self-employment training'],
      mr: ['मोफत प्रशिक्षण वर्ग', 'रोजगार जोडणी मदत', 'स्वयंरोजगार मार्गदर्शन'],
      hi: ['निःशुल्क कौशल कोर्स', 'रोजगार प्लेसमेंट मदद', 'स्वरोजगार प्रशिक्षण'],
    },
    keywords: ['job', 'jobs', 'skill', 'training', 'employment', 'pmdaksh', 'course', 'career', 'work', 'नोकरी', 'कौशल्य', 'प्रशिक्षण', 'रोजगार'],
    documents: {
      en: [
        'Aadhaar Card & active mobile number',
        'UDID Card or Disability Certificate',
        'Educational qualification mark sheet / certificate',
        'Passport-size photograph (20 KB – 50 KB)',
        'Bank passbook copy (for stipend where applicable)',
      ],
      mr: [
        'आधार कार्ड व चालू मोबाईल नंबर',
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र',
        'शैक्षणिक पात्रतेचे गुणपत्रक / प्रमाणपत्र',
        'पासपोर्ट साईज फोटो (20 KB – 50 KB)',
        'बँक पासबुक प्रत (लागू असल्यास)',
      ],
      hi: [
        'आधार कार्ड व चालू मोबाइल नंबर',
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र',
        'शैक्षणिक योग्यता अंकतालिका / प्रमाणपत्र',
        'पासपोर्ट फोटो (20 KB – 50 KB)',
        'बैंक पासबुक प्रति (यदि लागू हो)',
      ],
    },
  },
  {
    id: 'myscheme',
    scope: 'central',
    category: 'services',
    name: {
      en: 'myScheme — National Scheme Finder',
      mr: 'myScheme — राष्ट्रीय योजना शोधक',
      hi: 'myScheme — राष्ट्रीय योजना खोजक',
    },
    department: {
      en: 'Digital India — Government of India',
      mr: 'डिजिटल इंडिया — भारत सरकार',
      hi: 'डिजिटल इंडिया — भारत सरकार',
    },
    domainLabel: 'myscheme.gov.in',
    url: 'https://www.myscheme.gov.in',
    helpline: '011-24303714',
    helplineTel: '+911124303714',
    helplineNote: {
      en: 'Digital India Support Desk (Mon–Fri, office hours)',
      mr: 'डिजिटल इंडिया मदत कक्ष (सोम–शुक्र)',
      hi: 'डिजिटल इंडिया सहायता डेस्क (सोम–शुक्र)',
    },
    email: 'support-myscheme@digitalindia.gov.in',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'Discover hundreds of central and state government welfare schemes by filtering on your age, state, income, and disability type in one official search engine.',
      mr: 'तुमचे वय, राज्य, उत्पन्न आणि अपंगत्व प्रकारानुसार शेकडो केंद्रीय व राज्य योजना एकाच अधिकृत पोर्टलवर शोधा.',
      hi: 'अपनी आयु, राज्य, आय और दिव्यांगता के प्रकार के आधार पर सैकड़ों केंद्रीय और राज्य कल्याण योजनाएं एक ही आधिकारिक पोर्टल पर खोजें।',
    },
    highlights: {
      en: ['Central & state schemes', 'Eligibility filter', 'Official application links'],
      mr: ['केंद्रीय व राज्य योजना', 'पात्रता फिल्टर', 'अधिकृत अर्ज लिंक्स'],
      hi: ['केंद्रीय व राज्य योजनाएं', 'पात्रता फ़िल्टर', 'आधिकारिक आवेदन लिंक'],
    },
    keywords: ['myscheme', 'scheme', 'finder', 'search', 'all schemes', 'eligibility', 'benefit', 'योजना', 'शोध'],
    documents: {
      en: [
        'Aadhaar Card & Residence / Domicile details',
        'UDID Card or Disability Certificate',
        'Family annual income details',
        'Category certificate (if applicable)',
      ],
      mr: [
        'आधार कार्ड व रहिवासी तपशील',
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र',
        'कौटुंबिक वार्षिक उत्पन्नाची माहिती',
        'जात प्रमाणपत्र (लागू असल्यास)',
      ],
      hi: [
        'आधार कार्ड व निवास विवरण',
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र',
        'पारिवारिक वार्षिक आय विवरण',
        'जाति प्रमाणपत्र (यदि लागू हो)',
      ],
    },
  },
  {
    id: 'sugamya',
    scope: 'central',
    category: 'education',
    name: {
      en: 'Sugamya Pustakalaya — Accessible Library',
      mr: 'सुगम्य पुस्तकालय — सुलभ वाचनालय',
      hi: 'सुगम्य पुस्तकालय — सुगम डिजिटल लाइब्रेरी',
    },
    department: {
      en: 'DEPwD · DAISY Forum of India & TCS Access',
      mr: 'DEPwD · डेझी फोरम ऑफ इंडिया',
      hi: 'DEPwD · डेजी फोरम ऑफ इंडिया',
    },
    domainLabel: 'sugamyapustakalaya.org.in',
    url: 'https://www.sugamyapustakalaya.org.in/',
    helpline: '1800-300-20469',
    helplineTel: '180030020469',
    helplineNote: {
      en: 'Toll-Free Library Support · Alt: 011-42411015',
      mr: 'टोल-फ्री वाचनालय मदत · पर्यायी: 011-42411015',
      hi: 'टोल-फ्री लाइब्रेरी सहायता · वैकल्पिक: 011-42411015',
    },
    email: 'info@daisyindia.org',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['visual', 'locomotor', 'intellectual', 'multiple'],
    summary: {
      en: 'India’s largest free online library of accessible audio, Braille, and DAISY books for blind, low-vision, and print-disabled readers and students.',
      mr: 'दृष्टीदोष व वाचन-अक्षम विद्यार्थी आणि नागरिकांसाठी मोफत ऑडिओ, ब्रेल व सुलभ डिजिटल पुस्तकांचे भारतातील सर्वात मोठे ऑनलाइन वाचनालय.',
      hi: 'दृष्टिबाधित और प्रिंट-डिसेबल्ड पाठकों व छात्रों के लिए निःशुल्क ऑडियो, ब्रेल और डिजिटल पुस्तकों की भारत की सबसे बड़ी ऑनलाइन लाइब्रेरी।',
    },
    highlights: {
      en: ['Free audio & Braille books', 'School & college texts', 'Multiple Indian languages'],
      mr: ['मोफत ऑडिओ व ब्रेल पुस्तके', 'शालेय व महाविद्यालयीन पुस्तके', 'मराठी, हिंदी व इतर भाषा'],
      hi: ['निःशुल्क ऑडियो व ब्रेल पुस्तकें', 'स्कूल व कॉलेज की किताबें', 'अनेक भारतीय भाषाएं'],
    },
    keywords: ['sugamya', 'pustakalaya', 'library', 'books', 'braille', 'audio', 'blind', 'visual', 'daisy', 'पुस्तके', 'ब्रेल', 'किताबें', 'लाइब्रेरी'],
    documents: {
      en: [
        'UDID Card or Disability Certificate (print / visual disability)',
        'Aadhaar Card or Student ID proof',
        'Active email address and mobile number for free registration',
      ],
      mr: [
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र (दृष्टीदोष / वाचन-अक्षमता)',
        'आधार कार्ड किंवा विद्यार्थी ओळखपत्र',
        'मोफत नोंदणीसाठी ईमेल आणि मोबाईल नंबर',
      ],
      hi: [
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र (दृष्टिबाधित / प्रिंट-अक्षमता)',
        'आधार कार्ड या छात्र पहचान पत्र',
        'निःशुल्क पंजीकरण के लिए ईमेल और मोबाइल नंबर',
      ],
    },
  },
  {
    id: 'alimco',
    scope: 'central',
    category: 'rehab',
    name: {
      en: 'ALIMCO — Artificial Limbs & Aids',
      mr: 'ALIMCO — कृत्रिम अवयव व सहाय्यक साधने',
      hi: 'ALIMCO — कृत्रिम अंग व सहायक उपकरण',
    },
    department: {
      en: 'Artificial Limbs Manufacturing Corporation of India',
      mr: 'भारतीय कृत्रिम अवयव निर्मिती महामंडळ (ALIMCO)',
      hi: 'भारतीय कृत्रिम अंग निर्माण निगम (ALIMCO)',
    },
    domainLabel: 'alimco.in',
    url: 'https://alimco.in/',
    helpline: '1800-180-5129',
    helplineTel: '18001805129',
    helplineNote: {
      en: 'Toll-Free Beneficiary Support Desk',
      mr: 'टोल-फ्री लाभार्थी मदत क्रमांक',
      hi: 'टोल-फ्री लाभार्थी सहायता डेस्क',
    },
    email: 'service@alimco.in',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['locomotor', 'hearing', 'visual', 'multiple'],
    summary: {
      en: 'Apply and check distribution camps for motorized tricycles, wheelchairs, prosthetic limbs, calipers, hearing aids, and smart canes under ADIP & Rashtriya Vayoshri.',
      mr: 'ADIP अंतर्गत मोटराईज्ड ट्रायसिकल, व्हीलचेअर, कृत्रिम अवयव, कॅलिपर्स, श्रवणयंत्रे आणि स्मार्ट काठीसाठी वितरण शिबिरे व नोंदणी माहिती.',
      hi: 'ADIP के तहत मोटराइज्ड ट्राईसाइकिल, व्हीलचेयर, कृत्रिम अंग, कैलिपर्स, श्रवण यंत्र और स्मार्ट छड़ी के वितरण शिविर और जानकारी।',
    },
    highlights: {
      en: ['Toll-free helpline', 'Free ADIP aids & limbs', 'Motorized tricycles & canes'],
      mr: ['टोल-फ्री हेल्पलाइन', 'मोफत कृत्रिम अवयव व साधने', 'मोटराईज्ड ट्रायसिकल माहिती'],
      hi: ['टोल-फ्री हेल्पलाइन', 'निःशुल्क कृत्रिम अंग व उपकरण', 'मोटराइज्ड ट्राईसाइकिल'],
    },
    keywords: ['alimco', 'artificial limbs', 'prosthetic', 'tricycle', 'wheelchair', 'hearing aid', 'caliper', 'smart cane', 'adip', 'कृत्रिम अवयव', 'ट्रायसिकल', 'उपकरण'],
    documents: {
      en: [
        'UDID Card or Disability Certificate (40% or above)',
        'Aadhaar Card',
        'Income Certificate (monthly income limit as per ADIP rules)',
        'Passport-size photograph (20 KB – 50 KB)',
        'Medical assessment note (done at camp if not available)',
      ],
      mr: [
        'UDID कार्ड किंवा अपंगत्व प्रमाणपत्र (40% किंवा अधिक)',
        'आधार कार्ड',
        'उत्पन्नाचा दाखला (ADIP नियमांनुसार उत्पन्न मर्यादा)',
        'पासपोर्ट साईज फोटो (20 KB – 50 KB)',
        'वैद्यकीय तपासणी नोंद (शिबिरातही केली जाते)',
      ],
      hi: [
        'UDID कार्ड या दिव्यांगता प्रमाणपत्र (40% या अधिक)',
        'आधार कार्ड',
        'आय प्रमाणपत्र (ADIP नियमों के अनुसार)',
        'पासपोर्ट फोटो (20 KB – 50 KB)',
        'चिकित्सा जांच नोट (शिविर में भी उपलब्ध)',
      ],
    },
  },
  {
    id: 'islrtc',
    scope: 'central',
    category: 'education',
    name: {
      en: 'ISLRTC — Indian Sign Language Centre',
      mr: 'ISLRTC — भारतीय सांकेतिक भाषा केंद्र',
      hi: 'ISLRTC — भारतीय सांकेतिक भाषा केंद्र',
    },
    department: {
      en: 'Indian Sign Language Research & Training Centre',
      mr: 'भारतीय सांकेतिक भाषा संशोधन व प्रशिक्षण केंद्र',
      hi: 'भारतीय सांकेतिक भाषा अनुसंधान और प्रशिक्षण केंद्र',
    },
    domainLabel: 'islrtc.nic.in',
    url: 'https://islrtc.nic.in/',
    helpline: '011-26327558',
    helplineTel: '+911126327558',
    helplineNote: {
      en: 'ISLRTC Office · Alt: 011-26327550',
      mr: 'ISLRTC कार्यालय · पर्यायी: 011-26327550',
      hi: 'ISLRTC कार्यालय · वैकल्पिक: 011-26327550',
    },
    email: 'islrtcnewdelhi@gmail.com',
    lastVerified: 'Dec 2026',
    disabilityTypes: ['hearing'],
    summary: {
      en: 'Official free Indian Sign Language (ISL) video dictionary, sign-language school textbooks, interpreter courses, and resources for deaf learners and families.',
      mr: 'बधिर विद्यार्थी व कुटुंबियांसाठी मोफत भारतीय सांकेतिक भाषा (ISL) व्हिडिओ शब्दकोश, पाठ्यपुस्तके आणि दुभाषी प्रशिक्षण अभ्यासक्रम.',
      hi: 'बधिर छात्रों और परिवारों के लिए निःशुल्क भारतीय सांकेतिक भाषा (ISL) वीडियो शब्दकोश, पाठ्यपुस्तकें और दुभाषिया प्रशिक्षण पाठ्यक्रम।',
    },
    highlights: {
      en: ['ISL video dictionary', 'Deaf education textbooks', 'Interpreter training'],
      mr: ['ISL व्हिडिओ शब्दकोश', 'शालेय सांकेतिक पुस्तके', 'दुभाषी प्रशिक्षण वर्ग'],
      hi: ['ISL वीडियो शब्दकोश', 'स्कूल सांकेतिक किताबें', 'दुभाषिया प्रशिक्षण'],
    },
    keywords: ['islrtc', 'sign language', 'isl', 'deaf', 'hearing', 'interpreter', 'dictionary', 'सांकेतिक भाषा', 'बधिर', 'मूकबधिर'],
    documents: {
      en: [
        'No documents needed for free ISL dictionary and videos',
        'For diploma courses: Aadhaar Card, 12th mark sheet & photo',
        'UDID Card / Disability Certificate (if applying under reserved quota)',
      ],
      mr: [
        'मोफत ISL शब्दकोश व व्हिडिओसाठी कोणतेही कागदपत्र आवश्यक नाही',
        'डिप्लोमा अभ्यासक्रमासाठी: आधार कार्ड, 12 वी गुणपत्रक व फोटो',
        'UDID कार्ड / अपंगत्व प्रमाणपत्र (आरक्षणासाठी असल्यास)',
      ],
      hi: [
        'निःशुल्क ISL शब्दकोश व वीडियो के लिए कोई दस्तावेज़ आवश्यक नहीं',
        'डिप्लोमा कोर्स के लिए: आधार कार्ड, 12वीं मार्कशीट और फोटो',
        'UDID कार्ड / दिव्यांगता प्रमाणपत्र (आरक्षण हेतु यदि लागू हो)',
      ],
    },
  },
  {
    id: 'csc-locator',
    scope: 'central',
    category: 'services',
    name: {
      en: 'CSC Locator — Find Nearby Help Centre',
      mr: 'CSC शोधक — जवळचे आपले सरकार / मदत केंद्र शोधा',
      hi: 'CSC खोजक — नज़दीकी जन सेवा केंद्र खोजें',
    },
    department: {
      en: 'Common Services Centres (Digital India)',
      mr: 'कॉमन सर्व्हिस सेंटर (डिजिटल इंडिया)',
      hi: 'कॉमन सर्विस सेंटर (डिजिटल इंडिया)',
    },
    domainLabel: 'findmycsc.nic.in',
    url: 'https://findmycsc.nic.in/csc/',
    helpline: '011-44739626',
    helplineTel: '+911144739626',
    helplineNote: {
      en: 'National Disability Voicebot · Local centres handled by district managers',
      mr: 'राष्ट्रीय दिव्यांग व्हॉइसबॉट · स्थानिक सेवा जिल्हा केंद्रामार्फत',
      hi: 'राष्ट्रीय दिव्यांग वॉयसबॉट · स्थानीय केंद्र जिला प्रबंधकों द्वारा संचालित',
    },
    lastVerified: 'Dec 2026',
    disabilityTypes: ['all'],
    summary: {
      en: 'If applying online feels difficult, locate your nearest verified Common Services Centre (CSC / Maha e-Seva / Jan Seva Kendra) for in-person form help and printing.',
      mr: 'घरातून ऑनलाइन अर्ज करणे कठीण वाटल्यास फॉर्म भरणे, स्कॅनिंग व प्रिंटसाठी तुमच्या जवळचे अधिकृत CSC / महा ई-सेवा केंद्र शोधा.',
      hi: 'ऑनलाइन आवेदन में कठिनाई होने पर फॉर्म भरने, स्कैनिंग और प्रिंट के लिए अपने नज़दीकी अधिकृत CSC / जन सेवा केंद्र का पता खोजें।',
    },
    highlights: {
      en: ['Search by PIN or district', 'Assisted form filing', 'Official govt centres'],
      mr: ['पिनकोड किंवा जिल्ह्याने शोधा', 'अर्ज भरण्याची मदत', 'अधिकृत सेवा केंद्रे'],
      hi: ['पिनकोड या जिले से खोजें', 'आवेदन भरने में सहायता', 'अधिकृत सेवा केंद्र'],
    },
    keywords: ['csc', 'centre', 'center', 'locator', 'nearby', 'help', 'cybercafe', 'e-seva', 'jan seva', 'kendra', 'केंद्र', 'मदद', 'सेवा केंद्र'],
    documents: {
      en: [
        'Carry original Aadhaar Card & UDID / Disability Certificate',
        'Bring passport photo and bank passbook copy',
        'Print the Chaitanya Helper Sheet for the scheme you want to apply for',
      ],
      mr: [
        'मूळ आधार कार्ड व UDID / अपंगत्व प्रमाणपत्र सोबत ठेवा',
        'पासपोर्ट फोटो आणि बँक पासबुक प्रत घेऊन जा',
        'अर्जासाठी चैतन्यचे "मदतनीस पत्रक" प्रिंट करून सोबत ठेवा',
      ],
      hi: [
        'मूल आधार कार्ड और UDID / दिव्यांगता प्रमाणपत्र साथ रखें',
        'पासपोर्ट फोटो और बैंक पासबुक की प्रति ले जाएं',
        'आवेदन के लिए चैतन्य की "सहायक पर्ची" प्रिंट करके साथ रखें',
      ],
    },
  },
  // All 28 Indian States & 8 Union Territories
  ...ALL_STATE_PORTALS,
];

export interface GuideItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  steps: LocalizedList;
  tip: LocalizedText;
  relatedPortalId: string;
}

export const STEP_BY_STEP_GUIDES: GuideItem[] = [
  {
    id: 'guide-udid',
    title: {
      en: 'How to apply for a UDID Card in 5 easy steps',
      mr: '5 सोप्या टप्प्यांत UDID कार्डसाठी अर्ज कसा करावा',
      hi: '5 आसान चरणों में UDID कार्ड के लिए आवेदन कैसे करें',
    },
    summary: {
      en: 'A simple checklist walkthrough from gathering documents to downloading your digital e-UDID card.',
      mr: 'कागदपत्रे गोळा करण्यापासून ते डिजिटल e-UDID डाउनलोड करण्यापर्यंत सोपी माहिती.',
      hi: 'दस्तावेज़ जुटाने से लेकर डिजिटल e-UDID कार्ड डाउनलोड करने तक का आसान तरीका।',
    },
    steps: {
      en: [
        'Resize a recent passport photo (20–50 KB) and a clean white-background signature or thumb impression (10–30 KB) using the tools below.',
        'Open swavlambancard.gov.in and choose "Apply for Disability Certificate & UDID Card".',
        'Fill in personal details, Aadhaar number, disability details, and upload your photo, signature, and address proof.',
        'Save the generated Enrolment Number inside the Application Tracker on this page so you never lose it.',
        'Visit the assigned government hospital on the verification date (if required), then download your e-UDID online once approved.',
      ],
      mr: [
        'खालील साधनांचा वापर करून पासपोर्ट फोटो (20–50 KB) आणि स्वच्छ पांढऱ्या पार्श्वभूमीतील सही किंवा अंगठ्याचा ठसा (10–30 KB) तयार करा.',
        'swavlambancard.gov.in उघडा आणि "Apply for Disability Certificate & UDID Card" निवडा.',
        'वैयक्तिक माहिती, आधार क्रमांक व अपंगत्व तपशील भरा आणि फोटो, सही व पत्ता पुरावा अपलोड करा.',
        'अर्ज सादर केल्यावर मिळालेला एनरोलमेंट नंबर या पानावरील "अर्ज नोंदवही" मध्ये जतन करून ठेवा.',
        'गरज असल्यास तपासणीच्या तारखेला शासकीय रुग्णालयात जा आणि मंजुरीनंतर डिजिटल e-UDID ऑनलाइन डाउनलोड करा.',
      ],
      hi: [
        'नीचे दिए गए टूल से पासपोर्ट फोटो (20–50 KB) और साफ सफेद बैकग्राउंड वाले हस्ताक्षर या अंगूठे के निशान (10–30 KB) तैयार करें।',
        'swavlambancard.gov.in खोलें और "Apply for Disability Certificate & UDID Card" चुनें।',
        'व्यक्तिगत विवरण, आधार नंबर और दिव्यांगता जानकारी भरकर फोटो, हस्ताक्षर व पता प्रमाण अपलोड करें।',
        'सबमिट करने के बाद मिला एनरोलमेंट नंबर इस पेज के "आवेदन ट्रैकर" में सुरक्षित लिख लें।',
        'आवश्यक होने पर जांच तिथि को सरकारी अस्पताल जाएं और स्वीकृति के बाद डिजिटल e-UDID ऑनलाइन डाउनलोड करें।',
      ],
    },
    tip: {
      en: 'If you already have an old paper disability certificate, keep its scanned copy under 100 KB ready to apply for fast renewal/digitization.',
      mr: 'जुने कागदी अपंगत्व प्रमाणपत्र असल्यास त्याची 100 KB च्या आतील स्कॅन प्रत जवळ ठेवा—अर्ज लवकर पूर्ण होतो.',
      hi: 'यदि आपके पास पुराना कागजी प्रमाणपत्र है, तो उसकी 100 KB से कम की स्कैन कॉपी तैयार रखें—आवेदन तेज़ी से होता है।',
    },
    relatedPortalId: 'udid',
  },
  {
    id: 'guide-upload-fixes',
    title: {
      en: 'Why government forms reject photos & PDFs (and how to fix)',
      mr: 'सरकारी फॉर्म फोटो किंवा PDF का नाकारतात? (सोपे उपाय)',
      hi: 'सरकारी फॉर्म फोटो या PDF क्यों अस्वीकार करते हैं? (आसान समाधान)',
    },
    summary: {
      en: 'Avoid wasted trips to the cybercafé by fixing the 4 most common upload errors before submitting.',
      mr: 'अर्ज अपलोड करताना येणाऱ्या 4 सामान्य चुका आधीच टाळा.',
      hi: 'अपलोड करते समय आने वाली 4 सबसे आम गलतियों से पहले ही बचें।',
    },
    steps: {
      en: [
        'Wrong file size: Most portals reject photos outside 20–50 KB or PDFs above 100–200 KB. Use Chaitanya’s offline tools below.',
        'Dark or grey signature photo: Always turn on "Clean signature background" in the Photo Resizer so ink stands out clearly on pure white.',
        'Spaces or special symbols in filenames: Rename files simply like photo.jpg, sign.jpg, or aadhaar.pdf before uploading.',
        'PNG/HEIC instead of JPG: iPhones save HEIC images that government sites reject—downloading from Chaitanya automatically converts to JPG.',
      ],
      mr: [
        'चुकीचा फाईल आकार: बहुतेक पोर्टल्स 20–50 KB बाहेरील फोटो किंवा 100–200 KB वरील PDF नाकारतात. चैतन्यची साधने वापरा.',
        'काळसर सहीचा फोटो: फोटो रिसायझरमधील "सही पार्श्वभूमी स्वच्छ करा" पर्याय सुरू करा म्हणजे सही स्पष्ट पांढऱ्या कागदावर दिसेल.',
        'फाईलच्या नावात स्पेस किंवा चिन्हे: अपलोड करण्यापूर्वी फाईलचे नाव photo.jpg किंवा aadhaar.pdf असे साधे ठेवा.',
        'PNG/HEIC फाईल: सरकारी साइट्स फक्त JPG स्वीकारतात—चैतन्यवरून डाउनलोड केलेला फोटो आपोआप JPG असतो.',
      ],
      hi: [
        'गलत फ़ाइल आकार: अधिकांश पोर्टल 20–50 KB से बाहर की फोटो या 100–200 KB से बड़ी PDF अस्वीकार करते हैं। चैतन्य का टूल उपयोग करें।',
        'धूंधला या काला बैकग्राउंड: फोटो रीसाइज़र में "हस्ताक्षर बैकग्राउंड साफ करें" विकल्प चालू करें ताकि स्याही साफ दिखे।',
        'फ़ाइल नाम में स्पेस या चिह्न: अपलोड करने से पहले फ़ाइल का नाम photo.jpg या aadhaar.pdf जैसा सरल रखें।',
        'PNG/HEIC फ़ॉर्मेट: सरकारी वेबसाइटें JPG मांगती हैं—चैतन्य से डाउनलोड फोटो अपने आप सही JPG बन जाती है।',
      ],
    },
    tip: {
      en: 'Keep face centered with good light and a plain wall behind you—never upload a photo of another printed photo with glare.',
      mr: 'उजेडात आणि साध्या भिंतीसमोर काढलेला स्पष्ट फोटो वापरा—चमकणारा जुन्या फोटोचा फोटो टाळा.',
      hi: 'साफ रोशनी और सादी दीवार के सामने ली गई फोटो ही अपलोड करें—चमक वाले प्रिंट की फोटो न लें।',
    },
    relatedPortalId: 'udid',
  },
  {
    id: 'guide-railway',
    title: {
      en: 'How to apply for the Railway Divyangjan Concession Photo ID',
      mr: 'रेल्वे दिव्यांगजन सवलत फोटो आयडी कसा मिळवावा',
      hi: 'रेलवे दिव्यांगजन रियायत फोटो आईडी के लिए आवेदन कैसे करें',
    },
    summary: {
      en: 'Book discounted train tickets online for yourself and an escort without visiting the station counter repeatedly.',
      mr: 'स्टेशनवर रांगेत न उभे राहता स्वतःसाठी व सोबतीदारासाठी रेल्वे तिकिटात सवलत मिळवा.',
      hi: 'स्टेशन की कतार में लगे बिना अपने और सहायक के लिए ट्रेन टिकट रियायत पाएं।',
    },
    steps: {
      en: [
        'Get the prescribed Railway Concession Certificate signed and stamped by a government hospital doctor.',
        'Visit divyangjanid.indianrail.gov.in and register with your mobile number and email.',
        'Upload your Concession Certificate, UDID/Disability Certificate, Aadhaar/address proof, and passport photo.',
        'Check your application status online; once approved, you can book concessional train tickets directly using the ID number.',
      ],
      mr: [
        'सरकारी रुग्णालयातील डॉक्टरांची सही व शिक्का असलेले रेल्वे सवलत प्रमाणपत्र घ्या.',
        'divyangjanid.indianrail.gov.in वर जाऊन मोबाईल नंबर व ईमेलने नोंदणी करा.',
        'रेल्वे सवलत प्रमाणपत्र, UDID/अपंगत्व प्रमाणपत्र, आधार पुरावा आणि पासपोर्ट फोटो अपलोड करा.',
        'अर्जाची स्थिती ऑनलाइन पहा; मंजुरीनंतर या आयडी क्रमांकाने ऑनलाइन सवलतीचे तिकीट बुक करता येते.',
      ],
      hi: [
        'सरकारी अस्पताल के डॉक्टर से हस्ताक्षरित और मुहर लगा रेलवे रियायत प्रमाणपत्र लें।',
        'divyangjanid.indianrail.gov.in पर जाएं और अपने मोबाइल नंबर व ईमेल से पंजीकरण करें।',
        'रियायत प्रमाणपत्र, UDID/दिव्यांगता प्रमाणपत्र, आधार/पता प्रमाण और पासपोर्ट फोटो अपलोड करें।',
        'ऑनलाइन स्थिति जांचें; स्वीकृति मिलते ही इस आईडी नंबर से रियायती ट्रेन टिकट बुक किया जा सकता है।',
      ],
    },
    tip: {
      en: 'For urgent travel help or station wheelchair assistance, call the 24×7 Rail Madad helpline on 139.',
      mr: 'प्रवासात तातडीची मदत किंवा स्टेशनवर व्हीलचेअरसाठी 24×7 रेल मदत क्रमांक 139 वर कॉल करा.',
      hi: 'यात्रा में तुरंत सहायता या स्टेशन पर व्हीलचेयर के लिए 24×7 रेल मदद हेल्पलाइन 139 पर कॉल करें।',
    },
    relatedPortalId: 'railways',
  },
  {
    id: 'guide-ccpd',
    title: {
      en: 'How to file a rights or accessibility complaint (CCPD)',
      mr: 'हक्क किंवा सुगम्यता तक्रार (CCPD) कशी नोंदवावी',
      hi: 'अधिकार या सुगम्यता शिकायत (CCPD) कैसे दर्ज करें',
    },
    summary: {
      en: 'Steps to report discrimination, denied reservation, inaccessible buildings, or missing ramps under the RPwD Act.',
      mr: 'भेदभाव, आरक्षण नाकारणे किंवा दुर्गम इमारती/रॅम्प नसल्यास अधिकृत तक्रार करण्याची पद्धत.',
      hi: 'भेदभाव, आरक्षण न मिलने या दुर्गम भवनों/रैंप की कमी की आधिकारिक शिकायत दर्ज करने के चरण।',
    },
    steps: {
      en: [
        'Write down the date, exact office or place name, and clearly explain what right or service was denied.',
        'Keep a copy of your UDID / Disability Certificate and any photos, letters, or email replies as proof.',
        'Go to ccdisabilities.nic.in (or ccpdcourt.gov.in for online filing) and submit your grievance with attachments.',
        'Save the complaint/case number in your Application Tracker and call 011-20892364 if you need status help.',
      ],
      mr: [
        'तारीख, कार्यालय किंवा ठिकाणाचे अचूक नाव आणि कोणता हक्क किंवा सेवा नाकारली गेली ते स्पष्ट लिहून ठेवा.',
        'UDID / अपंगत्व प्रमाणपत्र आणि फोटो, पत्रे किंवा ईमेलचे पुरावे सोबत ठेवा.',
        'ccdisabilities.nic.in वर जाऊन तक्रार व पुरावे ऑनलाइन सादर करा.',
        'तक्रार क्रमांक या पानावरील "अर्ज नोंदवही" मध्ये जतन करा आणि मदतीसाठी 011-20892364 वर कॉल करा.',
      ],
      hi: [
        'तारीख, सटीक कार्यालय या स्थान का नाम और कौन सा अधिकार/सेवा अस्वीकार की गई यह स्पष्ट लिख लें।',
        'UDID / दिव्यांगता प्रमाणपत्र और फोटो, पत्र या ईमेल के प्रमाण साथ रखें।',
        'ccdisabilities.nic.in पर जाकर अपनी शिकायत और प्रमाण ऑनलाइन जमा करें।',
        'शिकायत/केस नंबर इस पेज के "आवेदन ट्रैकर" में सुरक्षित रखें और सहायता हेतु 011-20892364 पर कॉल करें।',
      ],
    },
    tip: {
      en: 'You can also contact your own State Commissioner for Persons with Disabilities first for faster local resolution—find them under State Portals.',
      mr: 'स्थानिक समस्येच्या जलद निराकरणासाठी तुम्ही तुमच्या राज्याच्या दिव्यांगजन आयुक्तांशीही संपर्क साधू शकता.',
      hi: 'स्थानीय मामले के तेज़ समाधान के लिए आप अपने राज्य के दिव्यांगजन आयुक्त से भी संपर्क कर सकते हैं।',
    },
    relatedPortalId: 'ccpd',
  },
];

export interface QuizQuestion {
  id: 'age' | 'disability' | 'udid' | 'need' | 'goal' | 'state';
  title: LocalizedText;
  options: { value: string; label: LocalizedText }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'age',
    title: {
      en: '1. What is the applicant’s age group?',
      mr: '1. अर्जदाराचा वयोगट कोणता आहे?',
      hi: '1. आवेदक का आयु वर्ग क्या है?',
    },
    options: [
      { value: 'child', label: { en: 'Below 18 years (Child / Student)', mr: '18 वर्षांखालील (मूल / विद्यार्थी)', hi: '18 वर्ष से कम (बच्चा / छात्र)' } },
      { value: 'youth', label: { en: '18 to 35 years (College / Working Age)', mr: '18 ते 35 वर्षे (महाविद्यालय / तरुण)', hi: '18 से 35 वर्ष (युवा / कार्यशील)' } },
      { value: 'adult', label: { en: '36 to 59 years (Adult)', mr: '36 ते 59 वर्षे (प्रौढ)', hi: '36 से 59 वर्ष (वयस्क)' } },
      { value: 'senior', label: { en: '60 years or above (Senior Citizen)', mr: '60 वर्षे किंवा अधिक (ज्येष्ठ नागरिक)', hi: '60 वर्ष या अधिक (वरिष्ठ नागरिक)' } },
    ],
  },
  {
    id: 'disability',
    title: {
      en: '2. Which disability category applies best?',
      mr: '2. कोणता अपंगत्व प्रकार लागू होतो?',
      hi: '2. कौन सी दिव्यांगता श्रेणी लागू होती है?',
    },
    options: [
      { value: 'locomotor', label: { en: 'Locomotor / Physical Mobility', mr: 'शारीरिक / चालण्याशी संबंधित', hi: 'शारीरिक / लोकोमोटर' } },
      { value: 'visual', label: { en: 'Visual Impairment (Blind / Low Vision)', mr: 'दृष्टीदोष (अंध / कमी दृष्टी)', hi: 'दृष्टिबाधित (कम दृष्टि / पूर्ण)' } },
      { value: 'hearing', label: { en: 'Hearing or Speech Disability', mr: 'श्रवण किंवा वाणी दोष', hi: 'श्रवण या वाणी दिव्यांगता' } },
      { value: 'intellectual', label: { en: 'Autism, CP, or Intellectual Disability', mr: 'ऑटिझम, सेरेब्रल पाल्सी किंवा बौद्धिक', hi: 'ऑटिज्म, CP या बौद्धिक दिव्यांगता' } },
      { value: 'multiple', label: { en: 'Multiple Disabilities', mr: 'बहुविकलांगता', hi: 'बहु-दिव्यांगता' } },
      { value: 'other', label: { en: 'Other / Prefer not to say', mr: 'इतर / सांगायचे नाही', hi: 'अन्य / नहीं बताना चाहते' } },
    ],
  },
  {
    id: 'udid',
    title: {
      en: '3. Do you already have a UDID Card or Disability Certificate?',
      mr: '3. तुमच्याकडे आधीच UDID कार्ड किंवा अपंगत्व प्रमाणपत्र आहे का?',
      hi: '3. क्या आपके पास पहले से UDID कार्ड या दिव्यांगता प्रमाणपत्र है?',
    },
    options: [
      { value: 'yes', label: { en: 'Yes, I have a UDID Card', mr: 'होय, माझ्याकडे UDID कार्ड आहे', hi: 'हां, मेरे पास UDID कार्ड है' } },
      { value: 'paper', label: { en: 'Only a paper Disability Certificate', mr: 'फक्त कागदी अपंगत्व प्रमाणपत्र आहे', hi: 'केवल कागजी दिव्यांगता प्रमाणपत्र है' } },
      { value: 'no', label: { en: 'No, I need to apply for one', mr: 'नाही, मला नवीन अर्ज करायचा आहे', hi: 'नहीं, मुझे नया आवेदन करना है' } },
      { value: 'unsure', label: { en: 'I am not sure', mr: 'मला खात्री नाही', hi: 'मुझे पक्का नहीं पता' } },
    ],
  },
  {
    id: 'need',
    title: {
      en: '4. What is your main need right now?',
      mr: '4. तुम्हाला सध्या कोणती मुख्य मदत हवी आहे?',
      hi: '4. आपको अभी मुख्य रूप से किस सहायता की ज़रूरत है?',
    },
    options: [
      { value: 'id', label: { en: 'ID Card, Certificate, or Travel Pass', mr: 'ओळखपत्र, दाखला किंवा प्रवास पास', hi: 'पहचान पत्र, प्रमाणपत्र या यात्रा पास' } },
      { value: 'education', label: { en: 'Scholarship, Books, or Learning Support', mr: 'शिष्यवृत्ती, पुस्तके किंवा शिक्षण मदत', hi: 'छात्रवृत्ति, किताबें या शिक्षा सहायता' } },
      { value: 'financial', label: { en: 'Monthly Pension, Insurance, or Loan', mr: 'मासिक पेन्शन, विमा किंवा कर्ज', hi: 'मासिक पेंशन, बीमा या ऋण' } },
      { value: 'rehab', label: { en: 'Wheelchair, Hearing Aid, Limbs, or Therapy', mr: 'व्हीलचेअर, श्रवणयंत्र, अवयव किंवा थेरपी', hi: 'व्हीलचेयर, श्रवण यंत्र, अंग या थेरेपी' } },
      { value: 'rights', label: { en: 'File a Grievance / Accessibility Complaint', mr: 'तक्रार निवारण / हक्क संरक्षण', hi: 'शिकायत निवारण / अधिकार संरक्षण' } },
    ],
  },
  {
    id: 'goal',
    title: {
      en: '5. Are you also looking for job training, business loans, or travel discounts?',
      mr: '5. तुम्हाला नोकरी प्रशिक्षण, व्यवसाय कर्ज किंवा रेल्वे सवलतही हवी आहे का?',
      hi: '5. क्या आप कौशल प्रशिक्षण, व्यवसाय ऋण या रेल रियायत भी चाहते हैं?',
    },
    options: [
      { value: 'jobs', label: { en: 'Free Skill Training / Jobs', mr: 'मोफत कौशल्य प्रशिक्षण / नोकरी', hi: 'निःशुल्क कौशल प्रशिक्षण / नौकरी' } },
      { value: 'business', label: { en: 'Low-Interest Business / Vehicle Loan', mr: 'कमी व्याज व्यवसाय / वाहन कर्ज', hi: 'कम ब्याज व्यवसाय / वाहन ऋण' } },
      { value: 'travel', label: { en: 'Railway Travel Concession Card', mr: 'रेल्वे प्रवास सवलत ओळखपत्र', hi: 'रेलवे यात्रा रियायत कार्ड' } },
      { value: 'helpcenter', label: { en: 'Nearby Centre to Help Me Apply', mr: 'जवळचे अर्ज मदत केंद्र (CSC)', hi: 'आवेदन में मदद हेतु नज़दीकी केंद्र (CSC)' } },
      { value: 'none', label: { en: 'Skip / Not right now', mr: 'पुढे जा / सध्या नको', hi: 'छोड़ें / अभी नहीं' } },
    ],
  },
  {
    id: 'state',
    title: {
      en: '6. Which state do you live in?',
      mr: '6. तुम्ही कोणत्या राज्यात राहता?',
      hi: '6. आप किस राज्य में रहते हैं?',
    },
    options: [
      ...STATE_OPTIONS.map((s) => ({ value: s.code, label: s.name })),
      { value: 'OTHER', label: { en: 'Another State / UT', mr: 'इतर राज्य / केंद्रशासित प्रदेश', hi: 'अन्य राज्य / केंद्र शासित प्रदेश' } },
    ],
  },
];

export interface UIStrings {
  brand: string;
  navPortals: string;
  navQuiz: string;
  navTools: string;
  navChecklist: string;
  saveOffline: string;
  skipToContent: string;
  langLabel: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  themeContrast: string;
  textSizeLabel: string;
  listenPage: string;
  stopReading: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroImgCaption: string;
  searchPlaceholder: string;
  searchLabel: string;
  voiceSearchBtn: string;
  voiceListening: string;
  voiceUnsupported: string;
  voiceError: string;
  clearSearch: string;
  quickTopicsLabel: string;
  portalHubTitle: string;
  portalHubDesc: string;
  stateSelectorLabel: string;
  stateChooseHeading: string;
  stateChooseHint: string;
  stateSelectPlaceholder: string;
  statesGroupLabel: string;
  utsGroupLabel: string;
  backToStates: string;
  centralLabel: string;
  stateLabel: string;
  noResultsTitle: string;
  noResultsDesc: string;
  resetFilters: string;
  readAloud: string;
  stopAloud: string;
  openPortalBtn: string;
  callHelplineBtn: string;
  whatsappShareBtn: string;
  checklistProgress: string;
  quizTitle: string;
  quizDesc: string;
  quizStepOf: string;
  quizBack: string;
  quizRestart: string;
  quizResultTitle: string;
  quizResultSubtitle: string;
  quizShareResults: string;
  quizNoStateMsg: string;
  toolsTitle: string;
  toolsDesc: string;
  photoToolTitle: string;
  photoToolDesc: string;
  photoUploadBtn: string;
  photoPresetLabel: string;
  photoTargetLabel: string;
  photoCropLabel: string;
  cropTop: string;
  cropCenter: string;
  cropBottom: string;
  originalLabel: string;
  resizedLabel: string;
  downloadPhotoBtn: string;
  photoReadyMsg: string;
  photoWarnMsg: string;
  pdfToolTitle: string;
  pdfToolDesc: string;
  pdfUploadBtn: string;
  pdfLimitHeading: string;
  pdfPass: string;
  pdfTooLarge: string;
  pdfCompressBtn: string;
  pdfCompressing: string;
  pdfDownloadBtn: string;
  pdfNoJpegNote: string;
  pdfImgConvertTitle: string;
  pdfImgConvertDesc: string;
  pdfImgUploadBtn: string;
  pdfTargetSizeLabel: string;
  pdfPagesLabel: string;
  checklistSectionTitle: string;
  checklistSectionDesc: string;
  checklistSelectPortal: string;
  checklistModalTitle: string;
  checklistReadyCount: string;
  checklistReset: string;
  checklistNeedTools: string;
  checklistProceedBtn: string;
  checklistCloseBtn: string;
  checklistTip: string;
  footerNote: string;
  footerOfflineTitle: string;
  footerOfflineDesc: string;
  offlineDownloadedMsg: string;
  categories: Record<PortalCategory, string>;
  quickTopics: { label: string; query: string }[];
  whatsappIntro: string;
  whatsappDocsHeading: string;
  whatsappHelplineLabel: string;
  whatsappLinkLabel: string;
  whatsappFooter: string;
  disabilityFilterLabel: string;
  disabilityTypes: Record<DisabilityType, string>;
  comfortSpacingLabel: string;
  comfortSpacingOn: string;
  copyDetailsBtn: string;
  copiedBtn: string;
  printSheetBtn: string;
  emailLabel: string;
  whatsappBotLabel: string;
  lastVerifiedLabel: string;
  printSheetHeading: string;
  printSheetSub: string;
  printSheetChecklist: string;
  printSheetFooter: string;
  installAppBtn: string;
  installIOSTitle: string;
  installIOSDesc: string;
  offlineBannerText: string;
  footerExtraHelplines: string;
  navGuides: string;
  navTracker: string;
  savePortalBtn: string;
  savedPortalBtn: string;
  savedFilterBtn: string;
  savedEmptyTitle: string;
  savedEmptyDesc: string;
  resultsCountLabel: string;
  cleanSignatureLabel: string;
  cleanSignatureHint: string;
  guidesTitle: string;
  guidesDesc: string;
  guidesTipLabel: string;
  guidesOpenPortalBtn: string;
  trackerTitle: string;
  trackerDesc: string;
  trackerAddHeading: string;
  trackerPortalLabel: string;
  trackerAppNoLabel: string;
  trackerDateLabel: string;
  trackerStatusLabel: string;
  trackerFollowUpLabel: string;
  trackerNotesLabel: string;
  trackerSaveBtn: string;
  trackerEmpty: string;
  trackerDeleteBtn: string;
  trackerCopyBtn: string;
  trackerStatuses: Record<'planned' | 'submitted' | 'pending' | 'approved' | 'rejected', string>;
}

export const UI_STRINGS: Record<Lang, UIStrings> = {
  en: {
    brand: 'Chaitanya',
    navPortals: 'Portals',
    navQuiz: 'Eligibility Quiz',
    navTools: 'Document Tools',
    navChecklist: 'Checklist',
    saveOffline: 'Save Offline File',
    skipToContent: 'Skip to main content',
    langLabel: 'Language',
    themeLabel: 'Display',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeContrast: 'High Contrast',
    textSizeLabel: 'Text size',
    listenPage: 'Listen to Summary',
    stopReading: 'Stop Reading',
    heroTitle: 'Every official Indian disability portal, organized in one calm place.',
    heroSubtitle: 'Find UDID cards, pensions, scholarships, assistive devices, and state welfare offices from home—with voice search, read-aloud support, Marathi & Hindi languages, and offline photo and PDF tools.',
    heroCtaPrimary: 'Browse Official Portals',
    heroCtaSecondary: 'Take 1-Minute Quiz',
    heroImgCaption: 'Built to replace confusing searches across dozens of scattered government websites with one clear, accessible hub.',
    searchPlaceholder: 'Search UDID, pension, scholarship, wheelchair, Maharashtra…',
    searchLabel: 'Search schemes and portals',
    voiceSearchBtn: 'Speak to Search',
    voiceListening: 'Listening… say a scheme name',
    voiceUnsupported: 'Voice search is best supported in Google Chrome. You can still type or tap a quick topic below.',
    voiceError: 'Could not hear voice clearly. Please check microphone permission and try again.',
    clearSearch: 'Clear',
    quickTopicsLabel: 'Popular searches:',
    portalHubTitle: 'Central & State Portal Hub',
    portalHubDesc: 'Official verified government links with direct helpline numbers, document checklists, and one-click WhatsApp sharing.',
    stateSelectorLabel: 'Your State / UT:',
    stateChooseHeading: 'Choose Your State or Union Territory (All 28 States & 8 UTs)',
    stateChooseHint: 'Pick your state from the list or dropdown below to open its official disability welfare portal.',
    stateSelectPlaceholder: 'Select a state or union territory…',
    statesGroupLabel: 'States (28)',
    utsGroupLabel: 'Union Territories (8)',
    backToStates: 'Change State / UT',
    centralLabel: 'Central Portal',
    stateLabel: 'State Portal',
    noResultsTitle: 'No matching portals found',
    noResultsDesc: 'Try clearing your search or choosing "All Portals" to see every available government service.',
    resetFilters: 'Show All Portals',
    readAloud: 'Read Aloud',
    stopAloud: 'Stop',
    openPortalBtn: 'Open Portal & Checklist',
    callHelplineBtn: 'Call',
    whatsappShareBtn: 'WhatsApp Share',
    checklistProgress: 'docs ready',
    quizTitle: 'Simple Eligibility Quiz',
    quizDesc: 'Answer 4 quick questions with large buttons to find the exact government portals and schemes that fit you.',
    quizStepOf: 'Step',
    quizBack: 'Previous Question',
    quizRestart: 'Start Over',
    quizResultTitle: 'Recommended Portals for You',
    quizResultSubtitle: 'Tap any portal below to check required documents, call the helpline, or share this list on WhatsApp.',
    quizShareResults: 'Share My Results on WhatsApp',
    quizNoStateMsg: 'We showed the matching Central Government portals below. Select your district social welfare office via depwd.gov.in for local state schemes.',
    toolsTitle: 'Offline Document Preparation Tools',
    toolsDesc: 'Prepare passport photos and verify or shrink PDF documents right inside your browser. Files never leave your computer or phone.',
    photoToolTitle: 'Passport Photo Resizer (20 KB – 50 KB)',
    photoToolDesc: 'Government portals reject photos that are too big or too small. Upload any clear photo and automatically resize it inside the exact KB limit.',
    photoUploadBtn: 'Choose Photo (JPG / PNG)',
    photoPresetLabel: 'Dimensions',
    photoTargetLabel: 'Target File Size',
    photoCropLabel: 'Focus Position',
    cropTop: 'Top (Face)',
    cropCenter: 'Center',
    cropBottom: 'Bottom',
    originalLabel: 'Original',
    resizedLabel: 'Resized (Ready)',
    downloadPhotoBtn: 'Download Resized JPG',
    photoReadyMsg: 'Ready to upload — file size is inside the target limit.',
    photoWarnMsg: 'Close to target range — try switching dimensions if portal rejects it.',
    pdfToolTitle: 'PDF Size Checker & Offline Compressor',
    pdfToolDesc: 'Check if your certificate PDF fits common Indian government upload limits, shrink scanned image PDFs, or turn document photos into one small PDF.',
    pdfUploadBtn: 'Check or Compress a PDF',
    pdfLimitHeading: 'Portal Upload Limit Check',
    pdfPass: 'Fits limit',
    pdfTooLarge: 'Too large',
    pdfCompressBtn: 'Shrink Scanned PDF Offline',
    pdfCompressing: 'Compressing…',
    pdfDownloadBtn: 'Download Smaller PDF',
    pdfNoJpegNote: 'This PDF uses vector text or non-JPEG streams that cannot be shrunk safely offline. If it is a scanned document, upload photos of its pages below to build a fresh compact PDF.',
    pdfImgConvertTitle: 'Or Combine Photos into a Small PDF',
    pdfImgConvertDesc: 'Take or select 1–5 photos of your Aadhaar, income certificate, or medical report to merge them into one upload-ready PDF.',
    pdfImgUploadBtn: 'Select Document Photos',
    pdfTargetSizeLabel: 'Target PDF limit',
    pdfPagesLabel: 'Estimated pages',
    checklistSectionTitle: 'Saved Document Checklist',
    checklistSectionDesc: 'Pick any portal to review and tick off the papers you already have ready. Your progress is saved automatically on this device.',
    checklistSelectPortal: 'Choose a portal',
    checklistModalTitle: 'Documents to Keep Ready',
    checklistReadyCount: 'documents checked',
    checklistReset: 'Uncheck all',
    checklistNeedTools: 'Need to resize your photo or check a PDF?',
    checklistProceedBtn: 'Continue to Official Website',
    checklistCloseBtn: 'Close',
    checklistTip: 'Clicking "Continue to Official Website" opens the genuine .gov.in / .nic.in portal in a new tab. Your checklist stays saved here.',
    footerNote: 'Chaitanya is an independent accessibility directory that links directly to official Indian government portals. Always verify scheme deadlines on the official department website.',
    footerOfflineTitle: 'Run Offline in Chrome',
    footerOfflineDesc: 'Download the single self-contained HTML file to keep on your computer, USB drive, or phone and share with family members.',
    offlineDownloadedMsg: 'Downloaded chaitanya-disability-portal.html — open it directly in Google Chrome anytime.',
    categories: {
      all: 'All Portals',
      id: 'ID & Certificates',
      financial: 'Pension, Insurance & Loans',
      education: 'Education & Scholarships',
      rehab: 'Aids, Rehab & Rights',
      services: 'Grievance, Travel & Jobs',
      state: 'State Portals',
    },
    quickTopics: [
      { label: 'UDID Card', query: 'udid' },
      { label: 'Railways Pass', query: 'railway' },
      { label: 'Complaint / CCPD', query: 'ccpd' },
      { label: 'Jobs & Skills', query: 'pmdaksh' },
      { label: 'Scholarship', query: 'scholarship' },
      { label: 'Health Insurance', query: 'niramaya' },
      { label: 'Wheelchair & Aids', query: 'adip' },
    ],
    whatsappIntro: 'Official Government Disability Portal Details (via Chaitanya):',
    whatsappDocsHeading: 'Documents to Keep Ready:',
    whatsappHelplineLabel: 'Helpline',
    whatsappLinkLabel: 'Official Portal',
    whatsappFooter: 'Shared from Chaitanya — Disability Welfare Portal Hub',
    disabilityFilterLabel: 'Disability type:',
    disabilityTypes: {
      all: 'All Disability Types',
      locomotor: 'Locomotor / Physical',
      visual: 'Visual Impairment',
      hearing: 'Hearing & Speech',
      intellectual: 'Intellectual / Learning',
      autism: 'Autism / Cerebral Palsy',
      multiple: 'Multiple / Chronic Conditions',
    },
    comfortSpacingLabel: 'Comfort Spacing',
    comfortSpacingOn: 'Wide Spacing On',
    copyDetailsBtn: 'Copy Details',
    copiedBtn: 'Copied!',
    printSheetBtn: 'Print Helper Sheet',
    emailLabel: 'Email',
    whatsappBotLabel: 'WhatsApp Bot',
    lastVerifiedLabel: 'Last verified',
    printSheetHeading: 'Chaitanya — Helper / Cybercafé Summary Sheet',
    printSheetSub: 'Take this printed sheet to a cybercafé, CSC centre, or family helper to apply safely on the genuine government portal.',
    printSheetChecklist: 'Documents to Keep Ready (tick as you pack them)',
    printSheetFooter: 'Always verify scheme deadlines on the official .gov.in / .nic.in website. Never pay extra fees beyond official portal charges.',
    installAppBtn: 'Install App',
    installIOSTitle: 'Install Chaitanya on iPhone / iPad',
    installIOSDesc: 'Tap the Share icon at the bottom of Safari, then choose "Add to Home Screen". Chaitanya will open like an app and work offline.',
    offlineBannerText: 'You are offline. Saved portals, checklists, quiz, and Photo/PDF tools still work on this device.',
    footerExtraHelplines: 'DEPwD WhatsApp Bot: 9646622622  ·  KIRAN Mental Health & Rehab Helpline: 1800-599-0019  ·  Rail Madad: 139  ·  ALIMCO: 1800-180-5129',
    navGuides: 'Guides',
    navTracker: 'Tracker',
    savePortalBtn: 'Save',
    savedPortalBtn: 'Saved',
    savedFilterBtn: 'Saved Portals',
    savedEmptyTitle: 'No saved portals yet',
    savedEmptyDesc: 'Tap "Save" on any portal card to bookmark it here for quick access next time.',
    resultsCountLabel: 'portals shown',
    cleanSignatureLabel: 'Clean signature / thumb background (whiten paper)',
    cleanSignatureHint: 'Automatically turns grey paper photos into crisp black ink on pure white—ideal for 10–30 KB JPG uploads.',
    guidesTitle: 'Simple Step-by-Step Guides',
    guidesDesc: 'Plain-language walkthroughs for first-time applicants, families, and helpers—with Read-Aloud support on every guide.',
    guidesTipLabel: 'Helpful tip',
    guidesOpenPortalBtn: 'Open Official Portal Checklist',
    trackerTitle: 'My Application Tracker (Saved Locally)',
    trackerDesc: 'Keep your UDID enrolment number, scholarship ID, submission date, and follow-up notes safely on this device. Nothing is uploaded anywhere.',
    trackerAddHeading: 'Add an Application Record',
    trackerPortalLabel: 'Portal / Scheme',
    trackerAppNoLabel: 'Acknowledgement / Enrolment No.',
    trackerDateLabel: 'Date Submitted',
    trackerStatusLabel: 'Status',
    trackerFollowUpLabel: 'Next Follow-Up Date',
    trackerNotesLabel: 'Notes (hospital date, office, helper)',
    trackerSaveBtn: 'Save Record',
    trackerEmpty: 'No applications saved yet. Add your first reference number above so you never lose it.',
    trackerDeleteBtn: 'Remove',
    trackerCopyBtn: 'Copy Summary',
    trackerStatuses: {
      planned: 'Preparing Docs',
      submitted: 'Submitted',
      pending: 'Under Verification',
      approved: 'Approved / Done',
      rejected: 'Action Needed',
    },
  },
  mr: {
    brand: 'चैतन्य',
    navPortals: 'पोर्टल्स',
    navQuiz: 'पात्रता प्रश्नमंजुषा',
    navTools: 'कागदपत्र साधने',
    navChecklist: 'यादी',
    saveOffline: 'ऑफलाइन फाईल जतन करा',
    skipToContent: 'मुख्य मजकुराकडे जा',
    langLabel: 'भाषा',
    themeLabel: 'दृश्य',
    themeLight: 'प्रकाशित',
    themeDark: 'डार्क',
    themeContrast: 'उच्च कॉन्ट्रास्ट',
    textSizeLabel: 'अक्षर आकार',
    listenPage: 'सारांश ऐका',
    stopReading: 'वाचणे थांबवा',
    heroTitle: 'भारतातील सर्व अधिकृत दिव्यांग कल्याण पोर्टल्स एकाच सोप्या ठिकाणी.',
    heroSubtitle: 'UDID कार्ड, पेन्शन, शिष्यवृत्ती, सहाय्यक साधने आणि राज्य सेवा घरबसल्या शोधा—व्हॉइस सर्च, वाचून दाखवण्याची सुविधा, मराठी-हिंदी भाषा आणि ऑफलाइन फोटो/PDF साधनांसह.',
    heroCtaPrimary: 'अधिकृत पोर्टल्स पहा',
    heroCtaSecondary: '1 मिनिटाची प्रश्नमंजुषा घ्या',
    heroImgCaption: 'वेगवेगळ्या सरकारी वेबसाइट्स शोधण्याचा गोंधळ कमी करण्यासाठी तयार केलेले एक सुलभ माहिती केंद्र.',
    searchPlaceholder: 'UDID, पेन्शन, शिष्यवृत्ती, व्हीलचेअर, महाराष्ट्र शोधा…',
    searchLabel: 'योजना आणि पोर्टल्स शोधा',
    voiceSearchBtn: 'बोलून शोधा',
    voiceListening: 'ऐकत आहोत… योजनेचे नाव सांगा',
    voiceUnsupported: 'व्हॉइस सर्च Google Chrome मध्ये उत्तम चालते. तुम्ही खाली टाइप करू शकता किंवा विषयावर क्लिक करा.',
    voiceError: 'आवाज स्पष्ट ऐकू आला नाही. कृपया मायक्रोफोन परवानगी तपासा आणि पुन्हा प्रयत्न करा.',
    clearSearch: 'पुसा',
    quickTopicsLabel: 'लोकप्रिय शोध:',
    portalHubTitle: 'केंद्रीय व राज्य पोर्टल केंद्र',
    portalHubDesc: 'थेट हेल्पलाइन क्रमांक, आवश्यक कागदपत्रांची यादी आणि एक-क्लिक WhatsApp शेअर सुविधेसह अधिकृत सरकारी लिंक्स.',
    stateSelectorLabel: 'तुमचे राज्य / केंद्रशासित प्रदेश:',
    stateChooseHeading: 'तुमचे राज्य किंवा केंद्रशासित प्रदेश निवडा (सर्व 28 राज्ये व 8 केंद्रशासित प्रदेश)',
    stateChooseHint: 'अधिकृत दिव्यांग कल्याण पोर्टल उघडण्यासाठी खालील यादीतून तुमचे राज्य निवडा.',
    stateSelectPlaceholder: 'राज्य किंवा केंद्रशासित प्रदेश निवडा…',
    statesGroupLabel: 'राज्ये (28)',
    utsGroupLabel: 'केंद्रशासित प्रदेश (8)',
    backToStates: 'राज्य बदला',
    centralLabel: 'केंद्रीय पोर्टल',
    stateLabel: 'राज्य पोर्टल',
    noResultsTitle: 'कोणतेही जुळणारे पोर्टल सापडले नाही',
    noResultsDesc: 'सर्व उपलब्ध सरकारी सेवा पाहण्यासाठी शोध पुसा किंवा "सर्व पोर्टल्स" निवडा.',
    resetFilters: 'सर्व पोर्टल्स दाखवा',
    readAloud: 'वाचून ऐका',
    stopAloud: 'थांबवा',
    openPortalBtn: 'पोर्टल व कागदपत्र यादी उघडा',
    callHelplineBtn: 'कॉल',
    whatsappShareBtn: 'WhatsApp शेअर',
    checklistProgress: 'कागदपत्रे तयार',
    quizTitle: 'सोपी पात्रता प्रश्नमंजुषा',
    quizDesc: 'तुमच्यासाठी योग्य सरकारी पोर्टल्स आणि योजना शोधण्यासाठी 4 सोप्या प्रश्नांची उत्तरे द्या.',
    quizStepOf: 'टप्पा',
    quizBack: 'मागील प्रश्न',
    quizRestart: 'पुन्हा सुरू करा',
    quizResultTitle: 'तुमच्यासाठी योग्य पोर्टल्स',
    quizResultSubtitle: 'आवश्यक कागदपत्रे पाहण्यासाठी, हेल्पलाइनवर कॉल करण्यासाठी किंवा WhatsApp वर शेअर करण्यासाठी खाली क्लिक करा.',
    quizShareResults: 'हा निकाल WhatsApp वर शेअर करा',
    quizNoStateMsg: 'खाली जुळणारी केंद्रीय सरकारी पोर्टल्स दाखवली आहेत. स्थानिक योजनांसाठी depwd.gov.in द्वारे जिल्हा समाज कल्याण कार्यालयाशी संपर्क साधा.',
    toolsTitle: 'ऑफलाइन कागदपत्र तयारी साधने',
    toolsDesc: 'पासपोर्ट फोटो लहान करा आणि PDF तपासा किंवा कॉम्प्रेस करा. तुमच्या फाईल्स कुठेही अपलोड केल्या जात नाहीत—सर्व काम तुमच्या डिव्हाइसवरच होते.',
    photoToolTitle: 'पासपोर्ट फोटो रिसायझर (20 KB – 50 KB)',
    photoToolDesc: 'सरकारी फॉर्मसाठी फोटो खूप मोठा किंवा खूप लहान असल्यास नाकारला जातो. तुमचा फोटो निवडा आणि अचूक KB मर्यादेत तयार करा.',
    photoUploadBtn: 'फोटो निवडा (JPG / PNG)',
    photoPresetLabel: 'आकार (पिक्सेल)',
    photoTargetLabel: 'लक्ष्य फाईल आकार',
    photoCropLabel: 'फोकस बाजू',
    cropTop: 'वर (चेहरा)',
    cropCenter: 'मध्यभागी',
    cropBottom: 'खाली',
    originalLabel: 'मूळ फोटो',
    resizedLabel: 'तयार फोटो',
    downloadPhotoBtn: 'तयार JPG डाउनलोड करा',
    photoReadyMsg: 'अपलोडसाठी तयार — फाईल आकार दिलेल्या मर्यादेत आहे.',
    photoWarnMsg: 'लक्ष्याच्या जवळ आहे — पोर्टलने नाकारल्यास वेगळे पिक्सेल आकार वापरा.',
    pdfToolTitle: 'PDF आकार तपासणी व ऑफलाइन कॉम्प्रेसर',
    pdfToolDesc: 'तुमचे प्रमाणपत्र PDF सरकारी मर्यादेत बसते का ते तपासा, स्कॅन केलेले PDF लहान करा किंवा फोटो एकत्र करून छोटे PDF बनवा.',
    pdfUploadBtn: 'PDF तपासा किंवा कॉम्प्रेस करा',
    pdfLimitHeading: 'सरकारी अपलोड मर्यादा तपासणी',
    pdfPass: 'मर्यादेत बसते',
    pdfTooLarge: 'खूप मोठी फाईल',
    pdfCompressBtn: 'स्कॅन केलेले PDF लहान करा',
    pdfCompressing: 'लहान करत आहोत…',
    pdfDownloadBtn: 'लहान PDF डाउनलोड करा',
    pdfNoJpegNote: 'या PDF मधील मजकूर ऑफलाइन अधिक लहान करता येत नाही. स्कॅन केलेली कागदपत्रे असल्यास खाली फोटो अपलोड करून नवीन लहान PDF तयार करा.',
    pdfImgConvertTitle: 'किंवा फोटो जोडून लहान PDF बनवा',
    pdfImgConvertDesc: 'आधार, उत्पन्न दाखला किंवा वैद्यकीय अहवालाचे 1–5 फोटो निवडा आणि एकाच अपलोड-योग्य PDF मध्ये बदला.',
    pdfImgUploadBtn: 'कागदपत्रांचे फोटो निवडा',
    pdfTargetSizeLabel: 'लक्ष्य PDF मर्यादा',
    pdfPagesLabel: 'अंदाजे पाने',
    checklistSectionTitle: 'जतन केलेली कागदपत्र यादी',
    checklistSectionDesc: 'कोणतेही पोर्टल निवडा आणि तुमच्याकडे तयार असलेल्या कागदपत्रांवर खूण करा. तुमची प्रगती या डिव्हाइसवर आपोआप जतन होते.',
    checklistSelectPortal: 'पोर्टल निवडा',
    checklistModalTitle: 'तयार ठेवायची कागदपत्रे',
    checklistReadyCount: 'कागदपत्रे तपासली',
    checklistReset: 'सर्व खुणा काढा',
    checklistNeedTools: 'फोटो लहान करायचा आहे किंवा PDF तपासायची आहे?',
    checklistProceedBtn: 'अधिकृत वेबसाइटवर जा',
    checklistCloseBtn: 'बंद करा',
    checklistTip: '"अधिकृत वेबसाइटवर जा" वर क्लिक केल्यास मूळ .gov.in / .nic.in पोर्टल नवीन टॅबमध्ये उघडेल.',
    footerNote: 'चैतन्य हे अधिकृत भारतीय सरकारी पोर्टल्सपर्यंत पोहोचणारे एक सुलभ माहिती केंद्र आहे. अंतिम मुदत व अटी नेहमी मूळ सरकारी वेबसाइटवर तपासा.',
    footerOfflineTitle: 'Chrome मध्ये ऑफलाइन वापरा',
    footerOfflineDesc: 'ही संपूर्ण सिंगल-फाईल HTML प्रत डाउनलोड करा आणि संगणक किंवा फोनवर इंटरनेटशिवायही उघडून वापरा.',
    offlineDownloadedMsg: 'chaitanya-disability-portal.html डाउनलोड झाली — Google Chrome मध्ये थेट उघडून वापरा.',
    categories: {
      all: 'सर्व पोर्टल्स',
      id: 'ओळखपत्र व दाखले',
      financial: 'पेन्शन, विमा व कर्ज',
      education: 'शिक्षण व शिष्यवृत्ती',
      rehab: 'साधने, पुनर्वसन व हक्क',
      services: 'तक्रार, प्रवास व रोजगार',
      state: 'राज्य पोर्टल्स',
    },
    quickTopics: [
      { label: 'UDID कार्ड', query: 'udid' },
      { label: 'रेल्वे पास', query: 'railway' },
      { label: 'तक्रार / CCPD', query: 'ccpd' },
      { label: 'कौशल्य व नोकरी', query: 'pmdaksh' },
      { label: 'शिष्यवृत्ती', query: 'scholarship' },
      { label: 'निरामया विमा', query: 'niramaya' },
      { label: 'व्हीलचेअर व साधने', query: 'adip' },
    ],
    whatsappIntro: 'अधिकृत सरकारी दिव्यांग पोर्टल माहिती (चैतन्य द्वारे):',
    whatsappDocsHeading: 'तयार ठेवायची कागदपत्रे:',
    whatsappHelplineLabel: 'हेल्पलाइन',
    whatsappLinkLabel: 'अधिकृत पोर्टल',
    whatsappFooter: 'चैतन्य — दिव्यांग कल्याण पोर्टल केंद्रावरून पाठवले',
    disabilityFilterLabel: 'अपंगत्व प्रकार:',
    disabilityTypes: {
      all: 'सर्व अपंगत्व प्रकार',
      locomotor: 'शारीरिक / लोकोमोटर',
      visual: 'दृष्टीदोष',
      hearing: 'श्रवण व वाणी',
      intellectual: 'बौद्धिक / अध्ययन',
      autism: 'ऑटिझम / सेरेब्रल पाल्सी',
      multiple: 'बहुविकलांगता / दीर्घ आजार',
    },
    comfortSpacingLabel: 'सुलभ अंतर',
    comfortSpacingOn: 'जास्त अंतर सुरू',
    copyDetailsBtn: 'माहिती कॉपी करा',
    copiedBtn: 'कॉपी झाले!',
    printSheetBtn: 'मदतनीस प्रत प्रिंट करा',
    emailLabel: 'ईमेल',
    whatsappBotLabel: 'WhatsApp बॉट',
    lastVerifiedLabel: 'शेवटची पडताळणी',
    printSheetHeading: 'चैतन्य — मदतनीस / सायबरकॅफे सारांश पत्रक',
    printSheetSub: 'मूळ सरकारी पोर्टलवर सुरक्षित अर्ज करण्यासाठी हे प्रिंट केलेले पत्रक सायबरकॅफे, आपले सरकार केंद्र किंवा मदतनीसाकडे घेऊन जा.',
    printSheetChecklist: 'तयार ठेवायची कागदपत्रे (जमल्यावर खूण करा)',
    printSheetFooter: 'अंतिम मुदत नेहमी मूळ .gov.in / .nic.in वेबसाइटवर तपासा. अधिकृत शुल्कापेक्षा जास्त पैसे देऊ नका.',
    installAppBtn: 'अॅप इन्स्टॉल करा',
    installIOSTitle: 'iPhone / iPad वर चैतन्य इन्स्टॉल करा',
    installIOSDesc: 'Safari च्या तळाशी Share आयकॉन दाबा आणि "Add to Home Screen" निवडा. चैतन्य अॅपप्रमाणे उघडेल आणि ऑफलाइनही चालेल.',
    offlineBannerText: 'तुम्ही ऑफलाइन आहात. जतन केलेली पोर्टल्स, यादी, प्रश्नमंजुषा आणि फोटो/PDF साधने अजूनही काम करत आहेत.',
    footerExtraHelplines: 'DEPwD WhatsApp बॉट: 9646622622  ·  KIRAN मानसिक आरोग्य हेल्पलाइन: 1800-599-0019  ·  रेल मदत: 139  ·  ALIMCO: 1800-180-5129',
    navGuides: 'मार्गदर्शिका',
    navTracker: 'अर्ज नोंदवही',
    savePortalBtn: 'जतन करा',
    savedPortalBtn: 'जतन केले',
    savedFilterBtn: 'जतन केलेली पोर्टल्स',
    savedEmptyTitle: 'अजून कोणतेही पोर्टल जतन केलेले नाही',
    savedEmptyDesc: 'पुढच्या वेळी लगेच उघडण्यासाठी कोणत्याही पोर्टल कार्डवरील "जतन करा" वर क्लिक करा.',
    resultsCountLabel: 'पोर्टल्स दिसत आहेत',
    cleanSignatureLabel: 'सही / अंगठ्याची पार्श्वभूमी स्वच्छ करा (कागद पांढरा करा)',
    cleanSignatureHint: 'ग्रे किंवा काळसर फोटोमधील सही स्पष्ट काळ्या शाईत व पांढऱ्या कागदावर तयार करते—10–30 KB साठी उपयुक्त.',
    guidesTitle: 'सोप्या पायरी-पायरीने मार्गदर्शिका',
    guidesDesc: 'प्रथमच अर्ज करणारे नागरिक, कुटुंबे आणि मदतनीसांसाठी साध्या भाषेत सूचना—वाचून ऐकण्याच्या सुविधेसह.',
    guidesTipLabel: 'उपयुक्त टीप',
    guidesOpenPortalBtn: 'अधिकृत पोर्टल यादी उघडा',
    trackerTitle: 'माझी अर्ज नोंदवही (केवळ या डिव्हाइसवर जतन)',
    trackerDesc: 'तुमचा UDID क्रमांक, शिष्यवृत्ती अर्ज क्रमांक, तारीख आणि नोंदी येथे सुरक्षित ठेवा. माहिती कुठेही अपलोड होत नाही.',
    trackerAddHeading: 'नवीन अर्ज नोंद जोडा',
    trackerPortalLabel: 'पोर्टल / योजना',
    trackerAppNoLabel: 'अर्ज / एनरोलमेंट क्रमांक',
    trackerDateLabel: 'अर्ज केल्याची तारीख',
    trackerStatusLabel: 'स्थिती',
    trackerFollowUpLabel: 'पुढील पाठपुरावा तारीख',
    trackerNotesLabel: 'नोंदी (रुग्णालय, कार्यालय, मदतनीस)',
    trackerSaveBtn: 'नोंद जतन करा',
    trackerEmpty: 'अजून कोणतीही अर्ज नोंद नाही. तुमचा संदर्भ क्रमांक सुरक्षित ठेवण्यासाठी वर नोंद जोडा.',
    trackerDeleteBtn: 'काढा',
    trackerCopyBtn: 'सारांश कॉपी करा',
    trackerStatuses: {
      planned: 'कागदपत्रे तयार करत आहोत',
      submitted: 'सादर केला',
      pending: 'पडताळणी सुरू',
      approved: 'मंजूर / पूर्ण',
      rejected: 'दुरुस्ती आवश्यक',
    },
  },
  hi: {
    brand: 'चैतन्य',
    navPortals: 'पोर्टल्स',
    navQuiz: 'पात्रता प्रश्नोत्तरी',
    navTools: 'दस्तावेज़ उपकरण',
    navChecklist: 'सूची',
    saveOffline: 'ऑफ़लाइन फ़ाइल सहेजें',
    skipToContent: 'मुख्य सामग्री पर जाएं',
    langLabel: 'भाषा',
    themeLabel: 'दृश्य',
    themeLight: 'लाइट',
    themeDark: 'डार्क',
    themeContrast: 'उच्च कंट्रास्ट',
    textSizeLabel: 'अक्षर आकार',
    listenPage: 'सारांश सुनें',
    stopReading: 'पढ़ना बंद करें',
    heroTitle: 'भारत के सभी आधिकारिक दिव्यांग कल्याण पोर्टल, एक आसान जगह पर।',
    heroSubtitle: 'UDID कार्ड, पेंशन, छात्रवृत्ति, सहायक उपकरण और राज्य सेवाएं घर से खोजें—वॉइस सर्च, पढ़कर सुनाने की सुविधा, मराठी-हिंदी भाषा और ऑफ़लाइन फोटो व PDF टूल के साथ।',
    heroCtaPrimary: 'आधिकारिक पोर्टल देखें',
    heroCtaSecondary: '1-मिनट की प्रश्नोत्तरी लें',
    heroImgCaption: 'बिखरी हुई सरकारी वेबसाइटों को खोजने की उलझन खत्म करने के लिए बनाया गया एक सरल सूचना केंद्र।',
    searchPlaceholder: 'UDID, पेंशन, छात्रवृत्ति, व्हीलचेयर, महाराष्ट्र खोजें…',
    searchLabel: 'योजनाएं और पोर्टल खोजें',
    voiceSearchBtn: 'बोलकर खोजें',
    voiceListening: 'सुन रहे हैं… योजना का नाम बोलें',
    voiceUnsupported: 'वॉइस सर्च Google Chrome में सबसे अच्छा काम करता है। आप नीचे टाइप कर सकते हैं या त्वरित विषय चुन सकते हैं।',
    voiceError: 'आवाज़ स्पष्ट नहीं सुनी जा सकी। कृपया माइक्रोफोन अनुमति जांचें और पुनः प्रयास करें।',
    clearSearch: 'साफ़ करें',
    quickTopicsLabel: 'लोकप्रिय खोज:',
    portalHubTitle: 'केंद्रीय एवं राज्य पोर्टल केंद्र',
    portalHubDesc: 'सीधे हेल्पलाइन नंबर, दस्तावेज़ सूची और एक-क्लिक WhatsApp शेयर सुविधा के साथ सत्यापित सरकारी लिंक।',
    stateSelectorLabel: 'आपका राज्य / केंद्र शासित प्रदेश:',
    stateChooseHeading: 'अपना राज्य या केंद्र शासित प्रदेश चुनें (सभी 28 राज्य व 8 केंद्र शासित प्रदेश)',
    stateChooseHint: 'आधिकारिक दिव्यांग कल्याण पोर्टल खोलने के लिए नीचे सूची से अपना राज्य चुनें।',
    stateSelectPlaceholder: 'राज्य या केंद्र शासित प्रदेश चुनें…',
    statesGroupLabel: 'राज्य (28)',
    utsGroupLabel: 'केंद्र शासित प्रदेश (8)',
    backToStates: 'राज्य बदलें',
    centralLabel: 'केंद्रीय पोर्टल',
    stateLabel: 'राज्य पोर्टल',
    noResultsTitle: 'कोई मिलता-जुलता पोर्टल नहीं मिला',
    noResultsDesc: 'सभी उपलब्ध सरकारी सेवाएं देखने के लिए खोज साफ़ करें या "सभी पोर्टल्स" चुनें।',
    resetFilters: 'सभी पोर्टल्स दिखाएं',
    readAloud: 'सुनें',
    stopAloud: 'रोकें',
    openPortalBtn: 'पोर्टल व सूची खोलें',
    callHelplineBtn: 'कॉल',
    whatsappShareBtn: 'WhatsApp शेयर',
    checklistProgress: 'दस्तावेज़ तैयार',
    quizTitle: 'सरल पात्रता प्रश्नोत्तरी',
    quizDesc: 'अपने लिए सही सरकारी पोर्टल और योजनाएं जानने के लिए बड़े बटन से 4 आसान सवालों के जवाब दें।',
    quizStepOf: 'चरण',
    quizBack: 'पिछला प्रश्न',
    quizRestart: 'फिर से शुरू करें',
    quizResultTitle: 'आपके लिए अनुशंसित पोर्टल',
    quizResultSubtitle: 'आवश्यक दस्तावेज़ देखने, हेल्पलाइन पर कॉल करने या WhatsApp पर साझा करने के लिए किसी भी पोर्टल पर टैप करें।',
    quizShareResults: 'यह सूची WhatsApp पर भेजें',
    quizNoStateMsg: 'नीचे मेल खाने वाले केंद्रीय सरकारी पोर्टल दिखाए गए हैं। स्थानीय योजनाओं के लिए depwd.gov.in से अपने जिला कार्यालय से संपर्क करें।',
    toolsTitle: 'ऑफ़लाइन दस्तावेज़ तैयारी उपकरण',
    toolsDesc: 'अपने ब्राउज़र में ही पासपोर्ट फोटो रीसाइज़ करें और PDF जांचें या छोटा करें। आपकी फ़ाइलें कभी किसी सर्वर पर नहीं भेजी जातीं।',
    photoToolTitle: 'पासपोर्ट फोटो रीसाइज़र (20 KB – 50 KB)',
    photoToolDesc: 'सरकारी फॉर्म बहुत बड़ी या बहुत छोटी फोटो अस्वीकार कर देते हैं। अपनी फोटो चुनें और सही KB सीमा में तुरंत तैयार करें।',
    photoUploadBtn: 'फोटो चुनें (JPG / PNG)',
    photoPresetLabel: 'आकार (पिक्सेल)',
    photoTargetLabel: 'लक्ष्य फ़ाइल आकार',
    photoCropLabel: 'फोकस स्थिति',
    cropTop: 'ऊपर (चेहरा)',
    cropCenter: 'केंद्र',
    cropBottom: 'नीचे',
    originalLabel: 'मूल फोटो',
    resizedLabel: 'तैयार फोटो',
    downloadPhotoBtn: 'तैयार JPG डाउनलोड करें',
    photoReadyMsg: 'अपलोड के लिए तैयार — फ़ाइल आकार तय सीमा के भीतर है।',
    photoWarnMsg: 'सीमा के करीब है — पोर्टल अस्वीकार करे तो अलग आकार चुनें।',
    pdfToolTitle: 'PDF आकार जांच व ऑफ़लाइन कॉम्प्रेसर',
    pdfToolDesc: 'जांचें कि आपका प्रमाणपत्र PDF सरकारी सीमा में फिट बैठता है या नहीं, स्कैन की गई PDF छोटी करें या फोटो को एक छोटी PDF में बदलें।',
    pdfUploadBtn: 'PDF जांचें या कॉम्प्रेस करें',
    pdfLimitHeading: 'सरकारी अपलोड सीमा जांच',
    pdfPass: 'सीमा में फिट',
    pdfTooLarge: 'बहुत बड़ी फ़ाइल',
    pdfCompressBtn: 'स्कैन की गई PDF छोटी करें',
    pdfCompressing: 'छोटा कर रहे हैं…',
    pdfDownloadBtn: 'छोटी PDF डाउनलोड करें',
    pdfNoJpegNote: 'यह PDF केवल टेक्स्ट या अन्य फ़ॉर्मेट की है जिसे ऑफ़लाइन छोटा नहीं किया जा सकता। स्कैन किए गए दस्तावेज़ के लिए नीचे पेज की फोटो अपलोड करें।',
    pdfImgConvertTitle: 'या फोटो जोड़कर छोटी PDF बनाएं',
    pdfImgConvertDesc: 'आधार, आय प्रमाणपत्र या मेडिकल रिपोर्ट की 1–5 फोटो चुनें और एक अपलोड-योग्य छोटी PDF बनाएं।',
    pdfImgUploadBtn: 'दस्तावेज़ की फोटो चुनें',
    pdfTargetSizeLabel: 'लक्ष्य PDF सीमा',
    pdfPagesLabel: 'अनुमानित पृष्ठ',
    checklistSectionTitle: 'सहेजी गई दस्तावेज़ सूची',
    checklistSectionDesc: 'कोई भी पोर्टल चुनें और तैयार दस्तावेज़ों पर निशान लगाएं। आपकी प्रगति इसी डिवाइस पर सुरक्षित रहती है।',
    checklistSelectPortal: 'पोर्टल चुनें',
    checklistModalTitle: 'तैयार रखने वाले दस्तावेज़',
    checklistReadyCount: 'दस्तावेज़ जांचे गए',
    checklistReset: 'सभी निशान हटाएं',
    checklistNeedTools: 'फोटो छोटी करनी है या PDF जांचनी है?',
    checklistProceedBtn: 'आधिकारिक वेबसाइट पर जाएं',
    checklistCloseBtn: 'बंद करें',
    checklistTip: '"आधिकारिक वेबसाइट पर जाएं" पर क्लिक करने से असली .gov.in / .nic.in पोर्टल नए टैब में खुलेगा।',
    footerNote: 'चैतन्य आधिकारिक भारतीय सरकारी पोर्टल्स से जोड़ने वाला एक स्वतंत्र सुगम्यता केंद्र है। अंतिम तिथि व नियम हमेशा मूल सरकारी वेबसाइट पर जांचें।',
    footerOfflineTitle: 'Chrome में ऑफ़लाइन चलाएं',
    footerOfflineDesc: 'इस पूरी सिंगल-फ़ाइल HTML को डाउनलोड करें और बिना इंटरनेट के सीधे Google Chrome में खोलें या परिवार को भेजें।',
    offlineDownloadedMsg: 'chaitanya-disability-portal.html डाउनलोड हो गई — इसे कभी भी Google Chrome में खोलें।',
    categories: {
      all: 'सभी पोर्टल्स',
      id: 'पहचान पत्र व प्रमाणपत्र',
      financial: 'पेंशन, बीमा व ऋण',
      education: 'शिक्षा व छात्रवृत्ति',
      rehab: 'उपकरण, पुनर्वास व अधिकार',
      services: 'शिकायत, यात्रा व रोजगार',
      state: 'राज्य पोर्टल',
    },
    quickTopics: [
      { label: 'UDID कार्ड', query: 'udid' },
      { label: 'रेलवे पास', query: 'railway' },
      { label: 'शिकायत / CCPD', query: 'ccpd' },
      { label: 'कौशल व नौकरी', query: 'pmdaksh' },
      { label: 'छात्रवृत्ति', query: 'scholarship' },
      { label: 'निरामया बीमा', query: 'niramaya' },
      { label: 'व्हीलचेयर व उपकरण', query: 'adip' },
    ],
    whatsappIntro: 'आधिकारिक सरकारी दिव्यांग पोर्टल विवरण (चैतन्य द्वारा):',
    whatsappDocsHeading: 'तैयार रखने वाले दस्तावेज़:',
    whatsappHelplineLabel: 'हेल्पलाइन',
    whatsappLinkLabel: 'आधिकारिक पोर्टल',
    whatsappFooter: 'चैतन्य — दिव्यांग कल्याण पोर्टल केंद्र से साझा किया गया',
    disabilityFilterLabel: 'दिव्यांगता प्रकार:',
    disabilityTypes: {
      all: 'सभी दिव्यांगता प्रकार',
      locomotor: 'शारीरिक / लोकोमोटर',
      visual: 'दृष्टिबाधित',
      hearing: 'श्रवण व वाणी',
      intellectual: 'बौद्धिक / अध्ययन',
      autism: 'ऑटिज्म / सेरेब्रल पाल्सी',
      multiple: 'बहु-दिव्यांगता / गंभीर रोग',
    },
    comfortSpacingLabel: 'आरामदायक दूरी',
    comfortSpacingOn: 'बड़ी दूरी चालू',
    copyDetailsBtn: 'विवरण कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    printSheetBtn: 'सहायक पर्ची प्रिंट करें',
    emailLabel: 'ईमेल',
    whatsappBotLabel: 'WhatsApp बॉट',
    lastVerifiedLabel: 'अंतिम सत्यापन',
    printSheetHeading: 'चैतन्य — सहायक / साइबरकैफ़े सारांश पत्रक',
    printSheetSub: 'असली सरकारी पोर्टल पर सुरक्षित आवेदन करने के लिए यह प्रिंट की हुई पर्ची साइबरकैफ़े, CSC केंद्र या परिवार के सदस्य को दिखाएं।',
    printSheetChecklist: 'तैयार रखने वाले दस्तावेज़ (रखने पर निशान लगाएं)',
    printSheetFooter: 'अंतिम तिथि हमेशा आधिकारिक .gov.in / .nic.in वेबसाइट पर जांचें। तय सरकारी शुल्क से अधिक पैसे न दें।',
    installAppBtn: 'ऐप इंस्टॉल करें',
    installIOSTitle: 'iPhone / iPad पर चैतन्य इंस्टॉल करें',
    installIOSDesc: 'Safari में नीचे Share आइकन दबाएं और "Add to Home Screen" चुनें। चैतन्य ऐप की तरह खुलेगा और ऑफ़लाइन चलेगा।',
    offlineBannerText: 'आप ऑफ़लाइन हैं। सहेजे गए पोर्टल, सूची, प्रश्नोत्तरी और फोटो/PDF टूल अब भी काम कर रहे हैं।',
    footerExtraHelplines: 'DEPwD WhatsApp बॉट: 9646622622  ·  KIRAN मानसिक स्वास्थ्य हेल्पलाइन: 1800-599-0019  ·  रेल मदद: 139  ·  ALIMCO: 1800-180-5129',
    navGuides: 'मार्गदर्शिका',
    navTracker: 'आवेदन ट्रैकर',
    savePortalBtn: 'सहेजें',
    savedPortalBtn: 'सहेजा गया',
    savedFilterBtn: 'सहेजे गए पोर्टल',
    savedEmptyTitle: 'अभी कोई पोर्टल सहेजा नहीं गया है',
    savedEmptyDesc: 'अगली बार तुरंत खोलने के लिए किसी भी पोर्टल कार्ड पर "सहेजें" पर टैप करें।',
    resultsCountLabel: 'पोर्टल दिखाए जा रहे हैं',
    cleanSignatureLabel: 'हस्ताक्षर / अंगूठे का बैकग्राउंड साफ करें (कागज़ सफेद करें)',
    cleanSignatureHint: 'ग्रे या धूंधली फोटो को साफ सफेद बैकग्राउंड और गहरी स्याही में बदल देता है—10–30 KB के लिए उपयोगी।',
    guidesTitle: 'आसान चरण-दर-चरण मार्गदर्शिका',
    guidesDesc: 'पहली बार आवेदन करने वालों, परिवारों और सहायकों के लिए सरल भाषा में निर्देश—सुनने की सुविधा के साथ।',
    guidesTipLabel: 'उपयोगी सुझाव',
    guidesOpenPortalBtn: 'आधिकारिक पोर्टल सूची खोलें',
    trackerTitle: 'मेरा आवेदन ट्रैकर (केवल इस डिवाइस पर सहेजा गया)',
    trackerDesc: 'अपना UDID नंबर, छात्रवृत्ति आईडी, आवेदन तिथि और नोट्स यहां सुरक्षित रखें। कुछ भी ऑनलाइन अपलोड नहीं होता।',
    trackerAddHeading: 'नया आवेदन रिकॉर्ड जोड़ें',
    trackerPortalLabel: 'पोर्टल / योजना',
    trackerAppNoLabel: 'आवेदन / एनरोलमेंट नंबर',
    trackerDateLabel: 'आवेदन की तारीख',
    trackerStatusLabel: 'स्थिति',
    trackerFollowUpLabel: 'अगली जांच की तारीख',
    trackerNotesLabel: 'नोट्स (अस्पताल, कार्यालय, सहायक)',
    trackerSaveBtn: 'रिकॉर्ड सहेजें',
    trackerEmpty: 'अभी कोई आवेदन सहेजा नहीं गया है। संदर्भ संख्या न खोएं, ऊपर पहला रिकॉर्ड जोड़ें।',
    trackerDeleteBtn: 'हटाएं',
    trackerCopyBtn: 'सारांश कॉपी करें',
    trackerStatuses: {
      planned: 'दस्तावेज़ तैयार हो रहे हैं',
      submitted: 'जमा किया गया',
      pending: 'सत्यापन जारी',
      approved: 'स्वीकृत / पूर्ण',
      rejected: 'कार्रवाई आवश्यक',
    },
  },
};

export function getQuizRecommendations(answers: {
  age?: string;
  disability?: string;
  udid?: string;
  need?: string;
  goal?: string;
  state?: string;
}): { portal: PortalItem; reason: LocalizedText }[] {
  const results: { portal: PortalItem; reason: LocalizedText }[] = [];
  const add = (id: string, reason: LocalizedText) => {
    if (results.some((r) => r.portal.id === id)) return;
    const portal = PORTALS.find((p) => p.id === id);
    if (portal) results.push({ portal, reason });
  };

  if (answers.udid === 'no' || answers.udid === 'paper' || answers.udid === 'unsure' || answers.need === 'id') {
    add('udid', {
      en: 'Recommended first step to get or upgrade to the nationwide digital UDID card.',
      mr: 'देशभरात वैध डिजिटल UDID कार्ड मिळवण्यासाठी किंवा अद्ययावत करण्यासाठी पहिली पायरी.',
      hi: 'देशभर में मान्य डिजिटल UDID कार्ड बनवाने या अपडेट करने के लिए पहला कदम।',
    });
  }

  if (answers.disability === 'visual') {
    add('sugamya', {
      en: 'Free audio, Braille, and accessible books for blind and low-vision readers.',
      mr: 'दृष्टीदोष असलेल्या वाचक व विद्यार्थ्यांसाठी मोफत ऑडिओ आणि ब्रेल पुस्तके.',
      hi: 'दृष्टिबाधित पाठकों और छात्रों के लिए निःशुल्क ऑडियो और ब्रेल पुस्तकें।',
    });
  }

  if (answers.disability === 'hearing') {
    add('islrtc', {
      en: 'Free Indian Sign Language video dictionary, textbooks, and deaf education resources.',
      mr: 'मोफत भारतीय सांकेतिक भाषा व्हिडिओ शब्दकोश व बधिर शिक्षण साधने.',
      hi: 'निःशुल्क भारतीय सांकेतिक भाषा वीडियो शब्दकोश और बधिर शिक्षा संसाधन।',
    });
  }

  if (answers.disability === 'intellectual' || answers.disability === 'multiple') {
    add('national-trust', {
      en: 'Niramaya ₹1 lakh health insurance, guardianship, and Gharaunda support for developmental/multiple disabilities.',
      mr: 'निरामया ₹1 लाख आरोग्य विमा, कायदेशीर पालकत्व आणि घरौंदा निवास योजना.',
      hi: 'निरामया ₹1 लाख स्वास्थ्य बीमा, अभिभावकत्व और घरौंदा आवास सहायता।',
    });
    add('niepid', {
      en: 'Toll-free assessment, therapy guidance, and parent training programs.',
      mr: 'टोल-फ्री वैद्यकीय तपासणी, थेरपी मार्गदर्शन आणि पालक प्रशिक्षण.',
      hi: 'टोल-फ्री जांच, थेरेपी मार्गदर्शन और अभिभावक प्रशिक्षण कार्यक्रम।',
    });
  }

  if (answers.need === 'education' || answers.age === 'child') {
    add('nsp', {
      en: 'Covers Pre-Matric, Post-Matric, and Higher Education scholarships for students with disabilities.',
      mr: 'दिव्यांग विद्यार्थ्यांसाठी प्री-मॅट्रिक, पोस्ट-मॅट्रिक व उच्च शिक्षण शिष्यवृत्ती.',
      hi: 'दिव्यांग छात्रों के लिए प्री-मैट्रिक, पोस्ट-मैट्रिक और उच्च शिक्षा छात्रवृत्ति।',
    });
  }

  if (answers.need === 'rehab' || answers.disability === 'locomotor' || answers.age === 'child') {
    add('alimco', {
      en: 'Distribution camps and toll-free help for motorized tricycles, wheelchairs, limbs, and hearing aids.',
      mr: 'मोटराईज्ड ट्रायसिकल, व्हीलचेअर, कृत्रिम अवयव आणि श्रवणयंत्रांसाठी टोल-फ्री मदत व शिबिरे.',
      hi: 'मोटराइज्ड ट्राईसाइकिल, व्हीलचेयर, कृत्रिम अंग और श्रवण यंत्र के लिए टोल-फ्री सहायता।',
    });
    add('depwd', {
      en: 'Provides free aids & appliances under ADIP and lists national disability welfare rights.',
      mr: 'ADIP योजनेअंतर्गत मोफत सहाय्यक साधने आणि राष्ट्रीय हक्कांची माहिती.',
      hi: 'ADIP योजना के तहत निःशुल्क सहायक उपकरण और राष्ट्रीय अधिकारों की जानकारी।',
    });
  }

  if (answers.need === 'rights') {
    add('ccpd', {
      en: 'File official complaints for discrimination, inaccessible places, or denied disability rights.',
      mr: 'भेदभाव, दुर्गम ठिकाणे किंवा हक्क नाकारले गेल्यास अधिकृत तक्रार नोंदवण्याचे पोर्टल.',
      hi: 'भेदभाव, दुर्गम स्थलों या अधिकार न मिलने पर आधिकारिक शिकायत दर्ज करें।',
    });
  }

  if (answers.need === 'financial') {
    add('national-trust', {
      en: 'Includes Niramaya ₹1 lakh health insurance and guardianship support schemes.',
      mr: 'निरामया ₹1 लाख आरोग्य विमा आणि कायदेशीर पालकत्व सहाय्य योजना.',
      hi: 'निरामया ₹1 लाख स्वास्थ्य बीमा और कानूनी अभिभावकत्व सहायता योजनाएं।',
    });
    if (answers.age === 'youth' || answers.age === 'adult') {
      add('nhfdc', {
        en: 'Low-interest loans for small businesses, higher studies, and adapted vehicles.',
        mr: 'लहान व्यवसाय, उच्च शिक्षण आणि अनुकूल वाहनांसाठी कमी व्याजदराचे कर्ज.',
        hi: 'छोटे व्यवसाय, उच्च शिक्षा और अनुकूल वाहनों के लिए कम ब्याज दर ऋण।',
      });
    }
  }

  if (answers.goal === 'jobs') {
    add('pmdaksh', {
      en: 'Free government skill training, digital courses, and job placement assistance.',
      mr: 'मोफत सरकारी कौशल्य प्रशिक्षण, संगणक वर्ग आणि नोकरी सहाय्य.',
      hi: 'निःशुल्क सरकारी कौशल प्रशिक्षण, डिजिटल कोर्स और रोजगार सहायता।',
    });
  } else if (answers.goal === 'business') {
    add('nhfdc', {
      en: 'Concessional low-interest finance for startups, shops, and adapted vehicles.',
      mr: 'व्यवसाय, दुकान आणि अनुकूल वाहनांसाठी सवलतीचे कमी व्याज कर्ज.',
      hi: 'व्यवसाय, दुकान और अनुकूल वाहनों के लिए रियायती कम ब्याज ऋण।',
    });
  } else if (answers.goal === 'travel' || answers.need === 'id') {
    add('railways', {
      en: 'Apply online for the Railway Divyangjan Photo ID for train ticket and escort discounts.',
      mr: 'रेल्वे तिकिटात व सोबतीदारासाठी सवलत मिळवण्याचे अधिकृत फोटो ओळखपत्र.',
      hi: 'ट्रेन टिकट और सहायक रियायत के लिए आधिकारिक रेलवे दिव्यांगजन फोटो आईडी।',
    });
  } else if (answers.goal === 'helpcenter') {
    add('csc-locator', {
      en: 'Find a verified local CSC / Jan Seva Kendra for in-person form filing and printing help.',
      mr: 'फॉर्म भरणे व प्रिंटच्या मदतीसाठी जवळचे अधिकृत CSC / महा ई-सेवा केंद्र शोधा.',
      hi: 'आवेदन भरने और प्रिंट सहायता के लिए नज़दीकी अधिकृत CSC / जन सेवा केंद्र खोजें।',
    });
  }

  if (answers.state && answers.state !== 'OTHER') {
    const statePortals = PORTALS.filter((p) => p.scope === 'state' && p.stateCode === answers.state);
    statePortals.forEach((sp) => {
      add(sp.id, {
        en: `Official ${sp.stateName?.en} state portal for local pensions, certificates, and welfare grants.`,
        mr: `स्थानिक पेन्शन, दाखले आणि अनुदानासाठी ${sp.stateName?.mr} राज्याचे अधिकृत पोर्टल.`,
        hi: `स्थानीय पेंशन, प्रमाणपत्र और अनुदान के लिए ${sp.stateName?.hi} राज्य का आधिकारिक पोर्टल।`,
      });
    });
  }

  if (results.length < 2) {
    add('myscheme', {
      en: 'Search hundreds of central and state welfare schemes tailored to your profile.',
      mr: 'तुमच्या प्रोफाइलनुसार शेकडो केंद्रीय व राज्य योजना एकाच ठिकाणी शोधा.',
      hi: 'अपनी प्रोफ़ाइल के अनुसार सैकड़ों केंद्रीय और राज्य योजनाएं एक जगह खोजें।',
    });
  }

  return results;
}
