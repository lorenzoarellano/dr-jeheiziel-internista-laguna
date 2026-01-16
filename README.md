<p align="center">
  <img src="public/images/logo-principal.webp" alt="Dr. Jeheiziel Palacios Logo" width="200"/>
</p>

<h1 align="center">🩺 Dr. Jeheiziel Palacios Quiñonez</h1>

<p align="center">
  <strong>Professional Website for Internal Medicine Services in La Laguna Region, Mexico</strong>
</p>

<p align="center">
  <a href="https://internistalaguna.com" target="_blank">
    <img src="https://img.shields.io/badge/🌐_Live_Site-internistalaguna.com-476378?style=for-the-badge" alt="Live Site"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Nuxt_3-00DC82?style=flat-square&logo=nuxtdotjs&logoColor=white" alt="Nuxt 3"/>
  <img src="https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue.js"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP"/>
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase"/>
</p>

---

## 📋 Project Description

Development of a professional and modern website for **Dr. Jeheiziel Palacios Quiñonez**, an Internal Medicine specialist certified by the Mexican Council of Internal Medicine (CMIM). The site is designed to connect with patients seeking comprehensive medical care in Torreón, Coahuila and Gómez Palacio, Durango (La Laguna Region), Mexico.

### 🎯 Project Goals

- **Professional Digital Presence:** Establish online credibility and trust for internal medicine services
- **Lead Generation:** Facilitate contact and appointment scheduling via WhatsApp (2 phone lines)
- **Local SEO:** Rank for "internist in Torreón" and "internal medicine La Laguna" searches
- **User Experience:** Modern Liquid Glass design with smooth animations
- **AEO/LLMO Optimization:** Answer Engine Optimization for AI assistants and voice search

---

## ✨ Key Features

### 🎨 Design & UX
- **Liquid Glass Design** - Apple-inspired 2026 aesthetic with glassmorphism effects
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Primary Color Dominant** - Deep blue-gray (#476378) as main brand color
- **Smooth Animations** - Fluid transitions with GSAP for a premium experience
- **Accessibility** - WCAG 2.1 compliant with proper contrast and readable typography

### 🔧 Functionality
- **Floating WhatsApp Button** - Two contact lines with direct click-to-chat
- **Testimonials Carousel** - Auto-rotating patient reviews with glass card design
- **Google Maps Integration** - Two office locations with interactive maps
- **Google Business Review Card** - Invitation to rate the doctor on Google
- **FAQ Section** - Accordion-style questions optimized for AEO
- **Blob Animations** - Liquid animated backgrounds on all sections

### 📈 SEO & Marketing
- **Schema.org JSON-LD** - Structured data for physicians (Physician, MedicalBusiness, LocalBusiness)
- **Optimized Meta Tags** - Open Graph and Twitter Cards
- **llms.txt** - AI optimization file for Large Language Models
- **XML Sitemap** - Optimized indexing for search engines
- **Local SEO** - Geo-targeting for La Laguna region (Torreón, Gómez Palacio, Lerdo)
- **Canonical URLs** - Proper URL handling for SEO

---

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | Nuxt 3.20.2 | SSG (Static Site Generation) |
| **UI Framework** | Vue.js 3.5.26 | Reactive components |
| **Build Tool** | Vite 7.3.1 | Fast development & bundling |
| **Styling** | Tailwind CSS 3.4 | Utility-first CSS |
| **Animations** | GSAP 3.12 | Professional animations |
| **Typing** | TypeScript 5.6 | Type safety |
| **Hosting** | Firebase Hosting | Global CDN, SSL |
| **Images** | @nuxt/image | Automatic WebP optimization |

---

## 🎨 Design System

### Color Palette

```css
/* Main Colors */
--primary: #476378;          /* Deep blue-gray - Trust & professionalism */
--primary-600: #3a5263;      /* Darker shade */
--primary-700: #2d4150;      /* Darkest shade */
--secondary: #a7c65c;        /* Green - Health & vitality */
--accent: #4dc4ca;           /* Cyan - Freshness & innovation */
--other: #1a1a1a;            /* Soft black - Main text */
```

### Typography
- **Headings:** Montserrat (700-900)
- **Body:** Montserrat (400-600)

### Glass Effects
- **navbar-glass** - Frosted navigation bar
- **glass-card** - Glassmorphism cards with blur
- **contact-card-dark** - Dark glass cards for primary backgrounds
- **liquid-blob** - Animated background elements

---

## 📁 Project Structure

```
dr-jeheiziel/
├── 📂 assets/
│   └── css/main.css           # Tailwind + Liquid Glass styles
├── 📂 components/
│   ├── TheNavbar.vue          # Sticky dark glass navigation
│   ├── TheFooter.vue          # Footer with contact info
│   ├── TheModal.vue           # Reusable modal component
│   ├── WhatsAppButton.vue     # Floating CTA button
│   └── 📂 sections/
│       ├── HeroSection.vue    # Hero with primary gradient
│       ├── AboutSection.vue   # Doctor biography & credentials
│       ├── ServicesSection.vue # Medical services catalog
│       ├── TestimonialsSection.vue # Patient reviews carousel
│       ├── FaqSection.vue     # FAQ accordion (AEO optimized)
│       ├── CtaSection.vue     # Call-to-action section
│       └── ContactSection.vue # Contact, maps & Google review
├── 📂 composables/
│   ├── useAnimations.ts       # GSAP scroll animations
│   ├── useBlobAnimations.ts   # Liquid blob effects
│   ├── useModal.ts            # Modal state management
│   └── useScrollTo.ts         # Smooth scroll navigation
├── 📂 layouts/
│   └── default.vue            # Main layout wrapper
├── 📂 pages/
│   └── index.vue              # Single-page with all sections
├── 📂 plugins/
│   └── gsap.client.ts         # GSAP initialization
├── 📂 public/
│   ├── images/                # Static image assets
│   ├── llms.txt               # AI optimization file
│   ├── sitemap.xml            # SEO sitemap
│   └── site.webmanifest       # PWA manifest
├── 📂 types/
│   └── index.ts               # TypeScript definitions
├── 📂 utils/
│   ├── config.ts              # Site configuration
│   └── helpers.ts             # Utility functions
├── nuxt.config.ts             # Nuxt + SEO configuration
├── tailwind.config.ts         # Custom theme & colors
└── firebase.json              # Hosting configuration
```

---

## 🚀 Installation & Development

### Prerequisites
- Node.js 18+
- npm or pnpm

### Commands

```bash
# Clone repository
git clone https://github.com/lorenzoarellano/dr-jeheiziel-internista-laguna.git

# Install dependencies
npm install

# Development server
npm run dev

# Generate static site
npm run generate

# Production preview
npm run preview

# Deploy to Firebase
firebase deploy
```

---

## 📊 Performance Metrics

The site is optimized to achieve high scores on Core Web Vitals:

| Metric | Target | Status |
|--------|--------|--------|
| **LCP** (Largest Contentful Paint) | < 2.5s | ✅ |
| **FID** (First Input Delay) | < 100ms | ✅ |
| **CLS** (Cumulative Layout Shift) | < 0.1 | ✅ |
| **Performance Score** | > 90 | ✅ |

---

## 🔒 Security Features

- ✅ HTTPS/SSL enabled via Firebase
- ✅ Security headers configured
- ✅ No sensitive data in client-side code
- ✅ Input sanitization on all forms

---

## 🌐 Site Sections

| Section | Description |
|---------|-------------|
| **Hero** | Doctor introduction with WhatsApp CTAs |
| **About** | Biography, credentials, and certifications |
| **Services** | Complete catalog of internal medicine services |
| **Testimonials** | Patient reviews in glass card carousel |
| **FAQ** | Common questions (AEO optimized) |
| **CTA** | Final call-to-action with appointment booking |
| **Contact** | Office locations, maps, and Google review invitation |

---

## 📍 Office Locations

| Location | Address | Hours |
|----------|---------|-------|
| **Centro Médico Galerías** | Blvd. Independencia 2447, Torreón, Coahuila | Mon-Fri 3:00 PM - 8:00 PM |
| **EUROMEDICA** | Carretera Torreón-Matamoros 6301, Torreón | By appointment |

---

## 👨‍💻 Developer

<p align="center">
  <img src="https://github.com/lorenzoarellano.png" width="100" style="border-radius: 50%"/>
</p>

<p align="center">
  <strong>Lorenzo Arellano</strong><br/>
  Full Stack Developer
</p>

<p align="center">
  <a href="https://github.com/lorenzoarellano">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
</p>

---

## 📄 License

This is a private project developed for Dr. Jeheiziel Palacios Quiñonez.
The code is shared for portfolio purposes only.

---

<p align="center">
  <sub>Built with ❤️ using Nuxt 3 + Vue.js + Tailwind CSS + GSAP</sub>
</p>
