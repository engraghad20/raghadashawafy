import { useState } from 'react';
import { ArrowUpRight, Download, Github, Minus, Plus, RotateCcw } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { pick, type Certificate, type Project } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';

export const ProjectDialog = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="detail-dialog">
        {project && <>
          <DialogHeader className="border-b border-border px-6 py-7 text-start md:px-10 md:py-9">
            <p className="eyebrow">{c.overview} · {project.file}</p>
            <DialogTitle className="mt-4 max-w-3xl text-2xl font-semibold leading-[1.3] tracking-[-0.035em] md:text-4xl">{pick(project.title, language)}</DialogTitle>
            <DialogDescription className="sr-only">{pick(project.description, language)}</DialogDescription>
          </DialogHeader>
          <div className="detail-scroll px-6 py-8 md:px-10">
            <div className="project-detail-image"><img src={project.image} alt={`${c.preview}: ${pick(project.title, language)}`} /></div>
            <div className="mt-9 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8"><p className="eyebrow">{c.overview}</p><p className="mt-4 whitespace-pre-wrap text-base leading-8 text-muted-foreground">{pick(project.description, language)}</p></div>
              <div className="lg:col-span-4"><p className="eyebrow">{c.stack}</p><ul className="mt-4 flex flex-wrap gap-2">{project.stack.map((tech) => <li key={tech} className="tech-pill">{tech}</li>)}</ul></div>
            </div>
            <div className="mt-10 border-t border-border pt-7"><p className="eyebrow">{c.links}</p><div className="mt-5 flex flex-wrap gap-3">
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="button-primary"><Github className="h-4 w-4" />{c.viewCode}<ArrowUpRight className="h-3.5 w-3.5" /></a>}
              {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="button-secondary">{c.viewLive}<ArrowUpRight className="h-3.5 w-3.5" /></a>}
            </div></div>
          </div>
        </>}
      </DialogContent>
    </Dialog>
  );
};

export const CertificateDialog = ({ certificate, onClose }: { certificate: Certificate | null; onClose: () => void }) => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  const [zoom, setZoom] = useState(1);
  const changeZoom = (next: number) => setZoom(Math.min(3, Math.max(1, next)));
  return (
    <Dialog open={Boolean(certificate)} onOpenChange={(open) => { if (!open) { setZoom(1); onClose(); } }}>
      <DialogContent className="detail-dialog">
        {certificate && <>
          <DialogHeader className="border-b border-border px-6 py-7 text-start md:px-10">
            <p className="eyebrow">{certificate.issuer} · {certificate.date}</p>
            <DialogTitle className="mt-4 max-w-3xl text-2xl font-semibold leading-[1.35] tracking-[-0.03em] md:text-3xl">{pick(certificate.title, language)}</DialogTitle>
            <DialogDescription className="mt-3 text-sm text-muted-foreground">{c.issuer}: {certificate.issuer} · {c.issued}: {certificate.date}</DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap items-center gap-2 border-b border-border px-6 py-3 md:px-10">
            <button type="button" className="icon-button border-border" onClick={() => changeZoom(zoom - 0.25)} disabled={zoom <= 1} aria-label={c.zoomOut}><Minus className="h-4 w-4" /></button>
            <span className="w-14 text-center font-mono text-xs text-muted-foreground">{Math.round(zoom * 100)}%</span>
            <button type="button" className="icon-button border-border" onClick={() => changeZoom(zoom + 0.25)} disabled={zoom >= 3} aria-label={c.zoomIn}><Plus className="h-4 w-4" /></button>
            <button type="button" className="icon-button border-border" onClick={() => setZoom(1)} aria-label={c.reset}><RotateCcw className="h-4 w-4" /></button>
            <a href={certificate.image} download className="icon-button ms-auto border-border" aria-label={c.downloadImage}><Download className="h-4 w-4" /></a>
          </div>
          <div className="detail-scroll bg-secondary/35 p-5 md:p-8"><img src={certificate.image} alt={pick(certificate.title, language)} style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }} className="mx-auto w-full max-w-3xl transition-transform duration-300" /></div>
        </>}
      </DialogContent>
    </Dialog>
  );
};
