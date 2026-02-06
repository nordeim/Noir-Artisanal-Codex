# ✦ L'Artisan Baking Atelier

<div align="center">

![L'Artisan Banner](https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&h=400&fit=crop&crop=center&q=80)

### **The Artisan's Codex** — Where Centuries of Baking Wisdom Meet Digital Excellence

[![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.17-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A Singapore-based e-commerce platform for artisan baking education, featuring the "Noir Artisanal Codex" design system — a dark, cinematic, and unforgettable aesthetic experience.**

[Live Demo](#) · [View Design System](#design-system) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Design Philosophy](#-design-philosophy)
- [Features](#-features)
- [Quick Start](#-quick-start)
- [Architecture](#-architecture)
- [User Interaction Flow](#-user-interaction-flow)
- [Application Logic Flow](#-application-logic-flow)
- [Design System](#-design-system)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License & Acknowledgments](#-license--acknowledgments)

---

## 🎯 Overview

L'Artisan Baking Atelier is a premium digital education platform that transforms home bakers into artisans. This repository contains the frontend implementation featuring a meticulously crafted "Noir Artisanal Codex" aesthetic — a bold departure from generic e-commerce templates.

### What Makes This Project Unique?

| Aspect | Traditional Approach | Our Approach |
|--------|---------------------|--------------|
| **Color Palette** | Light backgrounds, muted tones | Deeper void (#090807) with heritage accents |
| **Typography** | Inter, Roboto, system fonts | Bodoni Moda + Instrument Sans pairing |
| **Visual Language** | Card grids, standard heroes | Cinematic reveals, manuscript aesthetics |
| **Interactions** | Basic hover states | Physics-driven flour dynamics, concentric rings |
| **Cultural Context** | Generic global | Singapore-rooted with 7° Peranakan roof lines |

### Key Differentiators

- 🌑 **Noir Codex Aesthetic** — Deepest void (#090807) canvas with Nanyang heritage paper textures and molten gold illuminations.
- 🎭 **Cinematic Experience** — Every scroll reveals content like turning manuscript pages with 7° diagonal section dividers.
- 🔮 **Heritage Flour Particles** — Physics-based flour dynamics that repel from the cursor and accumulate at boundaries.
- 🏛️ **Peranakan Geometry** — Cultural nod to Singapore through algorithmic SVG corner flourishes and tile-inspired patterns.
- ⚡ **Zero JS Animation Libraries** — Pure CSS and Canvas animations for 60fps performance and minimal bundle size.

---

## 🎨 Design Philosophy

This project embodies the **"Anti-Generic"** design pledge, rejecting:

- ❌ Safe template aesthetics and "AI slop"
- ❌ Overused font families (Inter, Roboto, Arial)
- ❌ Purple-gradient-on-white clichés
- ❌ Predictable card grids and hero sections

**Instead, we embrace:**

- ✅ **Intentional Minimalism** where whitespace is a structural element.
- ✅ **Asymmetry** and 7° diagonal flow inspired by Peranakan architecture.
- ✅ **Tactile Typography** featuring letterpress impression effects.
- ✅ **Cultural Authenticity** rooted in Singapore's Nanyang and Peranakan heritage.

---

## ✨ Features

### Visual Features

- **Triple-Layer Background** — Paper texture + Animated Peranakan patterns + Volumetric light rays.
- **Scroll-Triggered Reveals** — Cinematic entry animations using `IntersectionObserver`.
- **Heritage Particle System** — 30+ interactive flour particles with cursor repulsion.
- **Concentric Ring Effects** — Animated rings around mentor portraits that respond to hover.
- **Floating Quote Marks** — Manuscript-inspired SVG quotes for student testimonials.
- **Corner Flourishes** — Context-aware Peranakan geometric decorations.

### Technical Features

- **Tailwind CSS v4** — CSS-first architecture utilizing the `@theme` directive.
- **React 19** — Latest React features with full Concurrent Mode compatibility.
- **TypeScript Strict Mode** — 100% type safety across components and hooks.
- **Single-File Build** — Entire application bundled into one portable HTML file.
- **Scroll Spy Navigation** — Active link highlighting and glass-morphism header transitions.

### UX Features

- **WCAG Accessibility** — Semantic HTML, proper heading hierarchy, focus states
- **Optimized Performance** — CSS-only animations, passive scroll listeners
- **Form State Management** — Loading, success, and error states for newsletter
- **Smooth Scroll Navigation** — Native CSS scroll-behavior with 80px offset

---

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:

- **Node.js** >= 20.0.0
- **npm** >= 10.0.0

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/lartisan-baking-atelier.git

# 2. Navigate to project directory
cd lartisan-baking-atelier

# 3. Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

### Production Build

```bash
# Build optimized single-file bundle
npm run build
```

---

## 🏗️ Architecture

### File Hierarchy

```
lartisan-baking-atelier/
├── 📁 src/
│   ├── 📁 components/           # UI Components
│   ├── 📁 hooks/                # Custom React Hooks
│   ├── 📁 utils/                # Utility functions
│   ├── 📄 App.tsx               # Main assembly
│   ├── 📄 index.css             # Design system (Tailwind v4)
│   └── 📄 main.tsx              # Entry point
│
├── 📄 Project_Architecture_Document.md # Deep technical handbook
├── 📄 vite.config.ts            # Build configuration
└── 📄 README.md                 # You are here
```

### Key Files Explained

| File | Purpose | Key Contents |
|------|---------|--------------|
| `src/App.tsx` | Main application component | Composition of all sections and global overlays (Grain). |
| `src/index.css` | Design system foundation | Color tokens via `@theme`, heritage background layers, and typography effects. |
| `src/hooks/useHeritageParticles.ts` | Physics Engine | Manages the flour particle simulation and cursor repulsion. |
| `src/components/Navigation.tsx` | Navigation Logic | Handles scroll spy, active highlighting, and mobile menu overlay. |


---

## 🔄 User Interaction Flow

The following diagram illustrates how users navigate and interact with the platform:

```mermaid
flowchart TD
    subgraph Entry["🚀 ENTRY POINT"]
        A[User Lands on Homepage]
    end

    subgraph Hero["🎬 HERO SECTION"]
        B[View Hero Animation]
        B --> C{Choose Action}
        C -->|"Explore Courses"| D[Scroll to Courses]
        C -->|"Download Syllabus"| E[Jump to Newsletter]
        C -->|"Scroll Down"| F[Continue Discovery]
    end

    subgraph Navigation["📍 NAVIGATION"]
        G[Sticky Nav Appears on Scroll]
        G --> H{Select Section}
        H --> I[Courses]
        H --> J[Mentors]
        H --> K[Testimonials]
        H --> L[Codex/Newsletter]
        H --> M["Begin Journey" CTA]
    end

    subgraph Courses["📚 COURSES SECTION"]
        I --> N[View 3 Course Cards]
        N --> O{Interact with Card}
        O -->|Hover| P[See Lift Effect + Glow]
        O -->|Click Syllabus| Q[Open Course Detail*]
    end

    subgraph Mentors["👨‍🍳 MENTORS SECTION"]
        J --> R[View 3 Mentor Profiles]
        R --> S[See Ring Animation on Hover]
    end

    subgraph Testimonials["💬 TESTIMONIALS SECTION"]
        K --> T[Read Student Stories]
        T --> U[Build Trust/Social Proof]
    end

    subgraph Newsletter["📧 NEWSLETTER SECTION"]
        L --> V[View Free Guide Offer]
        E --> V
        M --> V
        V --> W[Enter Email]
        W --> X{Submit Form}
        X -->|Loading| Y[Show Loading State]
        Y --> Z{Success?}
        Z -->|Yes| AA[Show Success Message]
        Z -->|No| AB[Show Error State]
    end

    subgraph Footer["🔗 FOOTER"]
        AC[Browse Footer Links]
        AC --> AD[Explore: Courses, Mentors, etc.]
        AC --> AE[Company: About, Careers, etc.]
        AC --> AF[Connect: Social Media Links]
    end

    A --> B
    F --> G
    D --> I
    U --> L
    AA --> AC

    style A fill:#C9A962,color:#090807
    style AA fill:#4ade80,color:#090807
    style AB fill:#ef4444,color:#ffffff
    style Hero fill:#121110,stroke:#C9A962
    style Courses fill:#121110,stroke:#C9A962
    style Newsletter fill:#121110,stroke:#C9A962
```

### User Journey Stages

| Stage | Goal | Key Actions | Success Metric |
|-------|------|-------------|----------------|
| **Awareness** | Capture attention | Animated hero, striking visuals | Time on page > 30s |
| **Interest** | Showcase value | Course cards, mentor profiles | Scroll depth > 60% |
| **Desire** | Build trust | Testimonials, accolades | Engagement with newsletter |
| **Action** | Convert visitor | Email capture form | Form submission |

---

## ⚙️ Application Logic Flow

The following sequence diagram illustrates the technical flow of data and events:

```mermaid
sequenceDiagram
    autonumber
    participant User
    participant Browser
    participant App
    participant Hooks
    participant DOM
    participant CSS

    %% Initialization Phase
    rect rgb(20, 20, 20)
        Note over Browser,CSS: 🚀 INITIALIZATION PHASE
        Browser->>App: Load bundle (single HTML file)
        App->>CSS: Apply @theme variables
        CSS->>DOM: Inject grain overlay, golden glow
        App->>Hooks: Initialize useNavScroll()
        Hooks->>Browser: Attach scroll listener (passive)
        App->>DOM: Render all sections (hidden state)
    end

    %% Hero Animation Phase
    rect rgb(30, 25, 15)
        Note over User,CSS: 🎬 HERO ANIMATION PHASE
        Browser->>CSS: Trigger fadeInUp keyframes
        CSS->>DOM: Animate title (delay: 200ms)
        CSS->>DOM: Animate subtitle (delay: 400ms)
        CSS->>DOM: Animate CTAs (delay: 600ms)
        CSS->>DOM: Animate particles (float keyframe)
    end

    %% Scroll Interaction Phase
    rect rgb(20, 20, 20)
        Note over User,CSS: 📜 SCROLL DETECTION PHASE
        User->>Browser: Scrolls page
        Browser->>Hooks: useNavScroll detects Y > 80
        Hooks->>App: setScrolled(true)
        App->>DOM: Add glass-dark class to nav
        CSS->>DOM: Apply backdrop-blur, padding change
    end

    %% Section Reveal Phase
    rect rgb(30, 25, 15)
        Note over User,CSS: 👁️ INTERSECTION OBSERVER PHASE
        User->>Browser: Scrolls to Courses section
        Browser->>Hooks: useScrollAnimation triggers
        Hooks->>DOM: Check if element isIntersecting
        DOM-->>Hooks: Entry intersecting (threshold: 0.15)
        Hooks->>App: setIsVisible(true)
        App->>CSS: Apply translate-y-0, opacity-1
        CSS->>DOM: Animate cards with stagger delays
        Hooks->>Hooks: observer.disconnect()
    end

    %% Card Interaction Phase
    rect rgb(20, 20, 20)
        Note over User,CSS: 🃏 CARD HOVER PHASE
        User->>DOM: Hover on course card
        CSS->>DOM: Apply card-hover-lift
        DOM->>CSS: translateY(-12px), scale(1.02)
        DOM->>CSS: box-shadow with gold glow
        CSS->>DOM: CornerFlourish opacity increase
        User->>DOM: Mouse leave
        CSS->>DOM: Transition back (500ms ease)
    end

    %% Form Submission Phase
    rect rgb(30, 25, 15)
        Note over User,CSS: 📧 FORM SUBMISSION PHASE
        User->>DOM: Enter email, click submit
        DOM->>App: handleSubmit(event)
        App->>App: setIsSubmitting(true)
        App->>DOM: Disable button, show "Sending..."
        App->>App: setTimeout (simulate API)
        App->>App: setIsSubmitting(false)
        App->>App: setIsSubmitted(true)
        App->>DOM: Show success message
    end

    %% Mobile Menu Phase
    rect rgb(20, 20, 20)
        Note over User,CSS: 📱 MOBILE MENU PHASE
        User->>DOM: Click hamburger icon
        DOM->>App: setMobileMenuOpen(true)
        App->>DOM: Render mobile menu dropdown
        User->>DOM: Click nav link
        DOM->>App: setMobileMenuOpen(false)
        Browser->>DOM: Smooth scroll to section
    end
```

### State Management Overview

| State | Hook/Location | Purpose | Trigger |
|-------|---------------|---------|---------|
| `scrolled` | `useNavScroll()` | Toggle nav glass effect | `window.scrollY > 80` |
| `isVisible` | `useScrollAnimation()` | Trigger reveal animations | IntersectionObserver |
| `mobileMenuOpen` | `Navigation` | Toggle mobile menu | Hamburger click |
| `email` | `Newsletter` | Form input value | User typing |
| `isSubmitting` | `Newsletter` | Loading state | Form submit |
| `isSubmitted` | `Newsletter` | Success state | API response |

### Custom Hooks Deep Dive

#### `useScrollAnimation()`

```typescript
function useScrollAnimation() {
  // Creates IntersectionObserver with:
  // - threshold: 0.15 (15% visibility triggers)
  // - rootMargin: '0px 0px -50px 0px' (offset from bottom)
  // - Disconnects after first intersection (performance)
  return { ref, isVisible };
}
```

#### `useNavScroll()`

```typescript
function useNavScroll() {
  // Attaches passive scroll listener
  // Updates state when scrollY crosses 80px threshold
  // Passive flag ensures smooth scrolling performance
  return scrolled;
}
```

---

## 🎨 Design System

### Color Palette

The "Noir Artisanal Codex" palette creates a dark, luxurious atmosphere with gold illuminations:

```css
/* Dark Foundation */
--color-codex-void: #090807;      /* Deepest black - primary background */
--color-codex-charcoal: #121110;  /* Card backgrounds */
--color-codex-slate: #1A1815;     /* Elevated surfaces */
--color-codex-ash: #252320;       /* Borders, dividers */
--color-codex-smoke: #363430;     /* Subtle borders */

/* Neutral Tones */
--color-codex-mist: #63605A;      /* Tertiary text */
--color-codex-silver: #918E85;    /* Secondary text */
--color-codex-cream: #F8F5ED;     /* Primary text, warm white */

/* Accent Colors */
--color-codex-gold: #C9A962;      /* Primary accent */
--color-codex-gold-light: #E8D5A3;/* Hover states, gradients */
--color-codex-amber: #B8860B;     /* Gradient endpoint */
--color-codex-terracotta: #C67D5E;/* Heritage accent */
--color-codex-rust: #8B4513;      /* Heritage accent */
```

### Typography

| Usage | Font | Weight | Size | Tracking |
|-------|------|--------|------|----------|
| **Display/Headings** | Bodoni Moda | 600-700 | 3rem - 9rem | -0.02em (tight) |
| **Body Text** | Instrument Sans | 400-500 | 1rem - 1.25rem | 0 (normal) |
| **Labels/Caps** | Instrument Sans | 500-600 | 0.875rem | 0.1em - 0.3em (wide) |
| **Buttons** | Instrument Sans | 600 | 0.875rem | 0.1em |

### Animation Timing

```css
/* Motion Curves */
--ease-codex-smooth: cubic-bezier(0.16, 1, 0.3, 1);    /* General transitions */
--ease-codex-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55); /* Playful bounces */
--ease-codex-dramatic: cubic-bezier(0.19, 1, 0.22, 1); /* Reveal animations */
```

| Animation | Duration | Easing | Use Case |
|-----------|----------|--------|----------|
| `fadeInUp` | 800ms | dramatic | Section reveals |
| `fadeInDown` | 800ms | dramatic | Header elements |
| `float` | 6s | ease-in-out | Particles (infinite) |
| `pulse-gold` | 3s | ease-in-out | Logo dot (infinite) |
| `card-hover` | 500ms | smooth | Card interactions |

### Spacing Scale

```css
--spacing-codex-xs: 0.5rem;   /* 8px - Tight gaps */
--spacing-codex-sm: 1rem;     /* 16px - Component padding */
--spacing-codex-md: 2rem;     /* 32px - Section gaps */
--spacing-codex-lg: 4rem;     /* 64px - Section padding */
--spacing-codex-xl: 8rem;     /* 128px - Major sections */
--spacing-codex-2xl: 12rem;   /* 192px - Hero spacing */
```

---

## 🚢 Deployment

### Build Output

This project uses `vite-plugin-singlefile` to bundle everything into a single `dist/index.html` file, making deployment trivial.

```bash
npm run build
# Output: dist/index.html (self-contained)
```

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# For production
vercel --prod
```

**Configuration (vercel.json):**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# For production
netlify deploy --prod
```

**Configuration (netlify.toml):**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: GitHub Pages

```bash
# Add deploy script to package.json
# "deploy": "npm run build && gh-pages -d dist"

npm install --save-dev gh-pages
npm run deploy
```

### Option 4: Docker

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build and run
docker build -t lartisan .
docker run -p 8080:80 lartisan
```

### Environment Variables

This project currently has no environment variables. For future extensions:

| Variable | Purpose | Required |
|----------|---------|----------|
| `VITE_API_URL` | Backend API endpoint | No |
| `VITE_GA_ID` | Google Analytics ID | No |
| `VITE_STRIPE_KEY` | Payment processing | No |

---

## 🤝 Contributing

We welcome contributions that align with our design philosophy. Please follow these guidelines:

### Code Standards

- **TypeScript**: Strict mode enabled, no `any` types
- **Components**: Functional components with hooks
- **Styling**: Tailwind CSS utilities, CSS variables for theming
- **Naming**: PascalCase for components, camelCase for functions/variables
- **Comments**: Explain "why", not "what"

### Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run build to verify (`npm run build`)
5. Commit with descriptive message
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open Pull Request

### Design Contribution Guidelines

Before proposing visual changes, ensure they:

- [ ] Align with the "Noir Artisanal Codex" aesthetic
- [ ] Maintain the anti-generic design pledge
- [ ] Include proper accessibility considerations
- [ ] Use existing color tokens and typography scale
- [ ] Follow the established animation timing

---

## 📄 License & Acknowledgments

### License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Typography

- **Bodoni Moda** — Google Fonts ([License](https://fonts.google.com/specimen/Bodoni+Moda))
- **Instrument Sans** — Google Fonts ([License](https://fonts.google.com/specimen/Instrument+Sans))

### Photography

All images sourced from [Unsplash](https://unsplash.com/) under the Unsplash License:

- Hero bread image by [Wesual Click](https://unsplash.com/@wesual)
- Course images by various Unsplash photographers
- Mentor portraits are placeholder images

### Inspiration

- The tactile warmth of centuries-old recipe manuscripts
- Peranakan tile geometry from Singapore's heritage shophouses
- Cinematic dark aesthetics of luxury brand experiences
- The philosophy of "Intentional Minimalism"

---

<div align="center">

**Crafted with ◆ in Singapore**

*Elevating home baking to professional excellence through digital education.*

[↑ Back to Top](#-lartisan-baking-atelier)

</div>

