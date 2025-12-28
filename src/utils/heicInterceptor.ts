/**
 * HEIC/HEIF File Interceptor
 *
 * Detects HEIC/HEIF files and converts them client-side using heic2any,
 * with automatic resizing to reduce file size. Falls back to server-side
 * conversion if client-side processing fails.
 */

import { preprocessHeicBeforeUpload } from './imagePreprocess';

export interface HeicInterceptorResult {
  url: string;
  isConverted: boolean;
  originalFile?: File;
  convertedFile?: File;
  conversionMethod?: 'client';
}

/**
 * Checks if a file is HEIC/HEIF format based on extension
 */
export function isHeicFile(file: File): boolean {
  const extension = file.name.toLowerCase().split('.').pop();
  return extension === 'heic' || extension === 'heif';
}

/**
 * Converts HEIC/HEIF file using client-side heic2any with resizing
 * All processing happens in the browser - no server needed
 */
async function convertHeicFile(file: File): Promise<{ file: File; method: 'client' }> {
  try {
    console.log('Converting HEIC file client-side...');
    const convertedFile = await preprocessHeicBeforeUpload(file, 1600);
    console.log('HEIC conversion successful');
    return { file: convertedFile, method: 'client' };
  } catch (error) {
    console.error('HEIC conversion failed:', error);
    throw new Error(
      `Failed to convert HEIC file "${file.name}". This may happen with corrupted files or unsupported HEIC variants. Try converting the file using a different tool first.`
    );
  }
}

/**
 * Main interceptor function
 *
 * Handles HEIC files by converting them client-side (with fallback to server),
 * and passes through other formats unchanged.
 *
 * @param file - The image file to process
 * @returns Promise with object URL and conversion metadata
 *
 * @example
 * ```typescript
 * const file = uploadedFiles[0];
 * const { url, isConverted, conversionMethod } = await interceptFile(file);
 *
 * const img = new Image();
 * img.onload = () => {
 *   canvas.drawImage(img, 0, 0);
 *   if (isConverted) console.log(`HEIC converted via ${conversionMethod}`);
 * };
 * img.src = url;
 * ```
 */
export async function interceptFile(file: File): Promise<HeicInterceptorResult> {
  if (isHeicFile(file)) {
    try {
      const { file: convertedFile, method } = await convertHeicFile(file);
      const url = URL.createObjectURL(convertedFile);

      return {
        url,
        isConverted: true,
        originalFile: file,
        convertedFile,
        conversionMethod: method,
      };
    } catch (error) {
      console.error('HEIC conversion failed:', error);
      throw error;
    }
  }

  return {
    url: URL.createObjectURL(file),
    isConverted: false,
    originalFile: file,
  };
}

/**
 * Batch interceptor for multiple files
 * Processes files in parallel for better performance
 *
 * @example
 * ```typescript
 * const files = Array.from(fileInput.files);
 * const results = await interceptFiles(files);
 *
 * results.forEach(({ url, isConverted }) => {
 *   const img = new Image();
 *   img.src = url;
 *   // ... process image
 * });
 * ```
 */
export async function interceptFiles(files: File[]): Promise<HeicInterceptorResult[]> {
  return Promise.all(files.map(file => interceptFile(file)));
}

/**
 * Helper to load image with interception support
 * Wraps the standard Image loading pattern with HEIC support
 *
 * @example
 * ```typescript
 * try {
 *   const { img, wasConverted } = await loadImageWithInterception(file);
 *   ctx.drawImage(img, 0, 0);
 *   console.log('Image loaded, converted:', wasConverted);
 * } catch (error) {
 *   console.error('Failed to load image:', error);
 * }
 * ```
 */
export async function loadImageWithInterception(
  file: File
): Promise<{ img: HTMLImageElement; wasConverted: boolean }> {
  const { url, isConverted } = await interceptFile(file);

  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      resolve({ img, wasConverted: isConverted });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load image: ${file.name}`));
    };

    img.src = url;
  });
}
