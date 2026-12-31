import { profile } from '@/data/portfolio';

const trigger = async (href: string, name: string) => {
  const response = await fetch(href);
  if (!response.ok) throw new Error('CV download failed');
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
};

/** Preserve the original PDF, including its embedded hyperlinks. */
export const downloadCV = () => trigger(profile.cvPdf, 'Raghad_Mohammed_Alshawafy_CV.pdf');

/** Each image is a full-resolution page, never a compressed multi-page strip. */
export const downloadCVPage = (page: number) => {
  const href = profile.cvImages[page - 1];
  if (!href) return Promise.reject(new Error('Invalid CV page'));
  return trigger(href, `Raghad_Mohammed_Alshawafy_CV_page_${page}.png`);
};
