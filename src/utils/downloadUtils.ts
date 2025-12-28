import { ImageFile } from '../types';

export async function downloadAsZip(images: ImageFile[]): Promise<void> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();

  const processedImages = images.filter((img) => img.processed);

  for (const img of processedImages) {
    if (img.processed) {
      zip.file(img.processed.name, img.processed.blob);
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `pixelflipping-${Date.now()}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadSingle(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
