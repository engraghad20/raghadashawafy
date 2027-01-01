// Single source of truth: content copied verbatim from the existing portfolio.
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
import goldenSmileImg from '@/assets/projects/golden-smile-companion.jpeg';
import voiceSecretaryImg from '@/assets/projects/voice-secretary.png';
import bitToBestContentImg from '@/assets/projects/bittobest-content-system.jpeg';
import nutriMindImage from '@/assets/projects/nutrimind.webp.asset.json';
import resumePdf from '@/assets/cv/resume.pdf.asset.json';
import resumePage1 from '@/assets/cv/resume-page-1.png.asset.json';
import resumePage2 from '@/assets/cv/resume-page-2.png.asset.json';
import resumePage3 from '@/assets/cv/resume-page-3.png.asset.json';

import hashPlusFullstack from '@/assets/certificates/hash-plus-fullstack.jpg';
import hashPlusAI from '@/assets/certificates/hash-plus-ai.jpg';
import hashPlusData from '@/assets/certificates/hash-plus-data.jpg';
import oracleAIFoundations from '@/assets/certificates/oracle-ai-foundations.jpg';
import hashPlusAIAgents from '@/assets/certificates/hash-plus-ai-agents.jpg';

export type Lang = 'en' | 'ar';
export type Bi = { en: string; ar: string };

export const pick = (v: Bi, lang: Lang) => v[lang];

export const profile = {
  name: { en: 'Raghad Mohammed Alshawafy', ar: 'رغد محمد الشوافي' } as Bi,
  role: {
    en: 'AI Engineer | Data Analytics',
    ar: 'مهندسة ذكاء اصطناعي | تحليل البيانات',
  } as Bi,
  tagline: {
    en: 'Building intelligent and data-driven solutions through AI, analytics, and scalable technologies.',
    ar: 'أبني حلولاً ذكية وقائمة على البيانات من خلال الجمع بين هندسة الذكاء الاصطناعي والتفكير التحليلي لتحويل البيانات إلى رؤى قيمة وأنظمة قابلة للتطوير.',
  } as Bi,
  location: {
    en: 'Wadi Al-Dawasir, Saudi Arabia',
    ar: 'وادي الدواسر، المملكة العربية السعودية',
  } as Bi,
  email: 'raghad.alshawafy2023@icloud.com',
  phone: '0554068066',
  linkedin: 'https://www.linkedin.com/in/raghad-alshawafy/',
  github: 'https://github.com/engraghad20',
  x: 'https://x.com/engraghad02',
  cvPdf: resumePdf.url,
  cvImage: resumePage1.url,
  cvImages: [resumePage1.url, resumePage2.url, resumePage3.url],
};

export const aboutParagraphs: Bi[] = [
  {
    en: 'I build intelligent and data-driven solutions by combining AI engineering with analytical thinking to transform data into meaningful insights and scalable systems.',
    ar: 'أبني حلولاً ذكية وقائمة على البيانات من خلال الجمع بين هندسة الذكاء الاصطناعي والتفكير التحليلي لتحويل البيانات إلى رؤى قيمة وأنظمة قابلة للتطوير.',
  },
  {
    en: 'With a strong foundation in data analytics and applied AI, I focus on developing efficient workflows, extracting valuable insights, and creating impactful solutions that bridge technology, business needs, and real-world applications.',
    ar: 'بفضل أساس قوي في تحليل البيانات والذكاء الاصطناعي التطبيقي، أركز على تطوير سير عمل فعّالة، واستخلاص رؤى قيّمة، وإنشاء حلول مؤثرة تربط بين التقنية ومتطلبات الأعمال والتطبيقات الواقعية.',
  },
  {
    en: 'My goal is to continuously grow in Artificial Intelligence and Data Analytics while building solutions that create measurable value and meaningful impact.',
    ar: 'هدفي هو النمو المستمر في مجال الذكاء الاصطناعي وتحليل البيانات مع بناء حلول تخلق قيمة ملموسة وأثراً هادفاً.',
  },
];

export const aboutFocus: Bi[] = [
  { en: 'Web Development — React, Node.js, PHP', ar: 'تطوير الويب — React, Node.js, PHP' },
  { en: 'Data Analysis — Power BI, Excel, SQL', ar: 'تحليل البيانات — Power BI, Excel, SQL' },
  { en: 'AI & ML — Python, Computer Vision', ar: 'الذكاء الاصطناعي — Python, Computer Vision' },
  { en: 'Performance — Optimization & Scaling', ar: 'تحسين الأداء — تحسين وتوسيع النظم' },
];

export type Project = {
  id: string;
  file: string;
  title: Bi;
  description: Bi;
  image: string;
  imageFit?: 'contain';
  github?: string;
  live?: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    id: 'nutrimind',
    file: 'nutrimind.ts',
    title: {
      en: 'NutriMind | AI-Powered Smart Nutrition Platform',
      ar: 'NutriMind | منصة تغذية ذكية مدعومة بالذكاء الاصطناعي',
    },
    description: {
      en: 'NutriMind is an AI-powered intelligent nutrition and fitness platform that provides personalized nutrition recommendations, smart meal planning, calorie tracking, and food analysis to help users achieve their health and fitness goals.',
      ar: 'NutriMind منصة ذكية مدعومة بالذكاء الاصطناعي، تقدم تغذية مخصصة، وتخطيطاً ذكياً للوجبات، وحساباً للسعرات، وتحليلاً للأطعمة لمساعدتك على تحقيق أهدافك الصحية والرياضية.',
    },
    image: nutriMindImage.url,
    imageFit: 'contain',
    github: 'https://github.com/engraghad20/NutriMind',
    stack: ['AI Nutrition Technology', 'HealthTech', 'Digital Wellness'],
  },
  {
    id: 'bittobest-content-system',
    file: 'bittobest_content_system.xlsx',
    title: {
      en: 'BitToBest Content Management System | Microsoft Excel',
      ar: 'نظام إدارة محتوى منصة بِت | Microsoft Excel',
    },
    description: {
      en: 'I designed and developed an integrated content management system for the BitToBest social media team using Microsoft Excel, built to organize workflow and connect planning with execution and follow-up. The system covers task and post management — documenting content, distributing responsibilities, and tracking execution status — an interactive dashboard for monitoring completion and team performance, and weekly and monthly reports that measure progress and analyze performance. The result: a unified system that provides clear visibility into the workflow, organizes responsibilities, and reduces reliance on manual follow-up.',
      ar: 'صممت وطوّرت نظامًا متكاملًا لإدارة محتوى فريق السوشيال ميديا في منصة بِت | BitToBest باستخدام Microsoft Excel، بهدف تنظيم سير العمل وربط التخطيط بالتنفيذ والمتابعة. يتضمن النظام إدارة المهام والمنشورات عبر توثيق المحتوى وتوزيع المسؤوليات وتتبع حالة التنفيذ، ولوحة مؤشرات تفاعلية لمتابعة الإنجاز وأداء الفريق، وتقارير تقدم ملخصات أسبوعية وشهرية لقياس التقدم وتحليل الأداء. النتيجة: نظام موحّد يوفر رؤية واضحة لسير العمل، وينظم المسؤوليات، ويقلل الاعتماد على المتابعة اليدوية.',
    },
    image: bitToBestContentImg,
    github: 'https://github.com/engraghad20/-Microsoft-Excel.git',
    stack: ['Microsoft Excel', 'Interactive Dashboard', 'Workflow Automation', 'Data Analysis', 'Reporting'],
  },
  {
    id: 'voice-secretary',
    file: 'voice_secretary.ts',
    title: {
      en: 'AI Voice Secretary | Smart Consultation Booking',
      ar: 'سكرتير شخصي ذكي | حجز الاستشارات صوتيًا',
    },
    description: {
      en: 'An intelligent voice assistant built with ElevenLabs that interacts with users in natural language and works as a personal secretary for receiving consultation requests and organizing bookings in an interactive, seamless way. It understands spoken Arabic, captures the caller’s details and preferred time, confirms the appointment instantly, and keeps the schedule organized — a fully hands-free booking experience available around the clock.',
      ar: 'مساعد صوتي ذكي مبني بتقنية ElevenLabs يتفاعل مع المستخدم باللغة الطبيعية، ويعمل كسكرتير شخصي لاستقبال طلبات الاستشارات وتنظيم الحجوزات بطريقة تفاعلية وسلسة. يفهم العربية المنطوقة، ويلتقط بيانات المتصل والوقت المفضل، ويؤكد الموعد فورًا مع تنظيم الجدول — تجربة حجز صوتية كاملة متاحة على مدار الساعة دون أي تدخل يدوي.',
    },
    image: voiceSecretaryImg,
    github: 'https://github.com/engraghad20/smart-personal-secretary',
    stack: ['ElevenLabs', 'Voice AI', 'Conversational AI', 'NLP', 'Automation'],
  },
  {
    id: 'golden-smile-companion',
    file: 'golden_smile_companion.ts',
    title: {
      en: 'Golden Smile Companion | Virtual Dental Hospital',
      ar: 'Golden Smile Companion | مستشفى أسنان افتراضي',
    },
    description: {
      en: 'A complete virtual dental hospital website integrated with an intelligent chatbot powered by n8n that responds to customers 24/7, while every booking and customer detail is sent directly to Google Sheets. The conversational flow captures patient name, phone number, and preferred appointment time in natural Arabic, confirms the booking instantly, and syncs the record to the clinic operations sheet — no manual data entry required.',
      ar: 'موقع كامل لمستشفى أسنان افتراضي مربوط بشات بوت ذكي عبر n8n يرد على العملاء على مدار الساعة، وأي حجز أو بيانات عميل تُرسل مباشرة إلى Google Sheets. يتعامل الشات بوت مع المحادثة بالعربية الطبيعية فيجمع الاسم ورقم الجوال والوقت المفضل للموعد، ويؤكد الحجز فورًا ويزامن السجل مع جدول عمليات العيادة دون أي إدخال يدوي للبيانات.',
    },
    image: goldenSmileImg,
    github: 'https://github.com/engraghad20/golden-smile-companion.git',
    stack: ['n8n', 'AI Chatbot', 'Automation', 'Google Sheets API', 'React'],
  },
  {
    id: 'muyassir-ai',
    file: 'muyassir_ai.ts',
    title: {
      en: 'Muyassir AI Enterprise Platform',
      ar: 'منصة مَيْسّر الذكية | Muyassir AI Enterprise Platform',
    },
    description: {
      en: 'An AI-powered advisory platform built on a Multi-Agent System to help individuals resolve financial, administrative, and legal complexities. It runs three sequential agents: a Classifier Agent for data structuring and critical-variable extraction, a Financial Engine for cash-flow analysis, deficit indicators, and restructuring plans, and a Legal Drafter for generating official letters to authorities in a precise, formal tone.',
      ar: 'منصة استشارية ذكية تعتمد على نظام وكلاء متعددين (Multi-Agent System) لمساعدة الأفراد على معالجة التعقيدات المالية والإدارية والقانونية. تعمل عبر ثلاث مراحل: وكيل التصنيف (Classifier Agent) لتحليل البيانات واستخراج المتغيرات الحرجة، الوكيل المالي (Financial Engine) لحساب التدفقات النقدية ومؤشرات العجز واقتراح خطط إعادة الهيكلة، والوكيل القانوني (Legal Drafter) لصياغة الخطابات الرسمية بأسلوب نظامي دقيق.',
    },
    image: muyassirAIImg,
    github: 'https://github.com/engraghad20/muyassir-ai.git',
    stack: ['Multi-Agent System', 'AI Agents', 'NLP', 'Financial Analysis'],
  },
  {
    id: 'raghad-vision-ai',
    file: 'raghad_vision_ai.py',
    title: {
      en: 'Raghad Vision AI | Universal Accessibility Kiosk',
      ar: 'Raghad Vision AI | كشك الوصول الشامل بالذكاء الاصطناعي',
    },
    description: {
      en: 'An AI-powered universal accessibility kiosk prototype designed to empower the Deaf and Hard-of-Hearing community to independently complete hospital and bank transactions. Features real-time hand gesture-to-audio translation (up to 96% confidence) and speech-to-visual bilingual card analytics.',
      ar: 'نموذج أولي لكشك وصول شامل مدعوم بالذكاء الاصطناعي يُمكّن مجتمع الصم وضعاف السمع من إنجاز معاملات المستشفيات والبنوك باستقلالية. يوفر ترجمة فورية من إيماءات اليد إلى الصوت بدقة تصل إلى 96%، وتحليلات بصرية ثنائية اللغة من الكلام إلى البطاقات.',
    },
    image: raghadVisionAIImg,
    github: 'https://github.com/engraghad20/fluent-gesture-ai.git',
    stack: ['Python', 'Computer Vision', 'NLP', 'AI'],
  },
  {
    id: 'siraj',
    file: 'siraj_app.ts',
    title: {
      en: 'Siraj | Smart Educational App for Kids',
      ar: 'سِراج | تطبيق تعليمي ذكي للأطفال',
    },
    description: {
      en: 'Interactive educational platform for children using AI for a safe and engaging learning experience including Quran memorization, Prophetic biography, interactive games, and a parent dashboard. My role: developing an AI model for real-time memorization accuracy and pronunciation assessment.',
      ar: 'منصة تعليمية تفاعلية للأطفال توظّف الذكاء الاصطناعي لتقديم تجربة تعلّم آمنة وممتعة تشمل تعليم القرآن الكريم والسيرة النبوية وألعاب تعليمية تفاعلية مع لوحة متابعة للوالدين. دوري: تطوير نموذج AI لقياس دقة الحفظ وصحة النطق لحظيًا.',
    },
    image: sirajImg,
    live: 'https://siraj-quran.vercel.app/',
    stack: ['OpenAI Whisper', 'Speech-to-Text', 'Arabic NLP', 'AI Algorithms'],
  },
  {
    id: 'sales-dashboard',
    file: 'sales_insights.pbix',
    title: {
      en: 'Sales & Customer Insights Dashboard',
      ar: 'لوحة تحليل المبيعات والعملاء التفاعلية',
    },
    description: {
      en: 'Comprehensive interactive dashboard for analyzing sales and customer data using Power BI, featuring sales analysis by channel, customer type, product, city, and month, with customer satisfaction metrics and dynamic filters for precise strategic insights.',
      ar: 'لوحة معلومات تفاعلية شاملة لتحليل بيانات المبيعات والعملاء باستخدام Power BI، تشمل تحليل المبيعات حسب القناة ونوع العميل والمنتج والمدينة والشهر، مع مقاييس رضا العملاء وفلاتر ديناميكية متعددة للحصول على رؤى استراتيجية دقيقة.',
    },
    image: salesDashboardImg,
    github: 'https://github.com/engraghad20/Sales-Customer-Insights-Dashboard.git',
    stack: ['Power BI', 'Data Visualization', 'Data Analysis', 'Business Intelligence'],
  },
  {
    id: 'data-automation',
    file: 'data_automation.xlsx',
    title: {
      en: 'Advanced Data Automation & Strategic Reporting',
      ar: 'أتمتة البيانات المتقدمة والتقارير الاستراتيجية',
    },
    description: {
      en: 'Automated Excel dashboard for real-time KPI analysis of retail sales, reducing reporting time by over 90%.',
      ar: 'لوحة معلومات Excel آلية لتحليل مؤشرات الأداء الرئيسية للمبيعات بالتجزئة في الوقت الفعلي، مما قلل وقت إعداد التقارير بنسبة تزيد عن 90%.',
    },
    image: dataAutomationImg,
    github: 'https://github.com/engraghad20/Advanced-Data-Automation-Strategic-Reporting.git',
    stack: ['Excel Automation', 'KPI Reporting', 'Data Analysis'],
  },
  {
    id: 'arabic-sign-language',
    file: 'arabic_sign_language.py',
    title: {
      en: 'Arabic Sign Language Recognition – AI Project',
      ar: 'التعرف على لغة الإشارة العربية بالذكاء الاصطناعي',
    },
    description: {
      en: 'Built a machine learning model using computer vision to recognize Arabic sign language letters, supporting accessibility solutions.',
      ar: 'نموذج تعلم آلي باستخدام رؤية الحاسوب للتعرف على حروف لغة الإشارة العربية، لدعم حلول الوصول الشامل.',
    },
    image: arabicSignImg,
    github: 'https://github.com/engraghad20/Arabic-Sign-language.git',
    stack: ['Machine Learning', 'Computer Vision', 'Data Preparation', 'Model Evaluation'],
  },
  {
    id: 'luxury-frontend',
    file: 'luxury_store_frontend.tsx',
    title: {
      en: 'Raghad Luxury Store – Front-End Web Application',
      ar: 'متجر رغد الفاخر – تطبيق واجهة أمامية',
    },
    description: {
      en: 'Developed a responsive e-commerce front-end with dynamic product display, cart functionality, and real-time pricing.',
      ar: 'واجهة متجر إلكتروني متجاوبة مع عرض منتجات ديناميكي ووظائف السلة والتسعير الفوري.',
    },
    image: luxuryFrontendImg,
    github: 'https://github.com/engraghad20/Raghade--Luxury-Store.git',
    stack: ['Front-End Development', 'UI/UX', 'DOM Manipulation'],
  },
  {
    id: 'luxury-fullstack',
    file: 'luxury_store_fullstack.ts',
    title: {
      en: 'Raghad Luxury Store – Full-Stack E-Commerce Platform',
      ar: 'متجر رغد الفاخر – منصة متكاملة',
    },
    description: {
      en: 'Developed a full-stack e-commerce platform with secure authentication, dynamic product management, and data persistence.',
      ar: 'منصة تجارة إلكترونية متكاملة مع مصادقة آمنة وإدارة منتجات ديناميكية وحفظ البيانات.',
    },
    image: luxuryFullstackImg,
    github: 'https://github.com/engraghad20/Raghad-Luxury-Store.git',
    stack: ['Full-Stack Development', 'Authentication', 'Data Management', 'UI/UX'],
  },
  {
    id: 'student-data',
    file: 'student_data_analysis.pbix',
    title: {
      en: 'Student Data Analysis Using Excel & Power BI',
      ar: 'تحليل بيانات الطلاب باستخدام Excel و Power BI',
    },
    description: {
      en: 'Analyzed student engagement data and built interactive dashboards to compare online and in-person learning experiences.',
      ar: 'تحليل بيانات مشاركة الطلاب وإنشاء لوحات معلومات تفاعلية للمقارنة بين التعليم عبر الإنترنت والتعليم الحضوري.',
    },
    image: studentDataImg,
    github: 'https://github.com/engraghad20/Student-Data-Analysis.git',
    stack: ['Power BI', 'Data Visualization', 'Excel', 'Data Analysis', 'Research & Insights'],
  },
  {
    id: 'xo-game',
    file: 'xo_game.js',
    title: {
      en: 'XO Web Game – Interactive Front-End Project',
      ar: 'لعبة XO التفاعلية',
    },
    description: {
      en: 'Interactive XO game with responsive design, JavaScript logic, and engaging UI interactions.',
      ar: 'لعبة XO تفاعلية مع تصميم متجاوب ومنطق JavaScript وتفاعلات واجهة المستخدم.',
    },
    image: xoGameImg,
    github: 'https://github.com/engraghad20/XO-Game-.git',
    stack: ['JavaScript Logic', 'Responsive Design', 'UI Interaction'],
  },
];

export type SkillFile = {
  id: string;
  file: string;
  label: string;
  items: string[];
  relatedProjects: string[];
};

export const skillFiles: SkillFile[] = [
  {
    id: 'python',
    file: 'Python.py',
    label: 'Python',
    items: ['Python', 'Anaconda', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Cleaning'],
    relatedProjects: ['raghad-vision-ai', 'arabic-sign-language', 'muyassir-ai'],
  },
  {
    id: 'ai',
    file: 'AI.py',
    label: 'AI & Machine Learning',
    items: ['Machine Learning', 'Computer Vision', 'NLP', 'AI Agents', 'Multi-Agent System', 'OpenAI Whisper', 'Speech-to-Text', 'Model Evaluation'],
    relatedProjects: ['muyassir-ai', 'raghad-vision-ai', 'siraj', 'arabic-sign-language'],
  },
  {
    id: 'react',
    file: 'React.tsx',
    label: 'React & Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'UI/UX', 'Responsive Design', 'DOM Manipulation'],
    relatedProjects: ['luxury-frontend', 'xo-game', 'luxury-fullstack'],
  },
  {
    id: 'backend',
    file: 'Backend.ts',
    label: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'PHP', 'REST APIs', 'Postman', 'Authentication', 'Data Management'],
    relatedProjects: ['luxury-fullstack'],
  },
  {
    id: 'sql',
    file: 'SQL.sql',
    label: 'SQL & Data',
    items: ['SQL', 'Data Analysis', 'Data Preparation', 'Business Intelligence'],
    relatedProjects: ['sales-dashboard', 'student-data'],
  },
  {
    id: 'powerbi',
    file: 'PowerBI.pbix',
    label: 'Power BI & Excel',
    items: ['Power BI', 'Excel', 'Excel Automation', 'Data Visualization', 'KPI Reporting', 'Research & Insights'],
    relatedProjects: ['sales-dashboard', 'data-automation', 'student-data'],
  },
  {
    id: 'git',
    file: 'Git.md',
    label: 'Tooling',
    items: ['Git', 'GitHub', 'VS Code'],
    relatedProjects: [],
  },
];

export const softSkills: Bi[] = [
  { en: 'Analytical Thinking & Complex Problem Solving', ar: 'التفكير التحليلي وحل المشكلات المعقدة' },
  { en: 'Continuous Self-Learning', ar: 'التعلم الذاتي المستمر' },
  { en: 'Team Collaboration', ar: 'التعاون ضمن الفريق' },
  { en: 'Time Management', ar: 'إدارة الوقت' },
  { en: 'High Adaptability', ar: 'التكيف العالي' },
];

export type Certificate = {
  id: string;
  file: string;
  title: Bi;
  issuer: string;
  date: string;
  image: string;
};

// Ordered newest to oldest.
export const certificates: Certificate[] = [
  {
    id: 'hash-plus-ai-agents',
    file: 'ai_agents_bootcamp.pdf',
    title: {
      en: 'AI Agents Engineering Bootcamp Completion Certificate',
      ar: 'شهادة إتمام معسكر هندسة وكلاء الذكاء الاصطناعي',
    },
    issuer: 'Hash Plus',
    date: '07/2026',
    image: hashPlusAIAgents,
  },
  {
    id: 'oracle-ai-foundations',
    file: 'oracle_ai_foundations.pdf',
    title: {
      en: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      ar: 'Oracle Cloud Infrastructure 2025 - شهادة معتمد في أساسيات الذكاء الاصطناعي',
    },
    issuer: 'Oracle University',
    date: '05/2026',
    image: oracleAIFoundations,
  },
  {
    id: 'hash-plus-fullstack',
    file: 'fullstack_bootcamp.pdf',
    title: {
      en: 'Full-Stack Web Development Bootcamp Certificate',
      ar: 'شهادة إتمام معسكر تطوير الويب Full-Stack',
    },
    issuer: 'Hash Plus',
    date: '10/2025',
    image: hashPlusFullstack,
  },
  {
    id: 'hash-plus-ai',
    file: 'ai_bootcamp_project.pdf',
    title: {
      en: 'AI Bootcamp Project Achievement Certificate',
      ar: 'شهادة إنجاز مشروع معسكر الذكاء الاصطناعي',
    },
    issuer: 'Hash Plus',
    date: '08/2025',
    image: hashPlusAI,
  },
  {
    id: 'hash-plus-data',
    file: 'data_bootcamp_project.pdf',
    title: {
      en: 'Data Analysis Bootcamp Project Achievement Certificate',
      ar: 'شهادة إنجاز مشروع معسكر تحليل البيانات',
    },
    issuer: 'Hash Plus',
    date: '05/2025',
    image: hashPlusData,
  },
];

// Git-style timeline derived from the dated milestones already in the portfolio.
export type TimelineEntry = {
  hash: string;
  date: string;
  title: Bi;
  meta: Bi;
  refs?: string[];
};

export const timeline: TimelineEntry[] = certificates.map((c, i) => ({
  hash: c.id.replace(/[^a-f0-9]/g, '').padEnd(7, '0').slice(0, 7),
  date: c.date,
  title: c.title,
  meta: { en: c.issuer, ar: c.issuer },
  refs: i === 0 ? ['HEAD', 'main'] : undefined,
}));

// ─── Leadership / venture experience ───────────────────────────────────────
export const leadership = {
  file: 'Leadership.md',
  role: { en: 'Co-Founder & AI Engineer', ar: 'شريكة مؤسسة ومهندسة ذكاء اصطناعي' },
  org: 'BitToBest',
  tagline: { en: 'From Bit to Mastery', ar: 'من البِت إلى الإتقان' },
  period: { en: '2026 — Present', ar: '2026 — حتى الآن' },
  website: 'https://www.bittobest.com/',
  description: {
    en: 'An Arabic-first educational technology platform designed to help learners progress from beginner to professional through structured technology roadmaps, hands-on projects, and accessible learning experiences — free of charge.',
    ar: 'منصة تعليمية تقنية باللغة العربية تهدف إلى تمكين المتعلمين من الانتقال من مستوى المبتدئ إلى الاحتراف، عبر مسارات تقنية منظمة، ومشاريع تطبيقية، وتجربة تعلم متاحة للجميع مجانًا.',
  },
  sections: [
    {
      index: '01',
      label: { en: 'Founding & Product Development', ar: 'التأسيس وتطوير المنتج' },
      items: {
        en: [
          'Co-founded BitToBest and contributed to defining its vision, product direction, and long-term development strategy.',
          "Contribute to shaping the platform's learning experience, product structure, and core educational features.",
          'Translate educational needs and product ideas into actionable development plans, aligning user needs with technical feasibility and startup priorities.',
          'Collaborate with a cross-functional team to coordinate development activities, establish priorities, and move product initiatives from concept toward implementation.',
          "Contribute to the platform's continuous improvement, with a focus on usability, accessibility, and scalable growth.",
        ],
        ar: [
          'المشاركة في تأسيس BitToBest والمساهمة في صياغة رؤيتها وتوجهها العام واستراتيجيتها التطويرية.',
          'المساهمة في تشكيل تجربة التعلم وهيكل المنصة وتحديد خصائصها التعليمية الأساسية.',
          'تحويل احتياجات المتعلمين والأفكار التطويرية إلى خطط عمل واضحة، مع مراعاة الجدوى التقنية وأولويات المنتج.',
          'التنسيق مع الفريق لتحديد الأولويات وتنظيم جهود التطوير وتحويل الأفكار إلى حلول قابلة للتنفيذ.',
          'المساهمة في تطوير المنصة وتحسين تجربتها بما يدعم سهولة الاستخدام وإمكانية التوسع مستقبلًا.',
        ],
      },
    },
    {
      index: '02',
      label: { en: 'AI Engineering & Integration', ar: 'هندسة الذكاء الاصطناعي وتكامله' },
      items: {
        en: [
          "Lead the platform's AI direction, identifying opportunities to integrate intelligent capabilities into the learning experience.",
          'Research and evaluate AI models, tools, and frameworks to identify practical solutions aligned with the platform’s needs.',
          'Translate learning challenges and product requirements into AI solution concepts, prototypes, and implementation plans.',
          'Explore AI-powered educational experiences, including personalized explanations, coding assistance, and interactive learning support.',
          "Contribute to the technical planning and continuous evolution of BitToBest's AI capabilities.",
        ],
        ar: [
          'قيادة التوجه الخاص بالذكاء الاصطناعي في المنصة، وتحديد فرص توظيفه لتحسين تجربة التعلم.',
          'البحث في نماذج الذكاء الاصطناعي والأدوات والأطر التقنية وتقييم مدى ملاءمتها لاحتياجات المنتج.',
          'تحويل التحديات التعليمية ومتطلبات المنصة إلى تصورات وحلول للذكاء الاصطناعي، بدءًا من دراسة الفكرة والنماذج الأولية وصولًا إلى التخطيط للتنفيذ.',
          'استكشاف تجارب تعليمية مدعومة بالذكاء الاصطناعي، تشمل الشرح المتكيف مع مستوى المتعلم، والمساعدة في البرمجة، والدعم التعليمي التفاعلي.',
          'المساهمة في التخطيط التقني والتطوير المستمر لقدرات الذكاء الاصطناعي في المنصة.',
        ],
      },
    },
    {
      index: '03',
      label: { en: 'Technical Leadership & Team Coordination', ar: 'القيادة التقنية وتنسيق الفريق' },
      items: {
        en: [
          'Coordinate team workflows, align responsibilities, and support progress toward shared product milestones.',
          'Structure technical learning roadmaps and educational guides across technology specializations.',
          'Organize educational content and learning pathways into structured, actionable journeys for learners.',
          'Collaborate across technical and educational functions to maintain consistency between the platform’s vision, learning content, and product development.',
        ],
        ar: [
          'تنظيم سير العمل بين أعضاء الفريق، وتنسيق المسؤوليات، ومتابعة التقدم نحو الأهداف المشتركة.',
          'إعداد وتنظيم الأدلة التعليمية والمسارات التقنية لمجموعة من التخصصات.',
          'تصميم هيكلة تعليمية تحول المحتوى التقني إلى مسارات واضحة ومتدرجة وقابلة للتطبيق.',
          'التنسيق بين الجوانب التقنية والتعليمية لضمان اتساق تطوير المنتج مع رؤية المنصة واحتياجات المتعلمين.',
        ],
      },
    },
  ],
};


