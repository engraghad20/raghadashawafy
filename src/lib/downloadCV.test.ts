import { downloadCV, downloadCVPage } from './downloadCV';

vi.mock('@/data/portfolio', () => ({
  profile: { cvPdf: '/original.pdf', cvImages: ['/page-1.png', '/page-2.png', '/page-3.png'] },
}));

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, blob: async () => new Blob(['original bytes']) }));
  vi.stubGlobal('URL', { createObjectURL: vi.fn().mockReturnValue('blob:download'), revokeObjectURL: vi.fn() });
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  vi.useFakeTimers();
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });

it('one action downloads the original PDF and all three sequential PNG pages', async () => {
  await downloadCV();
  expect(fetch).toHaveBeenCalledTimes(4);
  expect(fetch).toHaveBeenCalledWith('/original.pdf');
  expect(HTMLAnchorElement.prototype.click).toHaveBeenCalledTimes(4);
  const anchor = vi.mocked(HTMLAnchorElement.prototype.click).mock.instances[0] as unknown as HTMLAnchorElement;
  expect(anchor.download).toBe('Raghad_Mohammed_Alshawafy_CV.pdf');
  const anchors = vi.mocked(HTMLAnchorElement.prototype.click).mock.instances as unknown as HTMLAnchorElement[];
  expect(anchors.map((a) => a.download)).toEqual(['Raghad_Mohammed_Alshawafy_CV.pdf', ...[1, 2, 3].map((n) => `Raghad_Mohammed_Alshawafy_CV_page_${n}.png`)]);
});

it.each([1, 2, 3])('downloads PNG page %i as an individual image', async (page) => {
  await downloadCVPage(page);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(fetch).toHaveBeenCalledWith(`/page-${page}.png`);
  const anchor = vi.mocked(HTMLAnchorElement.prototype.click).mock.instances[0] as unknown as HTMLAnchorElement;
  expect(anchor.download).toBe(`Raghad_Mohammed_Alshawafy_CV_page_${page}.png`);
});

it('does not create a fake download when the file request fails', async () => {
  vi.mocked(fetch).mockResolvedValue({ ok: false } as Response);
  await expect(downloadCV()).rejects.toThrow('CV download failed');
  expect(HTMLAnchorElement.prototype.click).not.toHaveBeenCalled();
});