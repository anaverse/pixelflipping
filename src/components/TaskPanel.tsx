import { useState } from "react";
import PixelSelect from "./PixelSelect";

interface TaskPanelProps {
  onConvert: (
    format: "png" | "jpeg" | "webp" | "avif" | "bmp" | "gif",
    quality: number
  ) => void;
  onResize: (
    width: number,
    height: number,
    maintainAspectRatio: boolean
  ) => void;
  onDesaturate: () => void;
  onUpscale: (scale: number) => void;
  onRotate: (angle: number) => void;
  onStripMetadata: () => void;
  disabled: boolean;
  processing: boolean;
}

export function TaskPanel({
  onConvert,
  onResize,
  onDesaturate,
  onUpscale,
  onRotate,
  onStripMetadata,
  disabled,
  processing,
}: TaskPanelProps) {
  const [showConvertOptions, setShowConvertOptions] = useState(false);
  const [showResizeOptions, setShowResizeOptions] = useState(false);
  const [showUpscaleOptions, setShowUpscaleOptions] = useState(false);
  const [showRotateOptions, setShowRotateOptions] = useState(false);

  const [convertFormat, setConvertFormat] = useState<
    "png" | "jpeg" | "webp" | "avif" | "bmp" | "gif"
  >("png");
  const [quality, setQuality] = useState(90);

  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);
  const [maintainAspectRatio, setMaintainAspectRatio] = useState(true);

  const [scale, setScale] = useState(2);
  const [rotationAngle, setRotationAngle] = useState(90);

  const handleConvert = () => {
    onConvert(convertFormat, quality);
    setShowConvertOptions(false);
  };

  const handleResize = () => {
    onResize(width, height, maintainAspectRatio);
    setShowResizeOptions(false);
  };

  const handleUpscale = () => {
    onUpscale(scale);
    setShowUpscaleOptions(false);
  };

  const handleRotate = () => {
    onRotate(rotationAngle);
    setShowRotateOptions(false);
  };

  return (
    <div className="md:border-r border-gray-300 bg-white p-6 flex flex-col h-full">
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="pixel-header">OPERATIONS</h2>
        <p className="text-[10px] text-gray-500">
          {processing ? "Processing..." : "Select an operation"}
        </p>
      </div>

      {/* OPERATIONS */}
      <div className="flex-1 space-y-3">
        {/* CONVERT */}
        <div>
          <button
            onClick={() => setShowConvertOptions(!showConvertOptions)}
            disabled={disabled || processing}
            className="pixel-dash-btn"
          >
            CONVERT
          </button>

          {showConvertOptions && (
            <div className="mt-2 p-3 border border-gray-300 rounded bg-gray-50 space-y-2">
              <div>
                <label className="text-[10px] font-medium block mb-1">
                  FORMAT
                </label>
                <PixelSelect
                  options={["png", "jpeg", "webp", "avif", "bmp", "gif"]}
                  value={convertFormat}
                  onChange={(val) =>
                    setConvertFormat(
                      val as "png" | "jpeg" | "webp" | "avif" | "bmp" | "gif"
                    )
                  }
                />
              </div>

              <div>
                <label className="text-[10px] font-medium block mb-1">
                  QUALITY: {quality}%
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full pixel-slider"
                />
              </div>

              <button onClick={handleConvert} className="pixel-btn">
                APPLY
              </button>
            </div>
          )}
        </div>

        {/* RESIZE */}
        <div>
          <button
            onClick={() => setShowResizeOptions(!showResizeOptions)}
            disabled={disabled || processing}
            className="pixel-dash-btn"
          >
            RESIZE
          </button>

          {showResizeOptions && (
            <div className="mt-2 p-3 border border-gray-300 rounded bg-gray-50 space-y-2">
              <div>
                <label className="text-[10px] font-medium block mb-1">
                  WIDTH (PX)
                </label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-medium block mb-1">
                  HEIGHT (PX)
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                />
              </div>

              <label className="flex items-center gap-2 text-[10px]">
                <input
                  type="checkbox"
                  checked={maintainAspectRatio}
                  onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                />
                MAINTAIN ASPECT RATIO
              </label>

              <button onClick={handleResize} className="pixel-btn">
                APPLY
              </button>
            </div>
          )}
        </div>

        {/* DESATURATE */}
        <button
          onClick={onDesaturate}
          disabled={disabled || processing}
          className="pixel-dash-btn"
        >
          DESATURATE
        </button>

        {/* UPSCALE */}
        <div>
          <button
            onClick={() => setShowUpscaleOptions(!showUpscaleOptions)}
            disabled={disabled || processing}
            className="pixel-dash-btn"
          >
            UPSCALE
          </button>

          {showUpscaleOptions && (
            <div className="mt-2 p-3 border border-gray-300 rounded bg-gray-50 space-y-2">
              <div>
                <label className="text-[10px] font-medium block mb-1">
                  SCALE: {scale}x
                </label>
                <input
                  type="range"
                  min="1.5"
                  max="4"
                  step="0.5"
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full pixel-slider"
                />
              </div>

              <button onClick={handleUpscale} className="pixel-btn">
                APPLY
              </button>
            </div>
          )}
        </div>

        {/* ROTATE */}
        <div>
          <button
            onClick={() => setShowRotateOptions(!showRotateOptions)}
            disabled={disabled || processing}
            className="pixel-dash-btn"
          >
            ROTATE
          </button>

          {showRotateOptions && (
            <div className="mt-2 p-3 border border-gray-300 rounded bg-gray-50 space-y-2">
              <div>
                <label className="text-[10px] font-medium block mb-1">
                  ANGLE: {rotationAngle}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="1"
                  value={rotationAngle}
                  onChange={(e) => setRotationAngle(Number(e.target.value))}
                  className="w-full pixel-slider"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setRotationAngle(90)}
                  className={`flex-1 px-2 py-1 text-[10px] border rounded ${
                    rotationAngle === 90
                      ? "bg-brand-yellow border-black"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  90°
                </button>
                <button
                  onClick={() => setRotationAngle(180)}
                  className={`flex-1 px-2 py-1 text-[10px] border rounded ${
                    rotationAngle === 180
                      ? "bg-brand-yellow border-black"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  180°
                </button>
                <button
                  onClick={() => setRotationAngle(270)}
                  className={`flex-1 px-2 py-1 text-[10px] border rounded ${
                    rotationAngle === 270
                      ? "bg-brand-yellow border-black"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  270°
                </button>
              </div>

              <button onClick={handleRotate} className="pixel-btn">
                APPLY
              </button>
            </div>
          )}
        </div>

        {/* STRIP METADATA */}
        <button
          onClick={onStripMetadata}
          disabled={disabled || processing}
          className="pixel-dash-btn"
        >
          STRIP METADATA
        </button>
      </div>
    </div>
  );
}
