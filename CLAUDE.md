# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PixelFlipping is a privacy-first image converter/editor that runs entirely in the browser. All image processing happens client-side using the Canvas API - no server uploads.

## Build Commands

```bash
npm run dev         # Start development server (localhost:5173)
npm run build       # Production build
npm run typecheck   # TypeScript type checking
npm run lint        # ESLint
npm run preview     # Preview production build
```

## Tech Stack

- **React 18** + **TypeScript** (strict mode) + **Vite**
- **Tailwind CSS** with custom pixel-art theme (bold yellow #FFE943, black, dashed borders)
- **Canvas API** for all image processing
- **heic2any** for client-side HEIC conversion
- **JSZip** for batch downloads

## Architecture

### 3-Column Layout
1. **InputPanel** - File upload, drag-drop, image list management
2. **TaskPanel** - Operation selection (Convert, Resize, Desaturate, Upscale, Strip Metadata)
3. **ResultPanel** - Processed previews, console logs, downloads

### Core Data Flow
```
File Upload → HEIC Interceptor → ImageFile State → Operation Handler → Canvas Processing → ProcessedImage → Download
```

### Key Files
- `src/App.tsx` - Main state management and operation orchestration
- `src/utils/imageProcessing.ts` - All Canvas-based image operations
- `src/utils/heicInterceptor.ts` - HEIC detection and routing
- `src/utils/imagePreprocess.ts` - Client-side HEIC→JPEG conversion
- `src/utils/downloadUtils.ts` - ZIP creation and single file downloads
- `src/types.ts` - TypeScript interfaces (ImageFile, ProcessedImage, Operation, LogEntry)

### HEIC Processing Pipeline
Two-stage approach: client-side conversion (heic2any library) is primary, with Supabase Edge Function as fallback. HEIC files are automatically resized to max 1600px width at 85% quality during preprocessing.

## Type Definitions

```typescript
interface ImageFile {
  id: string;
  file: File;
  preview: string;
  size: number;
  name: string;
  processed?: ProcessedImage;
  processing?: boolean;
}

interface ProcessedImage {
  blob: Blob;
  url: string;
  name: string;
}

type Operation = 'convert' | 'resize' | 'desaturate' | 'upscale' | 'strip-metadata';
```

## Styling Conventions

- Custom component classes in `src/index.css`: `.pixel-btn`, `.pixel-dash-btn`, `.pixel-input`, `.pixel-label`, `.pixel-header`, `.pixel-container`, `.pixel-slider`
- JetBrains Mono font throughout
- Pixel-style shadows with 2-4px offsets
- Sharp edges (no rounded corners) for retro aesthetic

## Supported Formats

- **Input**: HEIC, HEIF, JPG, PNG, WEBP, GIF, BMP, AVIF
- **Output**: PNG, JPEG, WEBP, AVIF, BMP, GIF
