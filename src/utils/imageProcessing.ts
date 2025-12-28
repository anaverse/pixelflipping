import { ProcessedImage, ResizeOptions, ConvertOptions, RotateOptions } from '../types';
import { loadImageWithInterception } from './heicInterceptor';

const mimeTypeMap: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif',
  bmp: 'image/bmp',
  gif: 'image/gif',
};

export async function convertImage(
  file: File,
  options: ConvertOptions
): Promise<ProcessedImage> {
  try {
    const { img } = await loadImageWithInterception(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not get canvas context');
    }

    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    const mimeType = mimeTypeMap[options.format] || 'image/jpeg';

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Conversion failed'));
            return;
          }

          const newName = file.name.replace(/\.[^.]+$/, `.${options.format}`);
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            name: newName,
          });
        },
        mimeType,
        options.quality / 100
      );
    });
  } catch (error) {
    throw new Error(`Failed to convert image: ${error}`);
  }
}

export async function resizeImage(
  file: File,
  options: ResizeOptions
): Promise<ProcessedImage> {
  try {
    const { img } = await loadImageWithInterception(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not get canvas context');
    }

    let { width, height } = options;

    if (options.maintainAspectRatio) {
      const aspectRatio = img.width / img.height;
      if (width && !height) {
        height = width / aspectRatio;
      } else if (height && !width) {
        width = height * aspectRatio;
      }
    }

    canvas.width = width || img.width;
    canvas.height = height || img.height;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Resize failed'));
            return;
          }

          const newName = file.name.replace(/(\.[^.]+)$/, `-${canvas.width}x${canvas.height}$1`);
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            name: newName,
          });
        },
        file.type
      );
    });
  } catch (error) {
    throw new Error(`Failed to resize image: ${error}`);
  }
}

export async function desaturateImage(file: File): Promise<ProcessedImage> {
  try {
    const { img } = await loadImageWithInterception(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not get canvas context');
    }

    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
      data[i] = gray;
      data[i + 1] = gray;
      data[i + 2] = gray;
    }

    ctx.putImageData(imageData, 0, 0);

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Desaturation failed'));
            return;
          }

          const newName = file.name.replace(/(\.[^.]+)$/, '-grayscale$1');
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            name: newName,
          });
        },
        file.type
      );
    });
  } catch (error) {
    throw new Error(`Failed to desaturate image: ${error}`);
  }
}

export async function upscaleImage(file: File, scale: number = 2): Promise<ProcessedImage> {
  try {
    const { img } = await loadImageWithInterception(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not get canvas context');
    }

    canvas.width = img.width * scale;
    canvas.height = img.height * scale;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Upscale failed'));
            return;
          }

          const newName = file.name.replace(/(\.[^.]+)$/, `-${scale}x$1`);
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            name: newName,
          });
        },
        file.type
      );
    });
  } catch (error) {
    throw new Error(`Failed to upscale image: ${error}`);
  }
}

export async function stripMetadata(file: File): Promise<ProcessedImage> {
  try {
    const { img } = await loadImageWithInterception(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not get canvas context');
    }

    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Strip metadata failed'));
            return;
          }

          const newName = file.name.replace(/(\.[^.]+)$/, '-clean$1');
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            name: newName,
          });
        },
        file.type
      );
    });
  } catch (error) {
    throw new Error(`Failed to strip metadata: ${error}`);
  }
}

export async function rotateImage(
  file: File,
  options: RotateOptions
): Promise<ProcessedImage> {
  try {
    const { img } = await loadImageWithInterception(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not get canvas context');
    }

    const angleRad = (options.angle * Math.PI) / 180;

    // Calculate the bounding box of the rotated image
    const sin = Math.abs(Math.sin(angleRad));
    const cos = Math.abs(Math.cos(angleRad));
    const newWidth = Math.floor(img.width * cos + img.height * sin);
    const newHeight = Math.floor(img.width * sin + img.height * cos);

    canvas.width = newWidth;
    canvas.height = newHeight;

    // Move to center, rotate, then draw image centered
    ctx.translate(newWidth / 2, newHeight / 2);
    ctx.rotate(angleRad);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Rotation failed'));
            return;
          }

          const newName = file.name.replace(/(\.[^.]+)$/, `-rotated-${options.angle}deg$1`);
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            name: newName,
          });
        },
        file.type
      );
    });
  } catch (error) {
    throw new Error(`Failed to rotate image: ${error}`);
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
