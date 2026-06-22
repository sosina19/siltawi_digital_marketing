# Siltawi Digital Marketing - Corporate Profile Website

An elegant, high-performance, and responsive corporate profile website built in React 19, TypeScript, and Tailwind CSS. Representing Addis Ababa's premier advertising and software engineering agency, **Siltawi Digital Marketing**.

Designed with micro-animations, customizable branding themes, dual-language capabilities (English & Amharic), interactive client portfolio filtering, and validated contact funnels (Zod + React Hook Form).

---

## 🚀 Key Features

* **Dual-Language Switcher (EN/AM)**: Continuous native translation support across all pages, titles, descriptions, and portfolios (both English and Amharic).
* **Light / Dark Mode Persistent Engine**: Seamless visual style switching with state preservation in Local Browser Storage.
* **Network Node Particle Background**: A custom-drawn HTML5 Canvas interactive particle plexus background that reacts organically to current and active light/dark modes.
* **Custom Animated Pointer Cursor**: Soft trailing spring-inertial custom cursor layout with responsive hover state enhancements on desktop.
* **Portfolio Filtering & Lightbox Modal**: High-quality structural filter tags (Websites, Branding, SEO, Marketing) with a detailed case study slideshow lightbox including client challenge, solutions, and concrete metric graphs.
* **Validated Contact Form**: Highly secure, user-friendly forms powered by `zod` schema resolution and `react-hook-form` validation reporting.
* **Bespoke Testimonials Slider**: Smooth autoplay testimonial carousel built on top of native `motion` transitions.
* **Comprehensive SEO Package**: Dynamic header manipulation via `react-helmet-async` incorporating canonical URLs, open-graph layouts, Twitter cards, and detailed JSON-LD Google structured schema tags.
* **Full Responsive Adaptability**: Cleanly configured from 320px mobile viewports through 4K displays with perfect, pixel-aligned typographic hierarchies.

---

## 🛠️ Technology Stack Used

* **React 19** Structure
* **TypeScript** (Strict Type Safety)
* **Vite** Module Bundler
* **Tailwind CSS v4** styling framework
* **React Router Dom v6** link coordination
* **Framer Motion (`motion`)** fluid layout transitions and sliders
* **Lucide React** icon nodes
* **React Hook Form** + **Zod** form control validation

---

## 📁 Key File Structure Highlights

```
/src
  /assets        - Branding files
  /components    - Navbars, Footers, Particle plexus, Custom cursor, Cookie banner
  /context       - Multilingual, Dark/Light state context with LocalStorage memory
  /data          - Comprehensive Dual-Language translation grids, portfolio entries, blog posts
  /layouts       - SharedLayout parent matching scroll indicators, splash screens
  /pages         - Home, About, Services, Portfolio, Team, Testimonials, Contact, NotFound, Privacy
  /types         - Custom typed contracts
  App.tsx        - Router links with main Helmet SEO wrapper
  main.tsx       - Strict React DOM mounting
```

---

## ⚙️ Direct Setup & Runs

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Boot Developmental Environment**:
   ```bash
   npm run dev
   ```

3. **Verify and Compile Build Artifacts**:
   ```bash
   npm run build
   ```
