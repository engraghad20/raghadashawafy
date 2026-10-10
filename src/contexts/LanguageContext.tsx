import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.certificates': 'Certificates',
    'nav.contact': 'Contact',
    'nav.downloadCV': 'Download CV',
    
    // Hero
    'hero.greeting': 'Hello, I\'m',
    'hero.name': 'Raghad Mohammed Alshawafy',
    'hero.title': 'AI Engineer | Data Analytics',
    'hero.description': 'Building intelligent and data-driven solutions through AI, analytics, and scalable technologies.',
    'hero.cta': 'View My Work',
    
    // About
    'about.title': 'About Me',
    'about.subtitle': 'Passionate about transforming complex problems into elegant solutions',
    'about.description': 'I build intelligent and data-driven solutions by combining AI engineering with analytical thinking to transform data into meaningful insights and scalable systems.\n\nWith a strong foundation in data analytics and applied AI, I focus on developing efficient workflows, extracting valuable insights, and creating impactful solutions that bridge technology, business needs, and real-world applications.\n\nMy goal is to continuously grow in Artificial Intelligence and Data Analytics while building solutions that create measurable value and meaningful impact.',
    
    // Skills
    'skills.title': 'Skills & Expertise',
    'skills.subtitle': 'Technologies and tools I work with',
    'skills.technical': 'Technical Skills',
    'skills.soft': 'Soft Skills',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'A showcase of my recent work and accomplishments',
    'projects.viewCode': 'View Code',
    'projects.viewLive': 'View Live',
    
    // Certificates
    'certificates.title': 'Certifications',
    'certificates.subtitle': 'Professional certifications and achievements',
    'certificates.empty': 'Certificates will be added soon',
    
    // Contact
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Let\'s work together on your next project',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.locationValue': 'Wadi Al-Dawasir, Saudi Arabia',
    
    // Footer
    'footer.rights': 'All Rights Reserved',
    'footer.madeWith': 'Made with passion',

    // Workspace UI
    'ws.explorer': 'Explorer',
    'ws.pages': 'Pages',
    'ws.search': 'Search',
    'ws.searchPlaceholder': 'Search projects, skills, certificates...',
    'ws.noResults': 'No results found.',
    'ws.commands': 'Commands',
    'ws.openReadme': 'Open README.md',
    'ws.experience': 'Experience',
    'ws.leadership': 'Professional Experience',
    'ws.visitWebsite': 'Visit website',
    'ws.toggleTheme': 'Toggle theme',
    'ws.ecosystem': 'Ecosystem',
    'ws.appliedIn': 'Applied in',
    'ws.issuer': 'Issuer',
    'ws.issued': 'Issued',
    'ws.zoomIn': 'Zoom in',
    'ws.zoomOut': 'Zoom out',
    'ws.reset': 'Reset zoom',
    'ws.download': 'Download',
    'ws.terminalInput': 'Terminal command input',
    'ws.projects': 'Projects',
    'ws.certificates': 'Certificates',
    'ws.skills': 'Skills',
    'ws.contact': 'Contact',
    'ws.featured': 'Featured work',
    'ws.links': 'Links',
    'ws.readAbout': 'Read about me',
    'ws.identity': 'Identity',
    'ws.overview': 'Overview',
    'ws.techStack': 'Tech stack',
    'ws.deployment': 'Links & deployment',
    'ws.gallery': 'Preview',
    'ws.focusAreas': 'Focus areas',

  },

  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'عني',
    'nav.skills': 'المهارات',
    'nav.projects': 'المشاريع',
    'nav.certificates': 'الشهادات',
    'nav.contact': 'تواصل معي',
    'nav.downloadCV': 'تحميل السيرة الذاتية',
    
    // Hero
    'hero.greeting': 'مرحباً، أنا',
    'hero.name': 'رغد محمد الشوافي',
    'hero.title': 'مهندسة ذكاء اصطناعي | تحليل البيانات',
    'hero.description': 'أبني حلولاً ذكية وقائمة على البيانات من خلال الجمع بين هندسة الذكاء الاصطناعي والتفكير التحليلي لتحويل البيانات إلى رؤى قيمة وأنظمة قابلة للتطوير.',
    'hero.cta': 'استعرض أعمالي',
    
    // About
    'about.title': 'نبذة عني',
    'about.subtitle': 'شغوفة بتحويل البيانات إلى قرارات وأنظمة ذكية',
    'about.description': 'أبني حلولاً ذكية وقائمة على البيانات من خلال الجمع بين هندسة الذكاء الاصطناعي والتفكير التحليلي لتحويل البيانات إلى رؤى قيمة وأنظمة قابلة للتطوير.\n\nبفضل أساس قوي في تحليل البيانات والذكاء الاصطناعي التطبيقي، أركز على تطوير سير عمل فعّالة، واستخلاص رؤى قيّمة، وإنشاء حلول مؤثرة تربط بين التقنية ومتطلبات الأعمال والتطبيقات الواقعية.\n\nهدفي هو النمو المستمر في مجال الذكاء الاصطناعي وتحليل البيانات مع بناء حلول تخلق قيمة ملموسة وأثراً هادفاً.',
    
    // Skills
    'skills.title': 'المهارات والخبرات',
    'skills.subtitle': 'التقنيات والأدوات التي أعمل بها',
    'skills.technical': 'المهارات التقنية',
    'skills.soft': 'المهارات الشخصية',
    
    // Projects
    'projects.title': 'المشاريع المميزة',
    'projects.subtitle': 'عرض لأحدث أعمالي وإنجازاتي',
    'projects.viewCode': 'عرض الكود',
    'projects.viewLive': 'عرض المشروع',
    
    // Certificates
    'certificates.title': 'الشهادات',
    'certificates.subtitle': 'الشهادات المهنية والإنجازات',
    'certificates.empty': 'سيتم إضافة الشهادات قريباً',
    
    // Contact
    'contact.title': 'تواصل معي',
    'contact.subtitle': 'لنعمل معاً على مشروعك القادم',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'الهاتف',
    'contact.location': 'الموقع',
    'contact.locationValue': 'وادي الدواسر، المملكة العربية السعودية',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.madeWith': 'صُنع بشغف',

    // Workspace UI
    'ws.explorer': 'المستكشف',
    'ws.pages': 'الصفحات',
    'ws.search': 'بحث',
    'ws.searchPlaceholder': 'ابحث في المشاريع والمهارات والشهادات...',
    'ws.noResults': 'لا توجد نتائج.',
    'ws.commands': 'الأوامر',
    'ws.openReadme': 'فتح README.md',
    'ws.experience': 'الخبرات',
    'ws.leadership': 'الخبرة المهنية',
    'ws.visitWebsite': 'زيارة الموقع',
    'ws.toggleTheme': 'تبديل المظهر',
    'ws.ecosystem': 'المنظومة التقنية',
    'ws.appliedIn': 'مُطبّقة في',
    'ws.issuer': 'الجهة المانحة',
    'ws.issued': 'تاريخ الإصدار',
    'ws.zoomIn': 'تكبير',
    'ws.zoomOut': 'تصغير',
    'ws.reset': 'إعادة الضبط',
    'ws.download': 'تحميل',
    'ws.terminalInput': 'إدخال أمر الطرفية',
    'ws.projects': 'المشاريع',
    'ws.certificates': 'الشهادات',
    'ws.skills': 'المهارات',
    'ws.contact': 'التواصل',
    'ws.featured': 'أعمال مختارة',
    'ws.links': 'روابط',
    'ws.readAbout': 'اقرأ نبذتي',
    'ws.identity': 'الهوية',
    'ws.overview': 'نظرة عامة',
    'ws.techStack': 'التقنيات',
    'ws.deployment': 'الروابط والنشر',
    'ws.gallery': 'معاينة',
    'ws.focusAreas': 'مجالات التركيز',

  },

};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
