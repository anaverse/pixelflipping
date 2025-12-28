import { useRef, useEffect } from 'react';
import { Download, CheckCircle, AlertCircle, Loader2, RotateCcw } from 'lucide-react';
import { LogEntry, ImageFile } from '../types';

interface ResultPanelProps {
  logs: LogEntry[];
  images: ImageFile[];
  onDownloadAll: () => void;
  onReuseImage?: (imageId: string) => void;
}

export function ResultPanel({ logs, images, onDownloadAll, onReuseImage }: ResultPanelProps) {
  const consoleRef = useRef<HTMLDivElement>(null);
  const processedImages = images.filter((img) => img.processed);

  // Auto-scroll console to bottom when new logs are added
  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [logs]);
  const hasProcessedImages = processedImages.length > 0;

  const latestLog = logs[logs.length - 1];
  const isProcessing = latestLog?.type === 'processing';

  const getLogIcon = (type: LogEntry['type'], isLatest: boolean) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-3 h-3 text-brand-yellow" />;
      case 'error':
        return <AlertCircle className="w-3 h-3 text-red-500" />;
      case 'processing':
        return (
          <Loader2
            className={`w-3 h-3 text-brand-yellow ${isLatest ? 'animate-spin' : ''}`}
          />
        );
      default:
        return <div className="w-3 h-3 rounded-full bg-gray-400" />;
    }
  };

  return (
    <div className="bg-white p-6 flex flex-col h-full relative">
      {/* HEADER */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="pixel-header">
            RESULTS
          </h2>
          <p className="text-[10px] text-gray-500">
            {hasProcessedImages
              ? `${processedImages.length} processed`
              : 'Ready to process'}
          </p>
        </div>

        {hasProcessedImages && (
          <button
            onClick={onDownloadAll}
            className="pixel-btn flex items-center gap-2"
          >
            <Download className="w-3 h-3" />
            DOWNLOAD ALL
          </button>
        )}
      </div>

      {/* MAIN PANEL */}
      <div className="flex flex-col flex-1 min-h-0 gap-4">
        {/* PREVIEW SECTION */}
        {hasProcessedImages && (
          <div className="flex-1 overflow-y-auto border border-gray-200 rounded-md p-3">
            <h3 className="text-[10px] font-bold uppercase mb-2 text-gray-600">
              PREVIEW
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 auto-rows-[minmax(6rem,auto)]">
              {processedImages.map((img) => (
                <div
                  key={img.id}
                  className="relative group rounded border border-gray-200 overflow-hidden bg-neutral-50"
                >
                  <img
                    src={img.processed!.url}
                    alt={img.processed!.name}
                    className="w-full h-28 object-cover"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center gap-3">
                    <a
                      href={img.processed!.url}
                      download={img.processed!.name}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/20 rounded-full hover:bg-white/30"
                      title="Download"
                    >
                      <Download className="w-4 h-4 text-white" />
                    </a>
                    {onReuseImage && (
                      <button
                        onClick={() => onReuseImage(img.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/20 rounded-full hover:bg-white/30"
                        title="Reuse as input"
                      >
                        <RotateCcw className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </div>
                  <div className="px-2 py-1 bg-white text-[10px] truncate text-gray-700 border-t">
                    {img.processed!.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONSOLE LOG */}
        <div
          ref={consoleRef}
          className="h-36 bg-black text-green-400 p-3 rounded font-mono text-[10px] overflow-y-auto"
        >
          <h3 className="text-[10px] font-bold uppercase mb-2 text-gray-400">
            CONSOLE LOG
          </h3>

          {logs.length === 0 ? (
            <div className="text-gray-600">
              <span className="mr-2">$</span>
              <span>Waiting for operations...</span>
            </div>
          ) : (
            <div className="space-y-1">
              {logs.map((log, i) => {
                const isLatest = i === logs.length - 1;
                return (
                  <div key={log.id} className="flex items-start gap-2">
                    <span className="text-gray-600 shrink-0">
                      {log.timestamp.toLocaleTimeString('en-US', {
                        hour12: false,
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                      })}
                    </span>
                    <div className="flex items-center gap-2 flex-1">
                      {getLogIcon(log.type, isLatest)}
                      <span
                        className={
                          log.type === 'error'
                            ? 'text-red-400'
                            : log.type === 'success'
                            ? 'text-green-400'
                            : log.type === 'processing'
                            ? 'text-blue-400'
                            : 'text-gray-400'
                        }
                      >
                        {log.message}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Floating fancy status pill */}
      {isProcessing && (
        <div className="fixed bottom-5 right-5 flex items-center gap-2 px-4 py-2 text-xs text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg backdrop-blur-md border border-white/10 animate-fade-in">
          <Loader2 className="w-3 h-3 animate-spin text-white/90" />
          <span>Processing...</span>
        </div>
      )}
    </div>
  );
}

