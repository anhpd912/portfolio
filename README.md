# anhpd.dev — Personal Portfolio & Technical Showcase

[![Deploy Next.js site to Pages](https://github.com/anhpd912/portfolio/actions/workflows/nextjs.yml/badge.svg)](https://github.com/anhpd912/portfolio/actions/workflows/nextjs.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> High-performance, token-driven, neobrutalist developer portfolio for **Phan Đức Anh**, a Java Back-end Developer specializing in Spring Boot microservices, agentic RAG architectures, and event-driven distributed systems.

**Live Site:** [https://anhpd912.github.io/portfolio/](https://anhpd912.github.io/portfolio/)

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Install Dependencies](#2-install-dependencies)
  - [3. Configure Environment](#3-configure-environment)
  - [4. Start Local Development Server](#4-start-local-development-server)
  - [5. Test Production Build & Static Export](#5-test-production-build--static-export)
- [Architecture & Deep Dive](#architecture--deep-dive)
  - [Directory Structure](#directory-structure)
  - [Component & Section Hierarchy](#component--section-hierarchy)
  - [Static Export & Runtime Lifecycle](#static-export--runtime-lifecycle)
  - [Design Token System & Tailwind CSS v4](#design-token-system--tailwind-css-v4)
  - [Interactive Hooks & Engineering Mechanics](#interactive-hooks--engineering-mechanics)
  - [Data Model & Content Schema](#data-model--content-schema)
- [Path Routing & GitHub Pages Configuration](#path-routing--github-pages-configuration)
  - [The Subpath Problem (`/portfolio/`)](#the-subpath-problem-portfolio)
  - [How `next.config.ts` Solves It](#how-nextconfigts-solves-it)
  - [Switching to a Custom Domain](#switching-to-a-custom-domain)
- [Available Scripts](#available-scripts)
- [Code Quality & Linting](#code-quality--linting)
- [Production Deployment](#production-deployment)
  - [Automated Deployment: GitHub Pages (CI/CD)](#automated-deployment-github-pages-cicd)
  - [Alternative: Deploying to Vercel](#alternative-deploying-to-vercel)
  - [Alternative: Containerized Deployment (Docker + Nginx)](#alternative-containerized-deployment-docker--nginx)
- [Troubleshooting & FAQ](#troubleshooting--faq)
- [Author & Contact](#author--contact)
- [License](#license)

---

## Overview

**anhpd.dev** is a single-page portfolio engineered for speed, tactile interactivity, and accessibility. Built with the **Next.js 16 App Router**, **React 19**, and **Tailwind CSS v4**, the application compiles into a zero-runtime static export deployed directly to GitHub Pages.

Rather than relying on generic website templates, the site implements a custom **dark neobrutalist design system** characterized by high-contrast paneling, sharp borders, glowing neon emerald accents (`#00df8f`), 3D spatial perspective card decks, and physically modeled pointer drag interactions.

---

## Key Features

- **Neobrutalist Design System**: Handcrafted design tokens in pure CSS using Tailwind CSS v4's `@theme inline` directive, eliminating external configuration files while maintaining strict visual cohesion.
- **Physics-Based Draggable Profile Card**: The hero profile card tracks pointer movement with velocity damping (`0.85`) and captures pointer events across touch, mouse, and stylus before springing smoothly back to origin via custom cubic-bezier timing.
- **3D Perspective Project Deck (`WorkStack`)**: An interactive 3D carousel that calculates perspective depth, Z-index stacking, rotational tilt (`rotateX`), and scaling for featured projects with instant category previews.
- **System Architecture Accordion (`ProcessSection`)**: An animated 6-stage interactive overview detailing end-to-end backend engineering practices—from requirements discovery to Dockerized production delivery.
- **Sticky Milestone Timeline (`EducationSection`)**: Structured chronological timeline featuring academic milestones at FPT University (Korean Software Engineering, GPA 3.5), provincial physics olympiad honors, and professional backend engineering at FPT Software.
- **WCAG 2.2 AA Accessibility & Reduced Motion**: Full keyboard navigation support, high-contrast `:focus-visible` rings (`3px solid var(--color-accent-a)`), and automated animation disabling via `window.matchMedia('(prefers-reduced-motion: reduce)')` utilizing React 19's `useSyncExternalStore`.
- **Viewport-Aware Performance Optimization**: Sections leverage custom `@utility lazy-section` incorporating CSS `content-visibility: auto` and `contain-intrinsic-size` to reduce initial rendering overhead and DOM layout computation.
- **Automated GitHub Pages Pipeline**: Headless static export pipeline using GitHub Actions that detects package managers, caches build artifacts across commits, generates static HTML/CSS/JS bundles in `./out`, and deploys via GitHub Pages APIs.

---

## Tech Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) | `16.2.9` | App Router, Static Site Generation (`output: "export"`), asset management |
| **Frontend Library** | [React](https://react.dev/) | `19.2.4` | Modern component architecture, `useSyncExternalStore`, concurrent rendering |
| **Type System** | [TypeScript](https://www.typescriptlang.org/) | `^5` | Strict typing, path aliases (`@/*`), interface safety |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^4.0.0` | Next-generation engine with `@tailwindcss/postcss` and CSS-first configuration |
| **Typography** | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Variable | Bold, technical, high-contrast monospace-inspired sans-serif font loaded via `next/font/google` |
| **Linting** | [ESLint](https://eslint.org/) | `^9.0.0` | Flat configuration format (`eslint.config.mjs`) with `eslint-config-next` rules |
| **CI/CD** | [GitHub Actions](https://github.com/features/actions) | `v4` / `v5` | Automated build, artifact generation, caching, and GitHub Pages publishing |
| **Hosting** | [GitHub Pages](https://pages.github.com/) | Static | Globally distributed edge CDN for static HTML/CSS/JS bundles |

---

## Prerequisites

Before setting up the project locally, verify that your machine has the following tools installed:

- **Node.js**: `v20.10.0` or higher (Node.js 20 LTS recommended). Check with:
  ```bash
  node --version
  ```
- **Package Manager**: `npm` (v10+), `yarn`, or `pnpm`.
  ```bash
  npm --version
  ```
- **Git**: `2.30+` for version control.
  ```bash
  git --version
  ```

---

## Getting Started

Follow these steps to configure and run the project locally on your machine.

### 1. Clone the Repository

```bash
git clone https://github.com/anhpd912/portfolio.git
cd portfolio
```

### 2. Install Dependencies

Install the project dependencies using `npm` (or your preferred package manager):

```bash
npm install
```

> [!NOTE]
> This project uses React 19 and Tailwind CSS v4. Standard dependencies are resolved cleanly from `package.json` without peer-dependency overrides.

### 3. Configure Environment

In local development, the site runs at the root path (`http://localhost:3000/`), whereas in production on GitHub Pages, it is served under the repository subpath (`/portfolio/`).

The project handles this automatically inside `next.config.ts`:
- When `NODE_ENV=development`, `basePath` is set to an empty string `""`.
- When `NODE_ENV=production`, `basePath` defaults to `/portfolio`.

If you are developing locally, **no `.env` file is required**. However, if you wish to override the public base path for testing, you can create a `.env.local` file:

```bash
# Optional: override public asset base path if needed
NEXT_PUBLIC_BASE_PATH=""
```

### 4. Start Local Development Server

Run the development server with Next.js Fast Refresh:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser. Any edits made to files in `app/`, `components/`, or `lib/` will hot-reload in real time.

### 5. Test Production Build & Static Export

To verify the static output and ensure that all assets, paths, and styles build cleanly without server runtime errors:

```bash
npm run build
```

This compiles the TypeScript code, validates types, evaluates pages, and outputs a purely static distribution folder:

```
./out/
├── _next/
│   └── static/        # Compiled CSS, JS chunks, and optimized fonts
├── cv/                # Static downloadable assets (e.g. PDF CV)
├── images/            # Static image assets
├── favicon-*.svg      # Favicons and web icons
├── index.html         # Pre-rendered HTML for root route (/)
└── 404.html           # Pre-rendered fallback page
```

To preview the generated static export locally, you can serve the `./out` directory with any static server:

```bash
npx serve out
```

Or with Python:

```bash
python -m http.server 3000 --directory out
```

---

## Architecture & Deep Dive

### Directory Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── nextjs.yml           # GitHub Actions CI/CD deployment to GitHub Pages
├── app/
│   ├── globals.css              # Tailwind v4 imports, CSS tokens, @utility rules & keyframes
│   ├── layout.tsx               # Root HTML shell, Space Grotesk font injection, SEO metadata
│   └── page.tsx                 # Home page composing all visual portfolio sections
├── components/
│   ├── sections/
│   │   ├── site-nav.tsx         # Fixed glassmorphism header with smooth-scrolling links
│   │   ├── hero-section.tsx     # Hero banner, status badge, headline, CTA buttons
│   │   ├── hero-profile-card.tsx# Interactive card wrapper with pointer physics integration
│   │   ├── about-section.tsx    # Technical narrative, experience metrics, toolkit pills
│   │   ├── work-section.tsx     # Project section container with GitHub link
│   │   ├── work-stack.tsx       # 3D interactive stacked card carousel with perspective
│   │   ├── process-section.tsx  # 6-step accordion explaining the engineering methodology
│   │   ├── education-section.tsx# Sticky sidebar & chronological timeline of career/education
│   │   └── site-footer.tsx      # Giant typographic background, contact triggers, social links
│   └── ui/
│       ├── button.tsx           # Accessible polymorphic button (primary, ghost, accent variants)
│       ├── icons.tsx            # Inline SVG icons (GitHub, LinkedIn, Mail, Phone, Arrow)
│       └── reveal.tsx           # Viewport intersection wrapper with prefers-reduced-motion check
├── hooks/
│   └── use-draggable-card.ts    # Custom pointer drag physics with damping and spring return
├── lib/
│   ├── about.ts                 # Bio copy and key quantitative metrics (GPA, TOEIC, TOPIK)
│   ├── education.ts             # Chronological milestones, academic awards, and affiliations
│   ├── projects.ts              # Typed project models, repository links, tags, and category info
│   ├── scroll-to-section.ts     # Smooth scrolling helper with fixed header offset compensation
│   └── skills.ts                # Technical toolkit skill inventory and engineering process stages
├── public/
│   ├── cv/
│   │   └── Phan Duc Anh_CV.pdf  # Downloadable PDF resume
│   ├── images/
│   │   ├── me/                  # Profile photography
│   │   └── hangil/              # Project screenshots and thumbnails
│   └── favicon-rainbow-text.svg # High-contrast SVG website favicon
├── eslint.config.mjs            # ESLint 9 Flat Config (Core Web Vitals & TypeScript)
├── next.config.ts               # Next.js static export & subpath configuration
├── package.json                 # Project scripts and dependency declarations
├── postcss.config.mjs           # PostCSS bridge for @tailwindcss/postcss
└── tsconfig.json                # TypeScript compiler configuration with @/* path alias
```

---

### Component & Section Hierarchy

The home page (`app/page.tsx`) acts as an orchestration pipeline, streaming self-contained modular components down the page:

```mermaid
graph TD
    RootLayout["RootLayout (app/layout.tsx)<br/>- Space Grotesk Font<br/>- Global Dark Theme<br/>- SEO Meta & OpenGraph"]
    RootLayout --> Page["Home (app/page.tsx)"]
    
    Page --> Nav["SiteNav (components/sections/site-nav.tsx)<br/>- Fixed Header (h=88px)<br/>- Pulse Status Indicator<br/>- Smooth Scroll Anchors"]
    
    Page --> Main["&lt;main&gt; Container"]
    Main --> Hero["HeroSection<br/>- Big Typography 'SCALABLE SYSTEMS'<br/>- HeroProfileCard (useDraggableCard physics)"]
    Main --> About["AboutSection<br/>- Core Narrative & Highlights<br/>- Quantitative Stats (GPA, TOPIK, TOEIC)<br/>- Toolkit Skill Pills"]
    Main --> Work["WorkSection<br/>- WorkStack 3D Carousel<br/>- Project Metadata & Live/Repo Links"]
    Main --> Process["ProcessSection<br/>- 6-Stage Accordion (Requirements to Deploy)"]
    Main --> Education["EducationSection<br/>- Sticky Sidebar Navigation<br/>- Timeline Node Structure"]
    
    Page --> Footer["SiteFooter<br/>- Direct Mail Trigger<br/>- Social Links & CV Download<br/>- Large Typographic Watermark"]
```

---

### Static Export & Runtime Lifecycle

Next.js 16 is configured in static export mode (`output: "export"`). The build and browser runtime flow follows this sequence:

```
[Developer: npm run build]
       │
       ▼
Next.js Compiler (Turbopack / SWC)
       │
       ├── Pre-renders `app/page.tsx` into static HTML (`./out/index.html`)
       ├── Injects inline CSS variables and loads optimized Space Grotesk WOFF2
       └── Outputs static JS bundles containing React 19 runtime
       │
       ▼
[Client: Browser loads https://anhpd912.github.io/portfolio/]
       │
       ├── Browser downloads initial pre-rendered HTML (Instant Paint)
       ├── Loads compiled CSS (`app/globals.css` tokens and utilities)
       ├── React 19 hydrates interactive client islands:
       │    ├── `SiteNav`: attaches smooth-scroll click handlers
       │    ├── `HeroProfileCard`: hooks into pointer-capture drag state
       │    ├── `Reveal`: initializes IntersectionObserver for view triggers
       │    ├── `WorkStack`: mounts 3D carousel state
       │    └── `ProcessSection`: enables interactive accordion expands
       └── Background sections use `content-visibility: auto` to defer layout work
```

---

### Design Token System & Tailwind CSS v4

This project utilizes **Tailwind CSS v4** featuring `@tailwindcss/postcss`. Unlike legacy Tailwind setups, there is no `tailwind.config.js`. Design tokens are declared natively in `app/globals.css` using standard CSS variables and registered into the Tailwind theme engine via `@theme inline`.

#### 1. Color Palette

```css
:root {
  /* Surfaces */
  --color-surface-base: #0d1116;       /* Deep obsidian dark background */
  --color-surface-panel: #14181f;      /* Elevated card & panel surface */
  --color-surface-raised: rgba(255, 255, 255, 0.05);

  /* Typography */
  --color-text-primary: #ffffff;       /* Pure white headers & high-emphasis text */
  --color-text-secondary: #9ca3af;     /* Neutral gray for body copy */
  --color-text-muted: #4b5563;         /* Subtle labels and watermarks */

  /* Borders & Highlights */
  --color-border-subtle: rgba(255, 255, 255, 0.1);

  /* Brand Accents */
  --color-accent-a: #00df8f;           /* Neon emerald green */
  --color-accent-b: #00b373;           /* Darker emerald for gradient transitions */
}
```

#### 2. Custom Utility Rules

Defined directly in `app/globals.css` with `@utility`:

- **`lazy-section`**:
  ```css
  @utility lazy-section {
    content-visibility: auto;
    contain-intrinsic-size: auto 800px;
  }
  ```
  Instructs the browser rendering engine to skip layout and painting for offscreen sections until the user scrolls near them, dramatically boosting initial load and scrolling frame rates.
- **`gradient-text`**: Clips a linear gradient of `--color-accent-a` to `--color-accent-b` to the text fill.
- **`stroke-text`**: Outlines text characters using `-webkit-text-stroke: 2px var(--color-accent-a)` with transparent fill for brutalist headings.
- **`grid-bg`**: Generates a subtle 40px × 40px grid pattern overlay using transparent linear gradients.

---

### Interactive Hooks & Engineering Mechanics

#### 1. Pointer Drag Physics (`hooks/use-draggable-card.ts`)
The hero profile card (`HeroProfileCard`) provides a tactile, physics-based interaction:
- **Pointer Capture**: Calls `e.currentTarget.setPointerCapture(e.pointerId)` on `pointerdown` so tracking continues even if the cursor moves outside the element boundary.
- **Velocity Damping**: Multiplies pointer displacement by `DAMPING = 0.85` to simulate physical drag friction.
- **Spring-back Release**: On `pointerup` or `pointercancel`, sets position back to `{x: 0, y: 0}` and applies a snappy cubic-bezier transition:
  ```ts
  transition: dragging ? "none" : "transform .6s cubic-bezier(0.2, 1.4, 0.3, 1)"
  ```

#### 2. Viewport Reveal & Accessibility (`components/ui/reveal.tsx`)
- Uses `IntersectionObserver` with a `-100px` root margin to trigger subtle upward fade-in transitions when elements enter the viewport.
- **Motion Accessibility**: Adheres strictly to WCAG 2.2 criteria. Subscribes to `(prefers-reduced-motion: reduce)` using React 19's `useSyncExternalStore`. When reduced motion is preferred by the operating system, all transform transitions are bypassed immediately without layout shifts.

#### 3. 3D Project Stack Deck (`components/sections/work-stack.tsx`)
- Calculates card positions relative to active index: `diff = (i - active + n) % n`.
- Transforms inactive cards in 3D space:
  ```ts
  transform: `translateY(${diff * 35}px) scale(${1 - diff * 0.05}) rotateX(${diff * 2}deg)`
  ```
- Creates physical card depth with dynamic stacking order (`zIndex: n - diff`) and smooth 700ms interpolation.

#### 4. Offset Smooth Scrolling (`lib/scroll-to-section.ts`)
- Navigating to on-page anchors (`#about`, `#work`, `#contact`) accounts for the fixed 88px glassmorphism header:
  ```ts
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
  window.scrollTo({ top, behavior: "smooth" });
  ```

---

### Data Model & Content Schema

All portfolio data is decoupled from presentation components and typed in `lib/`:

- **Projects (`lib/projects.ts`)**:
  ```ts
  export type Project = {
    id: string;
    title: string;
    category: string;
    letter: string;           // Monogram watermark
    gradient: string;         // 3D card background gradient
    description: string;
    role?: string;
    period?: string;
    highlights?: string[];
    tech: string[];
    href?: string;            // Live demo URL
    repo?: string;            // GitHub repository URL
    accent?: "yellow" | "blue" | "orange" | "red" | "green" | "raised";
  };
  ```
  Contains detailed documentation for:
  - **Starlink Platform (Viettel Telecom)**: Enterprise integration adapter interfacing with Starlink API V2 via OAuth2 (250 req/min rate limit, Resilience4j) and high-availability Apache CXF SOAP server for Viettel BSS channels with Kafka & Redis sync.
  - **Counter & Kiosk System (Viettel Telecom)**: Telecom microservices backend acting as a Façade / Anti-Corruption Layer (ACL), atomic Redis CAS buffering, STOMP over WebSocket with Redis Broker, MinIO object storage, and ELK distributed tracing.
  - **SatoriNihongo**: 13-module Spring Boot backend with hybrid RAG (dense HNSW + sparse pg_trgm fused via RRF), Google Document AI OCR, and Azure Speech pronunciation evaluation.
  - **Cognitive Lab**: Solo RAG system with MinIO chunked storage, RabbitMQ message queues, Apache Tika extraction, pgvector cosine similarity, and live SSE quiz streaming.
  - **Portfolio v1**: This Next.js 16 neobrutalist portfolio.

- **Skills & Process (`lib/skills.ts`)**:
  - `TOOLKIT_SKILLS`: Array of 20+ backend and cloud technologies (Java 21, Spring Boot 3, Spring Cloud, Apache Kafka, Redis Sentinel, Kubernetes, MariaDB Partitioning, PostgreSQL pgvector, Liquibase, Resilience4j, etc.).
  - `PROCESS_STEPS`: 6-stage engineering breakdown (Requirements, Architecture, API Design, Implementation, Testing & Observability, Deployment).

- **Career & Education (`lib/education.ts` & `lib/about.ts`)**:
  - `TIMELINE`:
    - **Viettel Telecom** (08/2026 – Present): Backend & Systems Integration Engineer developing Starlink BSS integration gateways and Counter Verification Kiosk systems.
    - **FPT Software** (11/2025 – 07/2026): Korean Software Engineer (Fresher Program) & FPT Software Academy Scholarship recipient (04/2025).
    - **FPT University Ha Noi** (2022 – 2026): B.S. in Software Engineering (GPA 3.5 / 4.0, Korean SE specialization, active in JS Club Expertise Department).
    - **THPT Nam Duyên Hà** (2019 – 2022): Third Prize, Thái Bình Provincial Physics Olympiad (2022).
  - `STATS`: Quantitative metrics including TOEIC 750 (L&R), TOPIK Level 5 Korean (Score: 201), and Viettel Telecom BSS & Gateways experience.

---

## Path Routing & GitHub Pages Configuration

### The Subpath Problem (`/portfolio/`)

By default, GitHub Pages serves personal/organization project sites from a subpath corresponding to the repository name:
```
https://<username>.github.io/<repository-name>/
https://anhpd912.github.io/portfolio/
```

If an application requests assets using root-relative paths like `/images/me.jpg` or `/_next/static/...`, the browser looks for `https://anhpd912.github.io/images/me.jpg`, resulting in **404 Not Found** errors for images, scripts, and CSS.

### How `next.config.ts` Solves It

The configuration in `next.config.ts` dynamically handles local versus production routing:

```ts
import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repo = "portfolio";
const basePath = isProd ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",                    // Compiles to purely static HTML/CSS/JS in ./out
  images: { unoptimized: true },       // Disables server-side Node.js image optimization
  basePath,                            // Prefixes Next.js routes and internal bundles
  assetPrefix: isProd ? `/${repo}/` : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,   // Exposes path prefix to client-side components
  },
};

export default nextConfig;
```

#### Rule for Static Files in Components
Because standard HTML `<img>` tags and raw download links do not automatically rewrite paths during static export, components prefix public assets with `NEXT_PUBLIC_BASE_PATH`:

```tsx
const IMG_SRC = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/me/me.jpg`;
const CV_HREF = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv/${encodeURIComponent("Phan Duc Anh_CV.pdf")}`;
```

### Switching to a Custom Domain

If you configure a custom domain (e.g., `https://anhpd.dev` or `https://pdanh.site`):
1. In `next.config.ts`, change `basePath` and `assetPrefix` to an empty string `""` in production:
   ```ts
   const basePath = "";
   ```
2. Add your `CNAME` file inside the `public/` directory with your domain name.
3. Commit and push to `master`.

---

## Available Scripts

All scripts can be executed using `npm run <command>`:

| Command | Description | Example Use Case |
| :--- | :--- | :--- |
| `npm run dev` | Starts the Next.js development server at `http://localhost:3000` with Fast Refresh | Everyday local development and component editing |
| `npm run build` | Compiles TypeScript, runs Next.js static build, and exports static assets to `./out` | Pre-deployment verification or generating production bundles |
| `npm run start` | Attempts to start a Next.js production server (requires standard Node.js server build) | Local production server simulation |
| `npm run lint` | Runs ESLint 9 using flat config (`eslint.config.mjs`) | Code style enforcement and syntax checking |
| `npx serve out` | Serves the generated static export folder on a local HTTP port | Verifying the exact static bundle that GitHub Pages will serve |

---

## Code Quality & Linting

The repository enforces strict code quality and formatting via ESLint 9:

- **Flat Config (`eslint.config.mjs`)**: Leverages `defineConfig` importing `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- **Global Ignores**: Configured to ignore build artifacts (`.next/**`, `out/**`, `build/**`, and `next-env.d.ts`).

To execute linting:

```bash
npm run lint
```

---

## Production Deployment

### Automated Deployment: GitHub Pages (CI/CD)

The repository includes a production-ready GitHub Actions workflow in `.github/workflows/nextjs.yml`.

#### How the Pipeline Operates:
1. **Trigger**: Executes automatically on any `push` to the `master` branch or via manual trigger (`workflow_dispatch`).
2. **Concurrency**: Locked to the `pages` concurrency group with `cancel-in-progress: false` to ensure completed deployments are never corrupted.
3. **Package Manager Detection**: Identifies whether `package-lock.json` or `yarn.lock` is present and runs the appropriate clean install (`npm ci` or `yarn install`).
4. **Caching**: Restores `.next/cache` between runs based on hash fingerprints of source files and package manifests.
5. **Static Export**: Executes `next build`, producing the static `./out` folder.
6. **Artifact Upload & Deployment**: Uses `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v5` to deploy the artifact directly to the GitHub Pages environment.

#### Enabling GitHub Pages in Your Repository:
If setting up a fork or a fresh repository:
1. Go to your repository on GitHub.
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. Push a commit to `master`—the pipeline will trigger and deploy your site automatically.

---

### Alternative: Deploying to Vercel

Because this is a standard Next.js application, it can be deployed to [Vercel](https://vercel.com/) with zero configuration:

1. Import your GitHub repository into the Vercel dashboard.
2. In the project settings, set `basePath` in `next.config.ts` to `""` (since Vercel serves applications from the root domain).
3. Click **Deploy**. Vercel will automatically detect Next.js and handle builds.

---

### Alternative: Containerized Deployment (Docker + Nginx)

To package and deploy the static site in a lightweight container (e.g., for AWS ECS, Google Cloud Run, Kubernetes, or a VPS):

Create a `Dockerfile` in the root:

```dockerfile
# Stage 1: Build the static export
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ENV NODE_ENV=production
RUN npm run build

# Stage 2: Serve via Nginx
FROM nginx:alpine
COPY --from=builder /app/out /usr/share/nginx/html
COPY <<EOF /etc/nginx/conf.d/default.conf
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files \$uri \$uri.html \$uri/ /index.html =404;
    }
}
EOF
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run the container:

```bash
docker build -t anhpd-portfolio .
docker run -p 8080:80 anhpd-portfolio
```

Visit `http://localhost:8080` in your browser.

---

## Troubleshooting & FAQ

### 1. Images or Assets Return 404 on GitHub Pages
- **Cause**: Assets in `public/` are being referenced using root `/` paths instead of accounting for the `/portfolio` repository subpath.
- **Solution**: Always wrap static image paths or document downloads with `process.env.NEXT_PUBLIC_BASE_PATH`:
  ```tsx
  const src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/my-image.png`;
  ```

### 2. Next.js 16 Warnings / API Changes
- **Cause**: Next.js 16 introduces breaking changes to internal configurations, routing rules, and font optimization parameters compared to older versions.
- **Solution**: Refer to documentation inside `node_modules/next/dist/docs/`. Do not use deprecated Pages Router conventions or outdated runtime flags.

### 3. Draggable Card Sticks or Cursor Loses Focus
- **Cause**: Pointer events lose capture when moving rapidly across the window.
- **Solution**: Ensure `e.currentTarget.setPointerCapture(e.pointerId)` is present in the `onPointerDown` handler (see `hooks/use-draggable-card.ts`). This guarantees that pointer movement events continue firing on the element regardless of mouse position.

### 4. Styles Missing or Uncompiled Tailwind Classes
- **Cause**: Tailwind CSS v4 uses `@import "tailwindcss";` and `@tailwindcss/postcss`.
- **Solution**: Do not create a legacy `tailwind.config.js`. Define any new theme tokens inside `app/globals.css` using CSS custom properties and `@theme inline` or `@utility`.

---

## Author & Contact

**Phan Đức Anh**
- **Role**: Java Back-end Developer
- **Location**: Tu Liem · Ha Noi, Vietnam
- **Specialization**: Spring Boot, Spring Cloud, Apache Kafka, Redis Sentinel, Kubernetes, MariaDB Partitioning, PostgreSQL / pgvector, High-throughput Gateways, Telecom BSS Integration
- **Email**: [pdanh.work@gmail.com](mailto:pdanh.work@gmail.com)
- **Phone**: `+84 867 806 182`
- **GitHub**: [github.com/anhpd912](https://github.com/anhpd912)
- **LinkedIn**: [linkedin.com/in/anhpd9](https://linkedin.com/in/anhpd9/)
- **Resume**: [Download CV (PDF)](https://anhpd912.github.io/portfolio/cv/Phan_Duc_Anh_CV.pdf)

---

## License

This project is open-source and available under the [MIT License](LICENSE).
Feel free to use the structure and styling ideas for your own portfolio.
