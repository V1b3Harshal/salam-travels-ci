# SALAM TRAVELS ✈️

A gorgeous, premium travel booking showcase landing page engineered to optimize destination discovery and booking conversions. Featuring immersive horizontal destination scroll panels, buttery-smooth card hover interactions, and an ultra-responsive layout for modern devices.

## 🚀 Key Features

- **Stunning Destination Showcase**: A liquid, horizontal-scrolling card carousel highlighting exotic destinations across the globe.
- **Cinematic Entrance Reveals**: Choreographed page entries and scroll reveals using GSAP for a high-end feel.
- **Conversion-Optimized CTA Placements**: Elegant booking query overlays and direct customer communication forms.
- **Featherweight Assets**: Complete optimization of all background images and icons for faster visual load speeds.
- **Clean SPA Routing**: Includes complete single-page application router fallback redirects for absolute stability on static hosting solutions.

## 🛠️ Technology Stack

- **Framework**: Vite + React 19 (High-performance reactive frontend)
- **Animation**: GSAP 3 (ScrollTrigger and transition timelines)
- **Icons**: Lucide React (Sleek minimalist stroke vectors)
- **Styling**: Tailwind CSS v3 + PostCSS (Adaptive responsive grids and flex layouts)

## 💻 Development & Build Setup

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) and npm installed.

### Installation

```bash
# Clone the repository
git clone https://github.com/V1b3Harshal/salam-travels-ci.git
cd salam-travels-ci

# Install dependencies
npm install
```

### Local Development

```bash
# Run local Vite development server
npm run dev
```
Open `http://localhost:5173` to view the live interface.

### Production Build

```bash
# Compile and output highly optimized static assets
npm run build
```
The compiled files are built inside the `/dist` directory, ready to serve statically.

## ☁️ Deployment

Perfectly optimized for static server distribution. For deployments on **Cloudflare Pages**:
1. Connect your repository to your Cloudflare Pages dashboard.
2. Select **Vite** preset or set **Build Command**: `npm run build` and **Output Directory**: `dist`.
3. The embedded `public/_redirects` file automatically intercepts client-side routing refreshes for smooth SPA compatibility.

---
Developed with passion by **Harshal** 🚀
