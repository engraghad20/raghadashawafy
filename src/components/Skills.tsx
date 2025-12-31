import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const Skills = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const technicalSkills = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Node.js',
    'Express.js', 'PHP', 'REST APIs', 'Postman', 'Git', 'GitHub',
    'VS Code', 'Python', 'SQL', 'Power BI', 'Excel', 'Anaconda',
    'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Cleaning'
  ];

  const softSkills = isRTL
    ? [
        'التفكير التحليلي وحل المشكلات المعقدة',
        'التعلم الذاتي المستمر',
        'التعاون ضمن الفريق',
        'إدارة الوقت',
        'التكيف العالي',
      ]
    : [
        'Analytical Thinking & Complex Problem Solving',
        'Continuous Self-Learning',
        'Team Collaboration',
        'Time Management',
        'High Adaptability',
      ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{t('skills.title')}</h2>
          <p className="section-subtitle mx-auto">{t('skills.subtitle')}</p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              {t('skills.technical')}
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="flex flex-wrap justify-center gap-3"
            >
              {technicalSkills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={itemVariants}
                  className="skill-badge"
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              {t('skills.soft')}
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="flex flex-wrap justify-center gap-3"
            >
              {softSkills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={itemVariants}
                  className="px-5 py-2.5 rounded-full bg-accent/10 text-accent font-medium text-sm border border-accent/20"
                  whileHover={{ scale: 1.05, backgroundColor: 'hsl(var(--accent) / 0.2)' }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
