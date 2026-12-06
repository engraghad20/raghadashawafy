import { ArrowUpRight } from 'lucide-react';
import { certificates, pick, type Certificate } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { Reveal, SectionHeading } from './ui';

const CertificatesSection = ({ onSelect }: { onSelect: (certificate: Certificate) => void }) => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  return (
    <section id="certificates" className="editorial-section">
      <div className="page-shell">
        <SectionHeading index={c.certsIndex} title={c.certsTitle} body={c.certsBody} />
        <div className="certificate-rail mt-16">
          {certificates.map((certificate, i) => (
            <Reveal key={certificate.id} delay={i * 0.06} className="certificate-item">
              <button type="button" onClick={() => onSelect(certificate)} className="group block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <div className="certificate-image-wrap"><img src={certificate.image} alt={pick(certificate.title, language)} loading="lazy" decoding="async" /><span className="certificate-index">0{i + 1}</span><span className="certificate-open"><ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></span></div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">{certificate.issuer} · {certificate.date}</p>
                <h3 className="mt-3 text-lg font-medium leading-relaxed tracking-[-0.015em] text-foreground">{pick(certificate.title, language)}</h3>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
