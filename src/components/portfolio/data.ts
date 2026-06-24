export type Lang = "en" | "ar";

export interface Bilingual {
  en: string;
  ar: string;
}

export const portfolio = {
  name: "Arwa Adel Mohammed",
  nameAr: "أروى عادل محمد",
  title: {
    en: "Bachelor of Pharmacy — PharmD",
    ar: "بكالوريوس الصيدلة — PharmD",
  },
  tagline: {
    en: "Aspiring Medical Representative",
    ar: "ممثلة طبية طموحة",
  },
  location: {
    en: "Al Sahah St, Al Hussaynia City, Sharqia Governorate, Egypt",
    ar: "شارع الصحة، مدينة الحسينية، محافظة الشرقية، مصر",
  },
  phone: "01271197720",
  email: "a.mohammed2312@su.edu.eg",
  graduationYear: "2025",

  nav: {
    about: { en: "About", ar: "نبذة" },
    education: { en: "Education", ar: "التعليم" },
    experience: { en: "Experience", ar: "الخبرات" },
    skills: { en: "Skills", ar: "المهارات" },
    languages: { en: "Languages", ar: "اللغات" },
    activities: { en: "Activities", ar: "الأنشطة" },
    certifications: { en: "Certifications", ar: "الشهادات" },
    contact: { en: "Contact", ar: "تواصل" },
  },

  hero: {
    greeting: {
      en: "Hello, I'm",
      ar: "مرحباً، أنا",
    },
    role: {
      en: "Pharmacy Graduate & Future Medical Representative",
      ar: "خريجة صيدلة وممثلة طبية المستقبل",
    },
    cta: {
      primary: { en: "View Profile", ar: "عرض الملف" },
      secondary: { en: "Get in Touch", ar: "تواصل معي" },
    },
    stats: [
      { value: "2025", label: { en: "Graduation Year", ar: "سنة التخرج" } },
      { value: "4+", label: { en: "Years as Class Rep", ar: "سنوات كممثلة صف" } },
      { value: "3", label: { en: "Internships", ar: "تدريب عملي" } },
      { value: "8+", label: { en: "Certifications", ar: "شهادات" } },
    ],
  },

  about: {
    title: { en: "About Me", ar: "نبذة عني" },
    subtitle: {
      en: "A snapshot of who I am and what I bring to the table",
      ar: "لمحة عن شخصيتي وما أقدمه",
    },
    body: {
      en: "Detail-oriented pharmacy graduate with a passion for product promotion, client engagement, and healthcare communication. I am seeking a medical representative position where I can contribute to a company's growth by combining scientific knowledge with strong interpersonal skills. Throughout my academic journey I have built a track record of leadership — representing my class for four consecutive years, leading the quality committee at my faculty, and serving as president of the student union of Kantara Branch. I am eager to translate this energy into measurable sales impact for a forward-looking pharmaceutical company.",
      ar: "خريجة صيدلة دقيقة الانتباه، شغوفة بترقية المنتجات وبناء علاقات قوية مع العملاء والتواصل في القطاع الصحي. أبحث عن وظيفة ممثلة طبية حيث أستطيع المساهمة في نمو الشركة من خلال دمج المعرفة العلمية مع المهارات الشخصية القوية. على مدار رحلتي الأكاديمية بنيت سجلاً حافلاً في القيادة — تمثيل صفّي لأربع سنوات متتالية، رئاسة لجنة الجودة بالكلية، ورئاسة اتحاد طلاب فرع قنطرة. وأتطلع لتحويل هذه الطاقة إلى نتائج مبيعات ملموسة في شركة أدوية طموحة.",
    },
    highlights: [
      {
        icon: "Target",
        title: { en: "Goal-Oriented", ar: "مهتمة بالأهداف" },
        desc: {
          en: "Focused on measurable contribution to company growth through effective product promotion.",
          ar: "أركز على المساهمة الملموسة في نمو الشركة عبر الترويج الفعّال للمنتجات.",
        },
      },
      {
        icon: "Users",
        title: { en: "People-Centric", ar: "محبة للناس" },
        desc: {
          en: "Built years of leadership experience representing students and leading committees.",
          ar: "خبرة سنوات في القيادة بتمثيل الطلاب ورئاسة اللجان.",
        },
      },
      {
        icon: "Sparkles",
        title: { en: "Always Learning", ar: "دائمة التعلم" },
        desc: {
          en: "Continuously expanding skills through workshops, certifications and field exposure.",
          ar: "أوسّع مهاراتي باستمرار عبر ورش العمل والشهادات والتدريب الميداني.",
        },
      },
      {
        icon: "HeartPulse",
        title: { en: "Healthcare Passion", ar: "شغف بالرعاية الصحية" },
        desc: {
          en: "Deep commitment to bridging science and patients through clear, trustworthy communication.",
          ar: "التزام عميق بربط العلم بالمرضى عبر تواصل واضح وموثوق.",
        },
      },
    ],
  },

  education: {
    title: { en: "Education", ar: "التعليم" },
    subtitle: {
      en: "My academic foundation in pharmacy",
      ar: "أساتي الأكاديمي في الصيدلة",
    },
    items: [
      {
        degree: {
          en: "Bachelor of Pharmacy (Pharma-D)",
          ar: "بكالوريوس الصيدلة (Pharma-D)",
        },
        institution: {
          en: "Sinai University — Kantara Branch",
          ar: "جامعة سيناء — فرع قنطرة",
        },
        period: { en: "Graduation Year: 2025", ar: "سنة التخرج: 2025" },
        note: {
          en: "Comprehensive pharmacy curriculum covering pharmacology, pharmaceutics, clinical pharmacy, and patient counseling.",
          ar: "منهج صيدلة شامل يغطي علم الأدوية، الصيدلانيات، الصيدلة السريرية، وإرشاد المرضى.",
        },
      },
    ],
  },

  experience: {
    title: { en: "Training & Internships", ar: "التدريب والخبرات" },
    subtitle: {
      en: "Hands-on exposure across pharmacy, hospital and industry",
      ar: "خبرات عملية في الصيدلية والمستشفى والشركات",
    },
    items: [
      {
        role: { en: "Community Pharmacy Intern", ar: "تدريب في صيدلية مجتمعية" },
        org: { en: "Amir Pharmacy", ar: "صيدلية أمير" },
        type: { en: "Pharmacy", ar: "صيدلية" },
        icon: "Pill",
        desc: {
          en: "Dispensed medications, counseled patients on proper use of prescription and OTC products, and managed inventory under the supervision of licensed pharmacists.",
          ar: "صرف الأدوية، إرشاد المرضى حول الاستخدام السليم للأدوية الموصوفة والمنتجات بدون وصفة، وإدارة المخزون تحت إشراف صيادلة مرخصين.",
        },
      },
      {
        role: { en: "Hospital Pharmacy Intern", ar: "تدريب في صيدلية مستشفى" },
        org: { en: "Baheya Hospital", ar: "مستشفى بحيرة" },
        type: { en: "Hospital", ar: "مستشفى" },
        icon: "Building2",
        desc: {
          en: "Rotated through hospital pharmacy operations supporting breast cancer patient care, observed clinical pharmacy rounds, and learned sterile preparation workflows.",
          ar: "التدوير في عمليات صيدلية المستشفى لدعم رعاية مرضى سرطان الثدي، مراقبة جولات الصيدلة السريرية، والتعرّف على تحضير المستحضرات المعقمة.",
        },
      },
      {
        role: { en: "Industry Intern", ar: "تدريب في شركة أدوية" },
        org: { en: "Pentapharma", ar: "بنتافارما" },
        type: { en: "Company", ar: "شركة" },
        icon: "FlaskConical",
        desc: {
          en: "Gained exposure to pharmaceutical industry operations, product portfolios, and the workflow that connects manufacturing to medical representatives in the field.",
          ar: "اكتساب خبرة بعمليات صناعة الأدوية، محافظ المنتجات، وسير العمل الذي يربط التصنيع بالممثلين الطبيين في الميدان.",
        },
      },
    ],
  },

  skills: {
    title: { en: "Core Skills", ar: "المهارات الأساسية" },
    subtitle: {
      en: "Strengths I bring to a medical representative role",
      ar: "نقاط القوة التي أقدمها في دور الممثلة الطبية",
    },
    items: [
      {
        name: { en: "Communication Skills", ar: "مهارات التواصل" },
        icon: "MessageCircle",
        level: 95,
      },
      {
        name: { en: "Leadership", ar: "القيادة" },
        icon: "Crown",
        level: 90,
      },
      {
        name: { en: "Presentation Skills", ar: "مهارات العرض" },
        icon: "Presentation",
        level: 88,
      },
      {
        name: { en: "Negotiation Skills", ar: "مهارات التفاوض" },
        icon: "Handshake",
        level: 85,
      },
      {
        name: { en: "Product Knowledge", ar: "معرفة المنتجات" },
        icon: "BookOpen",
        level: 92,
      },
      {
        name: { en: "Time Management", ar: "إدارة الوقت" },
        icon: "Clock",
        level: 90,
      },
    ],
  },

  languages: {
    title: { en: "Languages", ar: "اللغات" },
    subtitle: {
      en: "How I communicate with clients and colleagues",
      ar: "كيف أتواصل مع العملاء والزملاء",
    },
    items: [
      {
        name: { en: "Arabic", ar: "العربية" },
        level: { en: "Native", ar: "اللغة الأم" },
        proficiency: 100,
        flag: "EG",
      },
      {
        name: { en: "English", ar: "الإنجليزية" },
        level: { en: "Professional Working Proficiency", ar: "إجادة عملية احترافية" },
        proficiency: 80,
        flag: "EN",
      },
    ],
  },

  activities: {
    title: { en: "Activities & Societies", ar: "الأنشطة والجمعيات" },
    subtitle: {
      en: "Leadership roles that shaped my professional character",
      ar: "أدوار قيادية شكّلت شخصيتي المهنية",
    },
    items: [
      {
        role: {
          en: "President of the Student Union",
          ar: "رئيسة اتحاد الطلاب",
        },
        org: {
          en: "Kantara Branch",
          ar: "فرع قنطرة",
        },
        period: { en: "2024 — 2025", ar: "٢٠٢٤ — ٢٠٢٥" },
        icon: "Trophy",
        desc: {
          en: "Led the student union agenda, coordinated with faculty administration, and represented student interests at official events.",
          ar: "قيادة أجندة اتحاد الطلاب، التنسيق مع إدارة الكلية، وتمثيل مصالح الطلاب في الفعاليات الرسمية.",
        },
      },
      {
        role: {
          en: "Head of Quality Committee",
          ar: "رئيسة لجنة الجودة",
        },
        org: {
          en: "Faculty of Pharmacy",
          ar: "كلية الصيدلة",
        },
        period: { en: "2024 — 2025", ar: "٢٠٢٤ — ٢٠٢٥" },
        icon: "BadgeCheck",
        desc: {
          en: "Oversaw quality initiatives at the faculty level, ensuring compliance with academic standards and continuous improvement.",
          ar: "الإشراف على مبادرات الجودة على مستوى الكلية، وضمان الالتزام بالمعايير الأكاديمية والتحسين المستمر.",
        },
      },
      {
        role: {
          en: "Class Representative",
          ar: "ممثلة الصف",
        },
        org: {
          en: "Faculty of Pharmacy",
          ar: "كلية الصيدلة",
        },
        period: { en: "2020 — 2024 (4 Years)", ar: "٢٠٢٠ — ٢٠٢٤ (٤ سنوات)" },
        icon: "Users",
        desc: {
          en: "Acted as the official liaison between students and faculty for four consecutive years, building trust on both sides.",
          ar: "العمل كحلقة وصل رسمية بين الطلاب والكلية لأربع سنوات متتالية، بناءً على الثقة المتبادلة.",
        },
      },
      {
        role: {
          en: "EPSF Member",
          ar: "عضوة بالاتحاد المصري لطلاب الصيدلة",
        },
        org: {
          en: "Egyptian Pharmaceutical Students' Federation",
          ar: "الاتحاد المصري لطلاب الصيدلة",
        },
        period: { en: "2023 — 2024", ar: "٢٠٢٣ — ٢٠٢٤" },
        icon: "Globe",
        desc: {
          en: "Active member engaging in national-level events, public health campaigns and peer-led workshops.",
          ar: "عضوة فعّالة مشاركة في فعاليات على المستوى الوطني، حملات الصحة العامة، وورش يقودها الزملاء.",
        },
      },
    ],
  },

  certifications: {
    title: { en: "Certifications", ar: "الشهادات" },
    subtitle: {
      en: "Continuous learning beyond the classroom",
      ar: "تعلّم مستمر خارج قاعة الدرس",
    },
    items: [
      {
        title: { en: "ICDL Certificate", ar: "شهادة ICDL" },
        issuer: { en: "International Computer Driving Licence", ar: "رخصة قيادة الحاسوب الدولية" },
        icon: "MonitorSmartphone",
      },
      {
        title: { en: "STAD Event 2024", ar: "فعالية STAD 2024" },
        issuer: { en: "PharmaSchemes", ar: "فارما سكيمز" },
        icon: "Award",
        note: {
          en: "Attended 8 specialized sessions",
          ar: "حضور ٨ جلسات متخصصة",
        },
      },
    ],
    stadSessions: [
      { en: "Negotiation Skills", ar: "مهارات التفاوض" },
      { en: "Put First Things First", ar: "ابدأ بالأهم" },
      { en: "Strategic Personal Branding", ar: "البناء الاستراتيجي للعلامة الشخصية" },
      { en: "Sales Career in Pharma", ar: "مهنة المبيعات في الصيدلة" },
      { en: "Learn How to Learn", ar: "تعلّم كيف تتعلّم" },
      { en: "Enteral & Parenteral Nutrition", ar: "التغذية المعوية والوريدية" },
      { en: "OTC Medications", ar: "أدوية بدون وصفة طبية" },
    ],
  },

  contact: {
    title: { en: "Get in Touch", ar: "تواصل معي" },
    subtitle: {
      en: "I'm just one message away — let's talk opportunities",
      ar: "على بُعد رسالة واحدة — لنتحدّث عن الفرص",
    },
    cta: {
      en: "Ready to bring my energy to your team",
      ar: "مستعدة لوضع طاقتي في فريقكم",
    },
  },

  footer: {
    rights: {
      en: "All rights reserved.",
      ar: "جميع الحقوق محفوظة.",
    },
    builtWith: {
      en: "Designed with passion for pharmacy",
      ar: "صُمّم بشغف للصيدلة",
    },
  },
};

export type Portfolio = typeof portfolio;
