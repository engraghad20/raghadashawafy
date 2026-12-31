import { profile } from '@/data/portfolio';

const load = async (href: string) => {
  const response = await fetch(href);
  if (!response.ok) throw new Error('CV download failed');
  return response.blob();
};

const save = (blob: Blob, name: string) => {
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

/** One action downloads the unchanged PDF and each full-resolution PNG page. */
export const downloadCV = async () => {
  const files = [
    { href: profile.cvPdf, name: 'Raghad_Mohammed_Alshawafy_CV.pdf' },
    ...profile.cvImages.map((href, i) => ({ href, name: `Raghad_Mohammed_Alshawafy_CV_page_${i + 1}.png` })),
  ];
  // Prepare all files first: a failed request must not leave a partial download.
  const blobs = await Promise.all(files.map((file) => load(file.href)));
  files.forEach((file, i) => save(blobs[i], file.name));
};

/** Each image is a full-resolution page, never a compressed multi-page strip. */
export const downloadCVPage = (page: number) => {
  const href = profile.cvImages[page - 1];
  if (!href) return Promise.reject(new Error('Invalid CV page'));
  return load(href).then((blob) => save(blob, `Raghad_Mohammed_Alshawafy_CV_page_${page}.png`));
};
