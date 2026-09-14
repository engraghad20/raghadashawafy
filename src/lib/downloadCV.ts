import { profile } from '@/data/portfolio';

const trigger = (href: string, name: string) => {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
};

/** Downloads the CV as both PDF (links clickable) and image. */
export const downloadCV = () => {
  trigger(profile.cvPdf, 'Raghad_Mohammed_Alshawafy_CV.pdf');
  window.setTimeout(() => trigger(profile.cvImage, 'Raghad_Mohammed_Alshawafy_CV.jpg'), 500);
};
