import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Database, Brain, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: Code2,
      title: isRTL ? 'تطوير الويب' : 'Web Development',
      description: isRTL ? 'React, Node.js, PHP' : 'React, Node.js, PHP',
    },
    {
      icon: Database,
      title: isRTL ? 'تحليل البيانات' : 'Data Analysis',
      description: isRTL ? 'Power BI, Excel, SQL' : 'Power BI, Excel, SQL',
    },
    {
      icon: Brain,
      title: isRTL ? 'الذكاء الاصطناعي' : 'AI & ML',
      description: isRTL ? 'Python, Computer Vision' : 'Python, Computer Vision',
    },
    {
      icon: TrendingUp,
      title: isRTL ? 'تحسين الأداء' : 'Performance',
      description: isRTL ? 'تحسين وتوسيع النظم' : 'Optimization & Scaling',
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-title">{t('about.title')}</h2>
            <p className="section-subtitle mx-auto">{t('about.subtitle')}</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Description */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                {t('about.description')}
              </p>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-card-hover p-6"
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
