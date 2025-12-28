export interface ImageFile {
  id: string;
  file: File;
  preview: string;
  size: number;
  name: string;
  processed?: ProcessedImage;
  processing?: boolean;
}

export interface ProcessedImage {
  blob: Blob;
  url: string;
  name: string;
}

export type Operation = 'convert' | 'resize' | 'desaturate' | 'upscale' | 'strip-metadata' | 'rotate';

export interface RotateOptions {
  angle: number;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'error' | 'processing';
}

export interface ResizeOptions {
  width: number;
  height: number;
  maintainAspectRatio: boolean;
}

export interface ConvertOptions {
  format: 'png' | 'jpeg' | 'webp' | 'avif' | 'bmp' | 'gif';
  quality: number;
}
