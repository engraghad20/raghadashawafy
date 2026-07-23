import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useRef, useState } from 'react';
import { Award, X, Download } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import hashPlusFullstack from '@/assets/certificates/hash-plus-fullstack.jpg';
import hashPlusAI from '@/assets/certificates/hash-plus-ai.jpg';
import hashPlusData from '@/assets/certificates/hash-plus-data.jpg';
import oracleAIFoundations from '@/assets/certificates/oracle-ai-foundations.jpg';
import hashPlusAIAgents from '@/assets/certificates/hash-plus-ai-agents.jpg';

const Certificates = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  // Certificates ordered from newest to oldest
  const certificates = [
    {
      id: 'hash-plus-ai-agents',
      title: isRTL
        ? 'شهادة إتمام معسكر هندسة وكلاء الذكاء الاصطناعي'
        : 'AI Agents Engineering Bootcamp Completion Certificate',
      issuer: 'Hash Plus',
      date: '07/2026',
      image: hashPlusAIAgents,
    },
    {
      id: 'oracle-ai-foundations',
      title: isRTL
        ? 'Oracle Cloud Infrastructure 2025 - شهادة معتمد في أساسيات الذكاء الاصطناعي'
        : 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      issuer: 'Oracle University',
      date: '05/2026',
      image: oracleAIFoundations,
    },
    {
      id: 'hash-plus-fullstack',
      title: isRTL
        ? 'شهادة إتمام معسكر تطوير الويب Full-Stack'
        : 'Full-Stack Web Development Bootcamp Certificate',
      issuer: 'Hash Plus',
      date: '10/2025',
      image: hashPlusFullstack,
    },
    {
      id: 'hash-plus-ai',
      title: isRTL
        ? 'شهادة إنجاز مشروع معسكر الذكاء الاصطناعي'
        : 'AI Bootcamp Project Achievement Certificate',
      issuer: 'Hash Plus',
      date: '08/2025',
      image: hashPlusAI,
    },
    {
      id: 'hash-plus-data',
      title: isRTL
        ? 'شهادة إنجاز مشروع معسكر تحليل البيانات'
        : 'Data Analysis Bootcamp Project Achievement Certificate',
      issuer: 'Hash Plus',
      date: '05/2025',
      image: hashPlusData,
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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

  const handleDownload = (imageSrc: string, title: string) => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `${title.replace(/\s+/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="certificates" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{t('certificates.title')}</h2>
          <p className="section-subtitle mx-auto">{t('certificates.subtitle')}</p>
        </motion.div>

        {certificates.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {certificates.map((cert) => (
              <motion.div
                key={cert.id}
                variants={itemVariants}
                className="group glass-card-hover overflow-hidden cursor-pointer"
                onClick={() => setSelectedCert(cert.image)}
              >
                {/* Certificate Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Award className="w-8 h-8 text-blue-glow" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {cert.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            className="text-center py-16"
          >
            <Award className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-muted-foreground">{t('certificates.empty')}</p>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-deep/90 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedCert}
              alt="Certificate"
              className="w-full h-auto rounded-xl shadow-2xl"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => {
                  const cert = certificates.find((c) => c.image === selectedCert);
                  if (cert) handleDownload(cert.image, cert.title);
                }}
                className="p-2 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground transition-colors"
              >
                <Download className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Certificates;
