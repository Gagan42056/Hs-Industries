# HS Industries — Precision CNC Manufacturing Website

Official production-ready website for **HS Industries**, an Indian precision manufacturing and CNC machining company founded by **Davinder Singh**.

## Overview

HS Industries manufactures industrial nuts, CNC-machined components, tools, and custom metal parts according to customer drawings, samples, measurements, or specific engineering requirements.

- **Founder**: Davinder Singh
- **Phone / WhatsApp**: +91 96530 14005
- **Focus**: Industrial nuts, turned components, custom CNC machining, engineering tools.

---

## Tech Stack

- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion

---

## Getting Started Locally

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Image Directory Structure

All main images are served from `/public/images/`.

```text
public/images/
├── founder/
│   └── davinder-singh.jpg
├── products/
│   ├── industrial-nuts.jpg
│   ├── precision-machined-parts.jpg
│   └── tools-components.jpg
├── manufacturing/
│   └── cnc-machining.jpg
└── gallery/
    ├── nuts-01.jpg
    ├── nuts-02.jpg
    ├── large-nut.jpg
    ├── component-01.jpg
    ├── component-02.jpg
    └── custom-tool.jpg
```

*Note: If an image file is not present in `public/images/`, the site renders a technical blueprint placeholder with part metadata until the actual photo file is added.*

---

## GitHub & Vercel Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit for HS Industries website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hs-industries.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Import your `hs-industries` repository in Vercel.
2. Select **Vite** preset (or Framework: Vite).
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`
5. Click **Deploy**.

No environment variables or backend configuration required.
