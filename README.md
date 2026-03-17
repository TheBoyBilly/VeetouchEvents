# VeetouchEvents - Premium Event Planning

![VeetouchEvents](https://img.shields.io/badge/VeetouchEvents-Premium%20Events-e14748)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

**VeetouchEvents** is a high-end, modern event planning platform designed for an elegant brand that crafts seamless, culturally-savvy experiences. Based in Abuja, Nigeria, we specialize in weddings, traditional ceremonies, corporate gala dinners, and cultural festivals.

## 🌟 Core Features

### ✨ Premium Visual Experience
- **Cinematic Hero** - 3D particle system powered by Three.js with an immersive red-navy aesthetic.
- **Dynamic Event Showcase** - Premium full-screen video slideshow with smooth cross-fades and progress indicators.
- **Interactive Gallery** - High-performance masonry grid with a custom fullscreen lightbox viewer.
- **Micro-Interactions** - Professional animations using GSAP 3.12.2 and AOS (Animate On Scroll).
- **Glassmorphism Design** - Sleek, frosted glass effects with premium typography (Inter & Poppins).

### 🛠️ Technology Stack
- **Frontend**: HTML5, Vanilla JavaScript (ES6+).
- **Styling**: Tailwind CSS 3 (via CDN) + Custom CSS architecture.
- **Animations**: GSAP (GreenSock), ScrollTrigger, AOS.js.
- **3D Graphics**: Three.js for interactive background effects.
- **Analytics**: Google Analytics 4 (Ready).

### 📱 Responsive & Accessible
- **Mobile-First**: Fully optimized for iOS, Android, and tablets.
- **Accessibility**: WCAG 2.1 AA compliant, ARIA labels, semantic HTML, and keyboard navigation support.
- **Performance**: 60fps animations, lazy loading for images/videos, and minimal runtime overhead.

---

## 🚀 Getting Started

### Quick Preview
The project is built for rapid deployment. You can open `index.html` directly in any modern browser to view the site instantly.

### Local Development (Recommended)
To run the project with full features of the development server:

```bash
# Using Node.js (npx)
npx http-server

# Using Python
python -m http.server 8000
```
Visit `http://localhost:8000` or the port provided by your server.

---

## 📂 Project Structure

- `index.html` - The main landing page comprising all core sections.
- `gallery.html` - Dedicated event archive with masonry grid and lightbox.
- `js/main.js` - Core application logic, GSAP animations, and 3D hero implementation.
- `css/`
  - `main.css` - Custom styling and layout utilities.
  - `custom.css` - Specialized animations and visual effects.
- `assets/`
  - `images/` - Optimized brand assets and event photography.
  - `videos/` - Cinematic event teasers used in the showcase.

---

## 🛠️ Customization Guide

### Brand Configuration
The site uses a premium Red and Navy color palette. To change the theme, update the Tailwind configuration in `index.html` or the CSS variables in `css/main.css`:

- **Primary (Red)**: `#e14748`
- **Secondary (Navy)**: `#2a2d33`
- **Dark (Background)**: `#0a0510`

### Content Updates
All text and image references are located within `index.html` and `gallery.html`. Event videos can be updated by modifying the `videoSources` array in `js/main.js`.

---

## 📖 Extended Documentation

We provide specialized guides for technical setup and long-term maintenance in the `docs/` directory:

- [API Integration](file:///docs/API_INTEGRATION.md) - Form handling and backend setup.
- [Deployment Guide](file:///docs/DEPLOYMENT.md) - Launching to Vercel, Netlify, or Traditional Hosting.
- [Maintenance Procedures](file:///docs/MAINTENANCE.md) - Performance tuning and accessibility audits.

---

## 📞 Contact & Support

For questions about the platform or technical assistance:
- **Email**: hello@veetouchevents.com
- **Location**: Abuja, Nigeria
- **Website**: [veetouchevents.com](https://veetouchevents.com)

---

**VeetouchEvents** - *Craftsmanship in Every Experience*
