import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import dataAutomationImg from '@/assets/projects/data-automation-excel.jpeg';
import arabicSignImg from '@/assets/projects/arabic-sign-language.jpeg';
import luxuryFrontendImg from '@/assets/projects/raghad-luxury-frontend.jpeg';
import luxuryFullstackImg from '@/assets/projects/raghad-luxury-fullstack.jpeg';
import studentDataImg from '@/assets/projects/student-data-analysis.jpeg';
import xoGameImg from '@/assets/projects/xo-game.jpeg';
import sirajImg from '@/assets/projects/siraj-app.jpeg';
import salesDashboardImg from '@/assets/projects/sales-dashboard.jpeg';
import raghadVisionAIImg from '@/assets/projects/raghad-vision-ai.jpeg';
import muyassirAIImg from '@/assets/projects/muyassir-ai.png';

const ExpandableDescription = ({ text }: { text: string }) => {
  const [expanded, setExpanded] = useState(false);
  const { isRTL } = useLanguage();
  const isLong = text.length > 120;

  return (
    <div className="mb-4">
      <p className={`text-muted-foreground text-sm ${!expanded && isLong ? 'line-clamp-3' : ''}`}>
        {text}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-accent text-xs font-medium mt-1 hover:underline"
        >
          {expanded ? (isRTL ? 'أقل' : 'Show less') : (isRTL ? 'المزيد' : 'Read more')}
        </button>
      )}
    </div>
  );
};

const Projects = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: isRTL
        ? 'منصة مَيْسّر الذكية | Muyassir AI Enterprise Platform'
        : 'Muyassir AI Enterprise Platform',
      description: isRTL
        ? 'منصة استشارية ذكية تعتمد على نظام وكلاء متعددين (Multi-Agent System) لمساعدة الأفراد على معالجة التعقيدات المالية والإدارية والقانونية. تعمل عبر ثلاث مراحل: وكيل التصنيف (Classifier Agent) لتحليل البيانات واستخراج المتغيرات الحرجة، الوكيل المالي (Financial Engine) لحساب التدفقات النقدية ومؤشرات العجز واقتراح خطط إعادة الهيكلة، والوكيل القانوني (Legal Drafter) لصياغة الخطابات الرسمية بأسلوب نظامي دقيق.'
        : 'An AI-powered advisory platform built on a Multi-Agent System to help individuals resolve financial, administrative, and legal complexities. It runs three sequential agents: a Classifier Agent for data structuring and critical-variable extraction, a Financial Engine for cash-flow analysis, deficit indicators, and restructuring plans, and a Legal Drafter for generating official letters to authorities in a precise, formal tone.',
      image: muyassirAIImg,
      github: 'https://github.com/engraghad20/muyassir-ai.git',
      skills: ['Multi-Agent System', 'AI Agents', 'NLP', 'Financial Analysis'],
    },
    {
      title: isRTL
        ? 'Raghad Vision AI | كشك الوصول الشامل بالذكاء الاصطناعي'
        : 'Raghad Vision AI | Universal Accessibility Kiosk',
      description: isRTL
        ? 'نموذج أولي لكشك وصول شامل مدعوم بالذكاء الاصطناعي يُمكّن مجتمع الصم وضعاف السمع من إنجاز معاملات المستشفيات والبنوك باستقلالية. يوفر ترجمة فورية من إيماءات اليد إلى الصوت بدقة تصل إلى 96%، وتحليلات بصرية ثنائية اللغة من الكلام إلى البطاقات.'
        : 'An AI-powered universal accessibility kiosk prototype designed to empower the Deaf and Hard-of-Hearing community to independently complete hospital and bank transactions. Features real-time hand gesture-to-audio translation (up to 96% confidence) and speech-to-visual bilingual card analytics.',
      image: raghadVisionAIImg,
      github: 'https://github.com/engraghad20/fluent-gesture-ai.git',
      skills: ['Python', 'Computer Vision', 'NLP', 'AI'],
    },
    {
      title: isRTL
        ? 'سِراج | تطبيق تعليمي ذكي للأطفال'
        : 'Siraj | Smart Educational App for Kids',
      description: isRTL
        ? 'منصة تعليمية تفاعلية للأطفال توظّف الذكاء الاصطناعي لتقديم تجربة تعلّم آمنة وممتعة تشمل تعليم القرآن الكريم والسيرة النبوية وألعاب تعليمية تفاعلية مع لوحة متابعة للوالدين. دوري: تطوير نموذج AI لقياس دقة الحفظ وصحة النطق لحظيًا.'
        : 'Interactive educational platform for children using AI for a safe and engaging learning experience including Quran memorization, Prophetic biography, interactive games, and a parent dashboard. My role: developing an AI model for real-time memorization accuracy and pronunciation assessment.',
      image: sirajImg,
      github: '',
      live: 'https://siraj-quran.vercel.app/',
      skills: ['OpenAI Whisper', 'Speech-to-Text', 'Arabic NLP', 'AI Algorithms'],
    },
    {
      title: isRTL
        ? 'لوحة تحليل المبيعات والعملاء التفاعلية'
        : 'Sales & Customer Insights Dashboard',
      description: isRTL
        ? 'لوحة معلومات تفاعلية شاملة لتحليل بيانات المبيعات والعملاء باستخدام Power BI، تشمل تحليل المبيعات حسب القناة ونوع العميل والمنتج والمدينة والشهر، مع مقاييس رضا العملاء وفلاتر ديناميكية متعددة للحصول على رؤى استراتيجية دقيقة.'
        : 'Comprehensive interactive dashboard for analyzing sales and customer data using Power BI, featuring sales analysis by channel, customer type, product, city, and month, with customer satisfaction metrics and dynamic filters for precise strategic insights.',
      image: salesDashboardImg,
      github: 'https://github.com/engraghad20/Sales-Customer-Insights-Dashboard.git',
      skills: ['Power BI', 'Data Visualization', 'Data Analysis', 'Business Intelligence'],
    },
    {
      title: isRTL
        ? 'أتمتة البيانات المتقدمة والتقارير الاستراتيجية'
        : 'Advanced Data Automation & Strategic Reporting',
      description: isRTL
        ? 'لوحة معلومات Excel آلية لتحليل مؤشرات الأداء الرئيسية للمبيعات بالتجزئة في الوقت الفعلي، مما قلل وقت إعداد التقارير بنسبة تزيد عن 90%.'
        : 'Automated Excel dashboard for real-time KPI analysis of retail sales, reducing reporting time by over 90%.',
      image: dataAutomationImg,
      github: 'https://github.com/engraghad20/Advanced-Data-Automation-Strategic-Reporting.git',
      skills: ['Excel Automation', 'KPI Reporting', 'Data Analysis'],
    },
    {
      title: isRTL
        ? 'التعرف على لغة الإشارة العربية بالذكاء الاصطناعي'
        : 'Arabic Sign Language Recognition – AI Project',
      description: isRTL
        ? 'نموذج تعلم آلي باستخدام رؤية الحاسوب للتعرف على حروف لغة الإشارة العربية، لدعم حلول الوصول الشامل.'
        : 'Built a machine learning model using computer vision to recognize Arabic sign language letters, supporting accessibility solutions.',
      image: arabicSignImg,
      github: 'https://github.com/engraghad20/Arabic-Sign-language.git',
      skills: ['Machine Learning', 'Computer Vision', 'Data Preparation', 'Model Evaluation'],
    },
    {
      title: isRTL
        ? 'متجر رغد الفاخر – تطبيق واجهة أمامية'
        : 'Raghad Luxury Store – Front-End Web Application',
      description: isRTL
        ? 'واجهة متجر إلكتروني متجاوبة مع عرض منتجات ديناميكي ووظائف السلة والتسعير الفوري.'
        : 'Developed a responsive e-commerce front-end with dynamic product display, cart functionality, and real-time pricing.',
      image: luxuryFrontendImg,
      github: 'https://github.com/engraghad20/Raghade--Luxury-Store.git',
      skills: ['Front-End Development', 'UI/UX', 'DOM Manipulation'],
    },
    {
      title: isRTL
        ? 'متجر رغد الفاخر – منصة متكاملة'
        : 'Raghad Luxury Store – Full-Stack E-Commerce Platform',
      description: isRTL
        ? 'منصة تجارة إلكترونية متكاملة مع مصادقة آمنة وإدارة منتجات ديناميكية وحفظ البيانات.'
        : 'Developed a full-stack e-commerce platform with secure authentication, dynamic product management, and data persistence.',
      image: luxuryFullstackImg,
      github: 'https://github.com/engraghad20/Raghad-Luxury-Store.git',
      skills: ['Full-Stack Development', 'Authentication', 'Data Management', 'UI/UX'],
    },
    {
      title: isRTL
        ? 'تحليل بيانات الطلاب باستخدام Excel و Power BI'
        : 'Student Data Analysis Using Excel & Power BI',
      description: isRTL
        ? 'تحليل بيانات مشاركة الطلاب وإنشاء لوحات معلومات تفاعلية للمقارنة بين التعليم عبر الإنترنت والتعليم الحضوري.'
        : 'Analyzed student engagement data and built interactive dashboards to compare online and in-person learning experiences.',
      image: studentDataImg,
      github: 'https://github.com/engraghad20/Student-Data-Analysis.git',
      skills: ['Power BI', 'Data Visualization', 'Excel', 'Data Analysis', 'Research & Insights'],
    },
    {
      title: isRTL
        ? 'لعبة XO التفاعلية'
        : 'XO Web Game – Interactive Front-End Project',
      description: isRTL
        ? 'لعبة XO تفاعلية مع تصميم متجاوب ومنطق JavaScript وتفاعلات واجهة المستخدم.'
        : 'Interactive XO game with responsive design, JavaScript logic, and engaging UI interactions.',
      image: xoGameImg,
      github: 'https://github.com/engraghad20/XO-Game-.git',
      skills: ['JavaScript Logic', 'Responsive Design', 'UI Interaction'],
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{t('projects.title')}</h2>
          <p className="section-subtitle mx-auto">{t('projects.subtitle')}</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group glass-card overflow-hidden"
            >
              {/* Image */}
              <a
                href={project.live || project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-video overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy-deep/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-4">
                    <span className="p-3 rounded-full bg-primary-foreground/20 text-primary-foreground">
                      {project.live ? <ExternalLink className="w-5 h-5" /> : <Github className="w-5 h-5" />}
                    </span>
                  </div>
                </div>
              </a>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2">
                  {project.title}
                </h3>
                <ExpandableDescription text={project.description} />

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-full bg-accent/10 text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              {/* Links */}
                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                    >
                      <Github className="w-4 h-4" />
                      {t('projects.viewCode')}
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t('projects.viewLive')}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
