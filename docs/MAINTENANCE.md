# Maintenance & Optimization Guide

This guide provides procedures for keeping the VeetouchEvents platform performant, accessible, and up-to-date.

## ⚡ Performance Optimization

### Asset Management
- **Images**: Always compress images using tools like TinyPNG or squoosh.app before uploading to `assets/images/`.
- **Videos**: Use HEVC (H.265) encoding for showcase videos to maintain quality while reducing file size.
- **Lazy Loading**: The site uses native `loading="lazy"` on images. Ensure any new image additions include this attribute.

### Animation Performance
- **GSAP Optimization**: All animations are optimized for 60fps. Avoid animating non-transform properties (like `top`, `left`, or `margin`) to prevent layout thrashing.
- **Three.js Usage**: The hero 3D particles are throttled to ensure low CPU usage on mobile devices.

---

## ♿ Accessibility Standards

VeetouchEvents targets WCAG 2.1 AA compliance.

### Regular Audits
Perform a monthly audit using the **Lighthouse** or **WAVE** accessibility tools.

### Key Requirements
- **Contrast**: Ensure text remains readable against background gradients.
- **Keyboard Flow**: All interactive elements (buttons, links, form fields) must be reachable via the `Tab` key.
- **Screen Readers**: Interactive elements must have descriptive `aria-label` attributes if they don't contain descriptive text.

---

## 🔧 Software Updates

### Critical Libraries
The platform relies on the following CDN-based libraries. Check for updates quarterly:
- **GSAP**: `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js`
- **Three.js**: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`
- **AOS**: `https://unpkg.com/aos@next/dist/aos.js`

### Implementation
When updating, test the Hero Section and Event Showcase thoroughly, as these are most sensitive to library version changes.

---

## 🛡️ Security Maintenance
- **Internal Links**: Routinely check for broken links using a broken link checker.
- **Form Safety**: If changing the contact form, ensure the XSS protection logic in `js/main.js` is preserved.
- **Dependencies**: Monitor the `package.json` for any development dependency vulnerabilities.

**VeetouchEvents** - *Built for excellence • Designed for impact • Ready for launch*
