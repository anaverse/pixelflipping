import { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { TaskPanel } from './components/TaskPanel';
import { ResultPanel } from './components/ResultPanel';
import { Footer } from './components/Footer';
import { ImageFile, LogEntry } from './types';
import {
  convertImage,
  resizeImage,
  desaturateImage,
  upscaleImage,
  rotateImage,
  stripMetadata,
} from './utils/imageProcessing';
import { downloadAsZip } from './utils/downloadUtils';
import { interceptFile, isHeicFile } from './utils/heicInterceptor';

function App() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [processing, setProcessing] = useState(false);

  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    const log: LogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      message,
      type,
    };
    setLogs((prev) => [...prev, log]);
  }, []);

  const handleImagesAdd = useCallback(
    async (files: File[]) => {
      const heicCount = files.filter(isHeicFile).length;

      if (heicCount > 0) {
        addLog(`Pre-processing ${heicCount} HEIC file(s) client-side...`, 'processing');
      }

      try {
        const imagePromises = files.map(async (file) => {
          const { url, conversionMethod } = await interceptFile(file);

          if (conversionMethod === 'client') {
            addLog(`${file.name}: Converted and resized in browser`, 'success');
          } else if (conversionMethod === 'server') {
            addLog(`${file.name}: Converted via server (fallback)`, 'info');
          }

          return {
            id: `${Date.now()}-${Math.random()}`,
            file,
            preview: url,
            size: file.size,
            name: file.name,
          };
        });

        const newImages = await Promise.all(imagePromises);
        setImages((prev) => [...prev, ...newImages]);
        addLog(`Added ${files.length} image(s) successfully`, 'success');
      } catch (error) {
        addLog(`Failed to add images: ${error}`, 'error');
      }
    },
    [addLog]
  );

  const handleImageRemove = useCallback(
    (id: string) => {
      setImages((prev) => {
        const image = prev.find((img) => img.id === id);
        if (image) {
          URL.revokeObjectURL(image.preview);
          if (image.processed) {
            URL.revokeObjectURL(image.processed.url);
          }
        }
        return prev.filter((img) => img.id !== id);
      });
      addLog('Removed image', 'info');
    },
    [addLog]
  );

  const handleClearAll = useCallback(() => {
    const count = images.length;
    if (count === 0) return;

    // Revoke all object URLs to prevent memory leaks
    images.forEach((img) => {
      URL.revokeObjectURL(img.preview);
      if (img.processed) {
        URL.revokeObjectURL(img.processed.url);
      }
    });

    setImages([]);
    addLog(`Cleared ${count} image(s)`, 'info');
  }, [images, addLog]);

  const updateImageState = useCallback((id: string, updates: Partial<ImageFile>) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, ...updates } : img))
    );
  }, []);

  const processImages = useCallback(
    async (
      operation: string,
      processor: (file: File) => Promise<any>
    ) => {
      if (images.length === 0) {
        addLog('No images to process', 'error');
        return;
      }

      setProcessing(true);
      addLog(`Starting ${operation}...`, 'processing');

      try {
        await Promise.all(
          images.map(async (img) => {
            updateImageState(img.id, { processing: true });

            try {
              const processed = await processor(img.file);
              updateImageState(img.id, { processed, processing: false });
            } catch (error) {
              addLog(`Failed to process ${img.name}: ${error}`, 'error');
              updateImageState(img.id, { processing: false });
            }
          })
        );

        addLog(`${operation} completed successfully`, 'success');
      } catch (error) {
        addLog(`${operation} failed: ${error}`, 'error');
      } finally {
        setProcessing(false);
      }
    },
    [images, addLog, updateImageState]
  );

  const handleConvert = useCallback(
    (format: 'png' | 'jpeg' | 'webp' | 'avif' | 'bmp' | 'gif', quality: number) => {
      const formatUpper = format.toUpperCase();
      processImages(`${formatUpper} CONVERSION`, (file) =>
        convertImage(file, { format, quality })
      );
    },
    [processImages]
  );

  const handleResize = useCallback(
    (width: number, height: number, maintainAspectRatio: boolean) => {
      processImages('RESIZE', (file) =>
        resizeImage(file, { width, height, maintainAspectRatio })
      );
    },
    [processImages]
  );

  const handleDesaturate = useCallback(() => {
    processImages('DESATURATE', desaturateImage);
  }, [processImages]);

  const handleUpscale = useCallback(
    (scale: number) => {
      processImages('UPSCALE', (file) => upscaleImage(file, scale));
    },
    [processImages]
  );

  const handleStripMetadata = useCallback(() => {
    processImages('STRIP METADATA', stripMetadata);
  }, [processImages]);

  const handleRotate = useCallback(
    (angle: number) => {
      processImages('ROTATE', (file) => rotateImage(file, { angle }));
    },
    [processImages]
  );

  const handleDownloadAll = useCallback(async () => {
    try {
      addLog('Creating ZIP archive...', 'processing');
      await downloadAsZip(images);
      addLog('ZIP download started', 'success');
    } catch (error) {
      addLog(`Download failed: ${error}`, 'error');
    }
  }, [images, addLog]);

  const handleReuseImage = useCallback(
    (imageId: string) => {
      const image = images.find((img) => img.id === imageId);
      if (!image?.processed) {
        addLog('No processed image to reuse', 'error');
        return;
      }

      // Convert blob to File object
      const processedBlob = image.processed.blob;
      const newFile = new File([processedBlob], image.processed.name, {
        type: processedBlob.type,
      });

      // Create a new ImageFile entry
      const newImage: ImageFile = {
        id: `${Date.now()}-${Math.random()}`,
        file: newFile,
        preview: URL.createObjectURL(processedBlob),
        size: processedBlob.size,
        name: image.processed.name,
      };

      setImages((prev) => [...prev, newImage]);
      addLog(`Re-added "${image.processed.name}" as new input`, 'success');
    },
    [images, addLog]
  );

  return (
    <div className="flex flex-col h-screen bg-[#f8f8f8]">
      {/* HEADER */}
      <header className="flex items-center gap-2 p-4 border-b border-black bg-brand-yellow">
        <div className="bg-black p-[3px] rounded-sm">
          <img src="/pixelcursor.svg" alt="PixelFlipping logo" className="w-5 h-5" />
        </div>
        <h1 className="font-mono text-sm font-bold tracking-wider">PIXELFLIPPING</h1>
        <span className="text-[10px] text-black/80 font-semibold ml-2">
          FAST IMAGE CONVERTER & EDITOR
        </span>
      </header>

      {/* MAIN CONTENT */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-0 min-h-0 overflow-auto">
        <div className="p-4 md:p-0">
          <InputPanel
            images={images}
            onImagesAdd={handleImagesAdd}
            onImageRemove={handleImageRemove}
            onClearAll={handleClearAll}
            onLog={addLog}
          />
        </div>

        <div className="p-4 md:p-0">
          <TaskPanel
            onConvert={handleConvert}
            onResize={handleResize}
            onDesaturate={handleDesaturate}
            onUpscale={handleUpscale}
            onRotate={handleRotate}
            onStripMetadata={handleStripMetadata}
            disabled={images.length === 0}
            processing={processing}
          />
        </div>

        <div className="p-4 md:p-0">
          <ResultPanel
            logs={logs}
            images={images}
            onDownloadAll={handleDownloadAll}
            onReuseImage={handleReuseImage}
          />
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App;

