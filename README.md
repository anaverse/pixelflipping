# PixelFlipping

Fast, privacy-first image converter and editor that runs entirely in your browser.
No uploads. No tracking. Just pure pixel precision.

[![Two iPhone HEIC photos and two JPGs dropped in, converted to WEBP in the browser, then stripped of metadata and downloaded as one ZIP](docs/pixelflipping-preview.gif)](docs/pixelflipping-demo.mp4)

*[Watch the 21-second video](docs/pixelflipping-demo.mp4).*

─────────────────────────────

## ✨ Features

### Image Format Support
- **Convert between formats:** HEIC, JPG, PNG, WEBP, GIF, BMP, and AVIF
- **HEIC auto-conversion:** iPhone photos converted automatically client-side
- **Modern formats:** Full support for AVIF (next-gen compression) and WEBP

### Image Operations
- **Convert** — Change format with adjustable quality settings
- **Resize** — Scale images to specific dimensions with aspect ratio lock
- **Desaturate** — Convert to grayscale
- **Upscale** — Increase image resolution (1.5x to 4x)
- **Strip Metadata** — Remove EXIF data for privacy

### Privacy & Performance
- **100% Local Processing** — All operations happen in your browser
- **No Data Upload** — Your images never leave your device
- **No Tracking** — Zero analytics or external requests
- **Batch Processing** — Handle multiple images simultaneously
- **ZIP Downloads** — Download all processed images in one archive

─────────────────────────────

## 🎨 Design Philosophy

PixelFlipping features a retro-inspired, pixel-art aesthetic:

- **Typography:** JetBrains Mono throughout for technical precision
- **Color Palette:** Bold yellow (#FFE943) and black accent style
- **Borders:** Pixel-style dashed borders with sharp corners
- **Animations:** Smooth transitions with pixel shadows
- **Responsive:** Mobile-optimized with adaptive layouts

─────────────────────────────

## 🚀 Tech Stack

- **React** — Component-based UI framework
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **Vite** — Lightning-fast build tool
- **heic2any** — Client-side HEIC conversion
- **JSZip** — Archive generation for batch downloads

─────────────────────────────

## 📱 Works Everywhere

Responsive layout optimized for all devices:
- **Desktop:** 3-column grid layout
- **Tablet:** Adaptive spacing and controls
- **Mobile:** Full-width stacked sections with touch-optimized UI

Tested on:
- Chrome/Edge 90+
- Firefox 93+
- Safari 16+
- Mobile browsers (iOS Safari, Chrome Mobile)

─────────────────────────────

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/anaverse/pixelflipping.git

# Navigate to project directory
cd pixelflipping

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

### Type Checking

```bash
# Run TypeScript type checker
npm run typecheck
```

### Linting

```bash
# Run ESLint
npm run lint
```

─────────────────────────────

## 📂 Project Structure

```
pixelflipping/
├── public/              # Static assets (icons, SVGs)
├── src/
│   ├── components/      # React components
│   │   ├── InputPanel.tsx
│   │   ├── TaskPanel.tsx
│   │   ├── ResultPanel.tsx
│   │   └── Footer.tsx
│   ├── utils/          # Utility functions
│   │   ├── imageProcessing.ts
│   │   ├── heicInterceptor.ts
│   │   ├── downloadUtils.ts
│   │   └── imagePreprocess.ts
│   ├── types.ts        # TypeScript type definitions
│   ├── App.tsx         # Main application component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles & Tailwind
└── package.json        # Dependencies & scripts
```

─────────────────────────────

## 🎯 Usage Guide

### 1. Upload Images
- Drag and drop images into the INPUT panel
- Or click the upload area to browse files
- Supports multiple images at once

### 2. Choose Operation
Select from available operations:
- **CONVERT** — Pick format (PNG, JPG, WEBP, AVIF, BMP, GIF) and quality
- **RESIZE** — Set dimensions and toggle aspect ratio lock
- **DESATURATE** — One-click grayscale conversion
- **UPSCALE** — Choose scaling factor (1.5x - 4x)
- **STRIP METADATA** — Remove EXIF data instantly

### 3. Process & Download
- Click **APPLY** to process images
- View real-time logs in RESULTS panel
- Click **DOWNLOAD ALL** to get ZIP archive
- Or download individual images

─────────────────────────────

## 🔒 Privacy & Security

PixelFlipping is designed with privacy as a core principle:

### What We DON'T Do:
- ❌ Upload your images to any server
- ❌ Track your usage or analytics
- ❌ Store cookies or local data
- ❌ Make external network requests (except font loading)
- ❌ Access device permissions beyond file selection

### How It Works:
- ✅ All processing uses Canvas API and Web Workers
- ✅ Files stay in browser memory only
- ✅ Processing happens on your device's CPU/GPU
- ✅ Open source code for full transparency

─────────────────────────────

## 🌟 Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| JPEG/PNG/GIF | ✅ | ✅ | ✅ | ✅ |
| WEBP | ✅ 90+ | ✅ 88+ | ✅ 14+ | ✅ 90+ |
| AVIF | ✅ 90+ | ✅ 93+ | ✅ 16+ | ✅ 90+ |
| BMP | ✅ | ✅ | ✅ | ✅ |
| HEIC Conversion | ✅ | ✅ | ✅ | ✅ |

─────────────────────────────

## 📊 Performance

### Image Processing Speed
- **JPEG/PNG:** < 1 second per image
- **WEBP:** ~1-2 seconds per image
- **AVIF:** ~3-5 seconds (slower but best compression)
- **HEIC Conversion:** ~2-4 seconds client-side

### File Size Comparisons
Example: 4000x3000 photo

| Format | Size | Compression |
|--------|------|-------------|
| BMP | 36 MB | None |
| PNG | 12 MB | Lossless |
| JPEG | 2.5 MB | Lossy |
| WEBP | 1.8 MB | Better |
| AVIF | 1.2 MB | Best ✨ |

─────────────────────────────

## 🐛 Troubleshooting

### Images not processing?
- **Check browser compatibility** — Use latest Chrome, Firefox, or Safari
- **Verify file format** — Ensure image is a supported format
- **Try smaller images** — Very large images may cause memory issues
- **Disable browser extensions** — Ad blockers may interfere

### HEIC conversion failing?
- **iOS 11+ required** — HEIC is only supported on newer devices
- **Try desktop browser** — Mobile browsers have limited HEIC support
- **Use PNG as intermediate** — Convert HEIC → PNG → desired format

### Performance issues?
- **Process fewer images** — Batch size affects performance
- **Close other tabs** — Free up browser memory
- **Use smaller dimensions** — Resize before other operations
- **Choose faster formats** — JPEG/PNG process quicker than AVIF

─────────────────────────────

## 🤝 Contributing

Contributions are welcome! This project follows standard open-source practices:

### Ways to Contribute:
- 🐛 Report bugs via GitHub Issues
- 💡 Suggest features or improvements
- 📖 Improve documentation
- 🔧 Submit pull requests

### Development Workflow:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes with clear commits
4. Run tests and linting (`npm run lint && npm run typecheck`)
5. Push to your fork (`git push origin feature/amazing-feature`)
6. Open a Pull Request with description of changes

─────────────────────────────

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

─────────────────────────────

## 🙏 Acknowledgments

- **heic2any** — Client-side HEIC conversion library
- **JSZip** — JavaScript ZIP library for batch downloads
- **Lucide** — Beautiful open-source icon set
- **Tailwind CSS** — Utility-first CSS framework
- **Vite** — Next-generation frontend tooling

─────────────────────────────

## 📬 Contact & Links

- **Portfolio:** [anaskillfolio.com](https://anaskillfolio.com/)
- **LinkedIn:** [linkedin.com/in/ana-doliveira](https://www.linkedin.com/in/ana-doliveira/)
- **GitHub:** [github.com/anaverse](https://github.com/anaverse)

─────────────────────────────

## 🎨 Design Credits

PixelFlipping's retro pixel-art aesthetic draws inspiration from:
- Classic 8-bit and 16-bit game interfaces
- Modern brutalist web design movement
- Terminal and command-line aesthetics

Built with love for privacy, performance, and pixel perfection. 🎯
