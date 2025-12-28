import { useRef, useState } from 'react';
import { Upload, X, Trash2 } from 'lucide-react';
import { ImageFile } from '../types';
import { formatFileSize } from '../utils/imageProcessing';

interface InputPanelProps {
  images: ImageFile[];
  onImagesAdd: (files: File[]) => Promise<void>;
  onImageRemove: (id: string) => void;
  onClearAll?: () => void;
  onLog?: (message: string, type: 'info' | 'success' | 'error' | 'processing') => void;
}

function isTifFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return name.endsWith('.tif') || name.endsWith('.tiff');
}

export function InputPanel({ images, onImagesAdd, onImageRemove, onClearAll, onLog }: InputPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const allFiles = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith('image/') || file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif')
    );

    // Separate TIF files and log rejections
    const tifFiles = allFiles.filter(isTifFile);
    const validFiles = allFiles.filter((file) => !isTifFile(file));

    if (tifFiles.length > 0) {
      tifFiles.forEach((file) => {
        onLog?.(`Rejected ${file.name}: TIF/TIFF format not supported. Convert to PNG or JPG first.`, 'error');
      });
    }

    if (validFiles.length > 0) {
      await onImagesAdd(validFiles);
    }
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const allFiles = e.target.files ? Array.from(e.target.files) : [];

    // Separate TIF files and log rejections
    const tifFiles = allFiles.filter(isTifFile);
    const validFiles = allFiles.filter((file) => !isTifFile(file));

    if (tifFiles.length > 0) {
      tifFiles.forEach((file) => {
        onLog?.(`Rejected ${file.name}: TIF/TIFF format not supported. Convert to PNG or JPG first.`, 'error');
      });
    }

    if (validFiles.length > 0) {
      await onImagesAdd(validFiles);
    }
  };

  return (
    <div className="md:border-r border-gray-300 bg-white p-6 flex flex-col h-full">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="pixel-header">INPUT</h2>
          <p className="text-[10px] text-gray-500">Drag or click to upload</p>
        </div>

        {images.length > 0 && onClearAll && (
          <button
            onClick={onClearAll}
            className="pixel-btn flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white"
          >
            <Trash2 className="w-3 h-3" />
            CLEAR
          </button>
        )}
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          flex-1 border-2 border-dashed border-black rounded-none cursor-pointer
          flex items-center justify-center transition-colors
          ${
            isDragging
              ? 'bg-brand-yellow/20'
              : 'hover:bg-gray-50'
          }
        `}
        role="button"
        tabIndex={0}
        aria-label="Upload images"
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.heic"
          onChange={handleFileInput}
          className="hidden"
        />

        {images.length === 0 ? (
          <div className="text-center p-8">
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-xs text-gray-600 mb-1">DROP IMAGES HERE</p>
            <p className="text-[10px] text-gray-400">
              .HEIC .JPG .PNG .WEBP
            </p>
          </div>
        ) : (
          <div className="w-full h-full overflow-y-auto p-4">
            <div className="space-y-3">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="flex items-center gap-3 p-2 bg-gray-50 rounded border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <img
                    src={img.preview}
                    alt={img.name}
                    className="w-16 h-16 object-cover rounded border border-gray-200"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-medium truncate">{img.name}</p>
                    <p className="text-[9px] text-gray-500">{formatFileSize(img.size)}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onImageRemove(img.id);
                    }}
                    className="p-1 hover:bg-gray-200 rounded transition-colors"
                    aria-label={`Remove ${img.name}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
