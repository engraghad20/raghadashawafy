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
    'hero.description': 'I build intelligent and data-driven solutions by combining AI engineering with analytical thinking to transform data into meaningful insights and scalable systems.\n\nWith a strong foundation in data analytics and applied AI, I focus on developing efficient workflows, extracting valuable insights, and creating impactful solutions that bridge technology, business needs, and real-world applications.\n\nMy goal is to continuously grow in Artificial Intelligence and Data Analytics while building solutions that create measurable value and meaningful impact.',
    'hero.cta': 'View My Work',
    
    // About
    'about.title': 'About Me',
    'about.subtitle': 'Passionate about transforming complex problems into elegant solutions',
    'about.description': 'Full-Stack Developer & Data Analyst with a solid foundation in front-end and back-end development, business requirements analysis, and transforming complex problems into practical, scalable technical solutions. I focus on writing clean and organized code, with a deep understanding of system integration, performance optimization, and enhancing user experience. I strive to build a career based on continuous learning and delivering impactful technical and business solutions.',
    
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
    'hero.title': 'مطورة Full-Stack | محللة بيانات | ذكاء اصطناعي',
    'hero.description': 'أعمل على تطوير منصات ويب شاملة، ولوحات معلومات تفاعلية، وحلول قائمة على البيانات، مع اهتمام متقدم بالذكاء الاصطناعي.',
    'hero.cta': 'استعرض أعمالي',
    
    // About
    'about.title': 'نبذة عني',
    'about.subtitle': 'شغوفة بتحويل المشاكل المعقدة إلى حلول أنيقة',
    'about.description': 'مطورة Full-Stack ومحللة بيانات مع أساس قوي في تطوير الواجهات الأمامية والخلفية، وتحليل متطلبات العمل، وتحويل المشكلات المعقدة إلى حلول تقنية عملية وقابلة للتوسع. أركز على كتابة كود نظيف ومنظم، مع فهم عميق لتكامل الأنظمة، وتحسين الأداء، وتحسين تجربة المستخدم. أسعى لبناء مسيرة مهنية قائمة على التعلم المستمر وتقديم حلول تقنية وعملية ذات أثر.',
    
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
