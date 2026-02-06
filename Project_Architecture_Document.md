# 🌑 Project Architecture Document: L'Artisan Baking Atelier

**Version:** 1.0.0  
**Last Updated:** February 6, 2026  
**Status:** Phase 4 Complete (Deployment Ready)

---

## 1. 📋 Executive Summary

**L'Artisan Baking Atelier** is a high-end, cinematic e-commerce platform for artisan baking education. The project implements the **"Noir Artisanal Codex"** aesthetic—a design system grounded in "Anti-Generic" principles, blending deep void aesthetics with Singaporean Peranakan heritage geometry and physics-based interactions.

### Core Design Philosophy
*   **Atmosphere:** "Nuit Éternelle" (Eternal Night) — Deep void (`#090807`) with molten gold accents.
*   **Cultural Anchor:** Peranakan heritage patterns, 7° diagonal architectural lines (shophouse roofs), and Nanyang paper textures.
*   **Interaction:** Physics-driven (flour particles), cinematic reveals, and tactile micro-interactions (letterpress effects).
*   **Tech Strategy:** Zero-bloat, CSS-first architecture using Tailwind v4 and React 19.

---

## 2. 🏗️ Tech Stack & Configuration

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Core** | React | 19.2.3 | UI Library (Functional Components, Hooks) |
| **Language** | TypeScript | 5.9.3 | Static Typing (Strict Mode) |
| **Styling** | Tailwind CSS | 4.1.17 | CSS-First Styling, `@theme` configuration |
| **Build Tool** | Vite | 7.2.4 | Bundling, HMR, `vite-plugin-singlefile` |
| **Utils** | clsx + tailwind-merge | 2.1+ | Conditional class merging (`cn` utility) |
| **Animation** | CSS + Canvas API | N/A | Hardware-accelerated transitions, Particle physics |

---

## 3. 📂 File Hierarchy & Architecture

The project follows a **Feature-Driven Component Architecture**, flattening complexity by grouping logical units (Sections) while sharing atomic UI elements.

```
/home/project/LArtisan_Baking_Atelier/
├── src/
│   ├── assets/                 # Static assets (images, fonts)
│   ├── components/             # React Components (Atomic & Molecular)
│   │   ├── ConcentricRings.tsx # [Atomic] Animated mentor rings
│   │   ├── CornerFlourish.tsx  # [Atomic] Peranakan decorative SVG
│   │   ├── FloatingQuoteMark.tsx # [Atomic] Testimonial decor
│   │   ├── GrainOverlay.tsx    # [Atomic] Global atmospheric noise
│   │   ├── ScrollToTopButton.tsx # [Atomic] Navigation helper
│   │   ├── SectionDivider.tsx  # [Atomic] 7° diagonal divider
│   │   ├── SectionHeader.tsx   # [Molecule] Reusable cinematic headers
│   │   ├── CourseCard.tsx      # [Molecule] Course display card
│   │   ├── MentorCard.tsx      # [Molecule] Mentor profile card
│   │   ├── TestimonialCard.tsx # [Molecule] Social proof card
│   │   ├── Navigation.tsx      # [Organism] Scroll-spy header
│   │   ├── Footer.tsx          # [Organism] Heritage 4-column footer
│   │   ├── HeroSection.tsx     # [Template] Particle-enhanced hero
│   │   ├── CoursesSection.tsx  # [Template] Course grid
│   │   ├── MentorsSection.tsx  # [Template] Mentor grid
│   │   ├── TestimonialsSection.tsx # [Template] Review grid
│   │   └── NewsletterSection.tsx   # [Template] Form with state
│   ├── hooks/                  # Custom React Hooks
│   │   ├── useHeritageParticles.ts # Canvas physics engine
│   │   ├── useScrollAnimation.ts   # IntersectionObserver logic
│   │   └── useTheme.ts             # Theme management (Light/Dark)
│   ├── utils/
│   │   └── cn.ts               # Class merging utility
│   ├── App.tsx                 # Application Root (Layout & Composition)
│   ├── main.tsx                # Entry Point (DOM Rendering)
│   └── index.css               # Design System (Tailwind @theme layer)
├── index.html                  # HTML Shell (Fonts & Mount)
├── package.json                # Dependencies & Scripts
├── tsconfig.json               # TypeScript Configuration
└── vite.config.ts              # Build Configuration
```

### Key File Descriptions

| File | Type | Responsibility |
|------|------|----------------|
| `index.css` | **Design System** | Defines the "Noir Codex" tokens, animations, typography, and background layers using Tailwind v4's `@theme`. |
| `App.tsx` | **Root Layout** | Composes the Single Page Application, handling global overlays (Grain) and Section stacking. |
| `useHeritageParticles.ts` | **Physics Engine** | Manages the HTML5 Canvas flour particle simulation, including cursor repulsion and boundary logic. |
| `CornerFlourish.tsx` | **Design Token** | The signature SVG element used throughout the UI to enforce the Peranakan aesthetic. |

---

## 4. 🎨 Design System Implementation

The design system is implemented **purely in CSS/Tailwind**, avoiding heavy JavaScript libraries for styling.

### 4.1 Atmospheric Layering (The "Void")
Defined in `index.css`, the background is a composite of three layers:
1.  **Base**: `#090807` (Dark) / `#FCFBF7` (Light).
2.  **Texture**: Nanyang Heritage Paper (SVG Base64) @ 3% opacity.
3.  **Pattern**: Animated Peranakan tile pattern (CSS repeating-linear-gradient).
4.  **Lighting**: Volumetric radial gradients simulating "golden hour" shafts of light.

### 4.2 Theme Management (Day & Night)
The project implements a comprehensive light mode ("Day Atelier") alongside the signature dark mode ("Noir Codex").
*   **Mechanism**: A custom `useTheme` hook toggles a `.light` class on the `html` element.
*   **Persistence**: Theme preference is saved in `localStorage` and respects system preferences on first load.
*   **Visual Continuity**: Global CSS transitions ensure a cinematic shift between themes (500ms duration).
*   **Palette Shift**: Light mode uses warm parchment tones (`#FCFBF7`) with deep gold (`#B8860B`) for optimal contrast.

### 4.3 Typography System
*   **Headings**: `Bodoni Moda` (Serif, High Contrast). Features **Letterpress Effect** (CSS `text-shadow` + blur).
*   **Body**: `Instrument Sans` (Sans-serif, Geometric). Optimized for readability on dark backgrounds.

### 4.3 Animation Primitives
*   `--ease-codex-dramatic`: `cubic-bezier(0.19, 1, 0.22, 1)` for reveal animations.
*   `--ease-codex-smooth`: `cubic-bezier(0.16, 1, 0.3, 1)` for hover states.
*   `@keyframes pulse-ring`: For mentor concentric circles.
*   `@keyframes float`: For "flour" particles and quote marks.

---

## 5. 💾 Data Architecture (Schema & Models)

Although currently a frontend-only application, the data structures are strictly typed via TypeScript interfaces, ready for CMS integration (e.g., Contentful, Sanity, or Supabase).

### 5.1 Course Model
```typescript
interface Course {
  id: number;
  title: string;       // e.g., "Artisan Sourdough Mastery"
  description: string; // Short summary
  image: string;       // Unsplash URL
  badge: "FOUNDATION" | "ADVANCED" | "EXCLUSIVE" | "MASTER"; // Difficulty Level
  duration: string;    // e.g., "8 Weeks"
  level: string;       // e.g., "Intermediate"
}
```

### 5.2 Mentor Model
```typescript
interface Mentor {
  id: number;
  name: string;
  title: string;       // e.g., "Master Artisan"
  bio: string;
  image: string;       // Portrait URL
  accolades: string[]; // e.g., ["James Beard Award"]
}
```

### 5.3 Testimonial Model
```typescript
interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
  image: string;       // Avatar URL
}
```

---

## 6. 🔄 Application Logic & Flowcharts

### 6.1 User Interaction Flow
How the user navigates the "Cinematic Scroll" experience.

```mermaid
flowchart TD
    Start([Landing]) --> Hero[Hero Section]
    Hero -->|Auto-Play| Particles[Physics Particles Init]
    Hero -->|Scroll| Spy[Scroll Spy Trigger]
    
    Spy -->|Threshold > 50px| Navbar[Navbar Glass Effect]
    
    Spy -->|Intersect Course| RevealCourses[Staggered Card Reveal]
    RevealCourses -->|Hover Card| LiftEffect[12px Lift + Gold Glow]
    
    Spy -->|Intersect Mentors| RevealMentors[Reveal Mentors]
    RevealMentors -->|Hover Portrait| Rings[Animate Concentric Rings]
    
    Spy -->|Intersect Newsletter| RevealForm[Reveal Form]
    RevealForm -->|Submit| API[Simulate API Call]
    API -->|Success| SuccessState[Show Gold Checkmark]
    API -->|Error| ErrorState[Shake Animation]
```

### 6.2 Scroll Animation Logic (Hook)
The `useScrollAnimation` hook is the core driver of the "Reveal on Scroll" effect.

```mermaid
sequenceDiagram
    participant DOM as DOM Element
    participant Observer as IntersectionObserver
    participant Hook as useScrollAnimation
    participant State as React State

    DOM->>Observer: User Scrolls
    Observer->>Hook: Entry Threshold Met (0.15)
    Hook->>State: setIsVisible(true)
    State-->>DOM: Apply CSS Class (.opacity-100 .translate-y-0)
    DOM-->>DOM: Trigger CSS Transition (1s duration)
    Note over Hook: Observer Disconnects (Trigger Once)
```

---

## 7. 🧪 Verification & Validation

The architecture has been validated against the original planning documents:

1.  **Anti-Generic Pledge**: ✅ Verified. No default Bootstrap/Material components. Custom geometry (CornerFlourish, SectionDivider) used exclusively.
2.  **Performance**: ✅ Verified. No heavy animation libraries (GSAP/Framer) used. All animations are CSS native or Canvas-based.
3.  **Cultural Integrity**: ✅ Verified. 7° diagonals and Peranakan patterns implemented in `SectionDivider` and `index.css`.
4.  **Type Safety**: ✅ Verified. `tsconfig.json` enforces strict mode; no `any` types used in components.

---

## 8. 📖 Developer Guide

### 8.1 Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 8.2 Building for Production
The project uses `vite-plugin-singlefile` to create a portable artifact.
```bash
# Create production build
npm run build

# Output: dist/index.html
```

### 8.3 Extending the Design System
To add new colors or animations, modify `src/index.css` within the `@theme` directive. **Do not** create a `tailwind.config.js`.

```css
/* src/index.css */
@theme {
  /* Add new tokens here */
  --color-new-accent: #123456;
}
```

---
*Created by Gemini CLI - "Nuit Éternelle" Architecture*
