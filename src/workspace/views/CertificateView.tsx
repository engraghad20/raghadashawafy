import { useState } from 'react';
import { Download, Minus, Plus, RotateCcw } from 'lucide-react';
import { certificates, pick, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Surface } from './primitives';

const CertificateView = ({ id }: { id: string }) => {
  const { t, language } = useLanguage();
  const lang = language as Lang;
  const cert = certificates.find((c) => c.id === id);
  const [zoom, setZoom] = useState(1);
  if (!cert) return null;

  const control =
    'rounded-md border border-border/70 p-1.5 text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <Surface>
      <p className="mb-3 font-mono text-xs text-muted-foreground">Certificates/{cert.file}</p>
      <h1 className="text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
        {pick(cert.title, lang)}
      </h1>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {t('ws.issuer')}
          </dt>
          <dd className="mt-1 text-sm text-foreground">{cert.issuer}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {t('ws.issued')}
          </dt>
          <dd className="mt-1 font-mono text-sm tabular-nums text-foreground">{cert.date}</dd>
        </div>
      </dl>

      <div className="mt-8 overflow-hidden rounded-xl border border-border/70 bg-card/40">
        <div className="flex items-center gap-2 border-b border-border/70 px-3 py-2">
          <span className="font-mono text-[11px] text-muted-foreground">{cert.file}</span>
          <div className="ms-auto flex items-center gap-1.5">
            <button
              type="button"
              className={control}
              aria-label={t('ws.zoomOut')}
              onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
            >
              <Minus className="h-3.5 w-3.5" aria-hidden />
            </button>
            <span className="w-10 text-center font-mono text-[11px] tabular-nums text-muted-foreground">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              className={control}
              aria-label={t('ws.zoomIn')}
              onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button type="button" className={control} aria-label={t('ws.reset')} onClick={() => setZoom(1)}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            </button>
            <a href={cert.image} download className={control} aria-label={t('ws.download')}>
              <Download className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
        <div className="max-h-[70vh] overflow-auto bg-background/60 p-4">
          <img
            src={cert.image}
            alt={pick(cert.title, lang)}
            loading="lazy"
            decoding="async"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
            className="mx-auto w-full max-w-2xl rounded-lg transition-transform duration-300 will-change-transform"
          />
        </div>
      </div>
    </Surface>
  );
};

export default CertificateView;
