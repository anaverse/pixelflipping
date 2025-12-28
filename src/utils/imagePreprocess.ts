import heic2any from 'heic2any';
import libheif from 'libheif-js';

async function blobToImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(img.src);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(img.src);
      reject(new Error('Failed to load image from blob'));
    };
    img.src = URL.createObjectURL(blob);
  });
}

/**
 * Convert HEIC using libheif-js (more compatible with newer HEIC formats)
 */
async function convertWithLibheif(file: File): Promise<Blob> {
  const arrayBuffer = await file.arrayBuffer();
  const decoder = new libheif.HeifDecoder();
  const data = decoder.decode(new Uint8Array(arrayBuffer));

  if (!data || data.length === 0) {
    throw new Error('libheif could not decode the HEIC file');
  }

  const image = data[0];
  const width = image.get_width();
  const height = image.get_height();

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  const imageData = ctx.createImageData(width, height);

  await new Promise<void>((resolve, reject) => {
    image.display(imageData, (displayData: ImageData | null) => {
      if (!displayData) {
        reject(new Error('Failed to display HEIC image data'));
        return;
      }
      ctx.putImageData(displayData, 0, 0);
      resolve();
    });
  });

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Canvas to blob conversion failed'));
        }
      },
      'image/jpeg',
      0.85
    );
  });
}

export async function preprocessHeicBeforeUpload(
  file: File,
  maxWidth = 1600
): Promise<File> {
  console.log(`Pre-processing HEIC file: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);

  let jpegBlob: Blob;

  // Try heic2any first (faster for compatible files)
  try {
    console.log('Trying heic2any...');
    const result = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.85,
    });
    jpegBlob = Array.isArray(result) ? result[0] : result;
    console.log('heic2any succeeded');
  } catch (heic2anyError) {
    console.warn('heic2any failed, trying libheif-js...', heic2anyError);

    // Fallback to libheif-js (better compatibility)
    try {
      jpegBlob = await convertWithLibheif(file);
      console.log('libheif-js succeeded');
    } catch (libheifError) {
      console.error('Both HEIC converters failed:', { heic2anyError, libheifError });
      throw new Error(
        `Could not convert HEIC file. heic2any: ${heic2anyError instanceof Error ? heic2anyError.message : String(heic2anyError)}. libheif: ${libheifError instanceof Error ? libheifError.message : String(libheifError)}`
      );
    }
  }

  const blobToProcess = jpegBlob;

  const img = await blobToImage(blobToProcess);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  const scale = Math.min(maxWidth / img.width, 1);
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const resizedBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Canvas to blob conversion failed'));
        }
      },
      'image/jpeg',
      0.85
    );
  });

  const newFileName = file.name.replace(/\.heic$/i, '.jpg').replace(/\.heif$/i, '.jpg');
  const processedFile = new File([resizedBlob], newFileName, {
    type: 'image/jpeg',
  });

  console.log(
    `HEIC processed: ${newFileName} (${(processedFile.size / 1024 / 1024).toFixed(2)} MB, ${canvas.width}x${canvas.height})`
  );

  return processedFile;
}

export async function preprocessHeicForPreview(
  file: File,
  maxWidth = 1600
): Promise<{ file: File; previewUrl: string }> {
  const processedFile = await preprocessHeicBeforeUpload(file, maxWidth);
  const previewUrl = URL.createObjectURL(processedFile);

  return {
    file: processedFile,
    previewUrl,
  };
}
