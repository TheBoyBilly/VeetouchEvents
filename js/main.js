/* =============================================================================
   VEETOUCHEVENTS - MAIN JAVASCRIPT
   Professional Event Planning Website Interactions
   ============================================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // Navbar Scroll Effect
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('bg-black/95', 'backdrop-blur-md', 'border-b', 'border-white/5', 'py-3');
      navbar.classList.remove('py-4');
    } else {
      navbar.classList.remove('bg-black/95', 'backdrop-blur-md', 'border-b', 'border-white/5', 'py-3');
      navbar.classList.add('py-4');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // Mobile Menu Logic
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileSideMenu = document.getElementById('mobile-side-menu');
  const menuBackdrop = document.getElementById('menu-backdrop');
  const menuContent = document.getElementById('menu-content');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const bar1 = document.getElementById('bar-1');
  const bar2 = document.getElementById('bar-2');
  const bar3 = document.getElementById('bar-3');

  const openMenu = () => {
    if (!mobileSideMenu) return;
    mobileSideMenu.classList.remove('invisible');
    menuToggle?.classList.add('is-active');
    navbar?.classList.add('z-[110]');
    navbar?.classList.remove('z-[60]');
    setTimeout(() => {
      menuBackdrop?.classList.add('opacity-100');
      menuContent?.classList.remove('translate-x-full');
    }, 10);
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    if (!mobileSideMenu) return;
    menuBackdrop?.classList.remove('opacity-100');
    menuContent?.classList.add('translate-x-full');
    menuToggle?.classList.remove('is-active');
    
    setTimeout(() => {
      mobileSideMenu.classList.add('invisible');
      navbar?.classList.remove('z-[110]');
      navbar?.classList.add('z-[60]');
      document.body.style.overflow = '';
    }, 500);
  };

  menuToggle?.addEventListener('click', () => {
    if (mobileSideMenu?.classList.contains('invisible')) {
      openMenu();
    } else {
      closeMenu();
    }
  });
  menuClose?.addEventListener('click', closeMenu);
  menuBackdrop?.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ESC Key Support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileSideMenu && !mobileSideMenu.classList.contains('invisible')) {
      closeMenu();
    }
  });

  // Initialize GSAP with ScrollTrigger
  if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Let everything map out before triggering
    setTimeout(() => {
      // Hero Section Animations
      gsap
        .timeline()
        .to(
          ".hero-title",
          {
            duration: 1,
            opacity: 1,
            y: 0,
            ease: "power3.out",
          },
          0,
        )
        .to(
          ".hero-subtitle",
          {
            duration: 1,
            opacity: 1,
            y: 0,
            ease: "power3.out",
          },
          0.2,
        )
        .to(
          ".hero-cta",
          {
            duration: 1,
            opacity: 1,
            y: 0,
            ease: "power3.out",
            stagger: 0.15,
          },
          0.4,
        );

      // Parallax Hero Gradient
      gsap.to("#heroGradient", {
        scrollTrigger: {
          trigger: "#hero",
          start: "top center",
          end: "bottom center",
          scrub: 1,
          markers: false,
        },
        y: -100,
        ease: "none",
      });

      gsap.to("#heroGradient2", {
        scrollTrigger: {
          trigger: "#hero",
          start: "top center",
          end: "bottom center",
          scrub: 1,
          markers: false,
        },
        y: 100,
        ease: "none",
      });

      // Counter Animation
      function animateCounters() {
        const counters = document.querySelectorAll(".counter");
        counters.forEach((counter) => {
          const target = parseInt(counter.getAttribute("data-target"));
          const suffix = counter.getAttribute("data-suffix") || "";
          const duration = 1.2; // Fast count-up as requested

          gsap.to({ val: 0 }, {
            val: target,
            duration: duration,
            ease: "power2.out",
            onUpdate: function () {
              counter.innerText = Math.floor(this.targets()[0].val) + suffix;
            },
            scrollTrigger: {
              trigger: counter,
              start: "top 85%",
              once: true,
            },
          });
        });
      }

      animateCounters();

      // Service Cards Stagger Animation
      gsap.utils.toArray(".service-card").forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          duration: 0.8,
          opacity: 0,
          y: 50,
          delay: index * 0.1,
          ease: "back.out",
        });
      });

      // Portfolio Items Stagger
      gsap.utils.toArray(".portfolio-item").forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          duration: 0.8,
          opacity: 0,
          scale: 0.9,
          delay: index * 0.1,
          ease: "back.out",
        });
      });

      // Vendor Cards Stagger
      gsap.utils.toArray(".vendor-card").forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          duration: 0.8,
          opacity: 0,
          y: 40,
          delay: index * 0.08,
          ease: "power3.out",
        });
      });

      // Pricing Cards
      gsap.utils.toArray(".pricing-card").forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          duration: 0.8,
          opacity: 0,
          y: 40,
          delay: index * 0.1,
          ease: "back.out",
        });
      });

      // Testimonial Cards
      gsap.utils.toArray(".testimonial-card").forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          duration: 0.8,
          opacity: 0,
          x: index % 2 === 0 ? -40 : 40,
          delay: index * 0.1,
          ease: "power3.out",
        });
      });

      // Initialize AOS after GSAP
      if (typeof AOS !== "undefined") {
        AOS.init({
          duration: 800,
          offset: 50,
          once: true, // Fix AOS making things disappear
        });
      }
    }, 100); // End of setTimeout
  }
});

// =============================================================================
// BUTTON INTERACTIONS
// =============================================================================

document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("button");

  buttons.forEach((button) => {
    button.addEventListener("mousedown", function () {
      this.style.transform = "scale(0.95)";
    });

    button.addEventListener("mouseup", function () {
      this.style.transform = "";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "";
    });
  });
});

// =============================================================================
// PAGE VISIBILITY & PERFORMANCE
// =============================================================================

document.addEventListener("visibilitychange", function () {
  if (typeof gsap !== "undefined") {
    if (document.hidden) {
      gsap.globalTimeline.pause();
    } else {
      gsap.globalTimeline.resume();
    }
  }
});



// =============================================================================
// THREE.JS PREMIUM HERO ANIMATION
// =============================================================================
window.addEventListener("load", function () {
  if (typeof THREE !== "undefined" && document.querySelector(".hero")) {
    const heroSection = document.querySelector(".hero");

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Style canvas to act as background
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.zIndex = "0";
    renderer.domElement.style.pointerEvents = "none"; // so clicks go through to buttons

    heroSection.insertBefore(renderer.domElement, heroSection.firstChild);

    // Create Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;

    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    // Brand colors (Red & Navy from logo)
    const color1 = new THREE.Color("#e14748");
    const color2 = new THREE.Color("#2a2d33");

    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Spread particles across screen
      posArray[i] = (Math.random() - 0.5) * 10;
      posArray[i + 1] = (Math.random() - 0.5) * 10;
      posArray[i + 2] = (Math.random() - 0.5) * 10;

      // Mix colors
      const mixedColor = color1.clone().lerp(color2, Math.random());
      colorArray[i] = mixedColor.r;
      colorArray[i + 1] = mixedColor.g;
      colorArray[i + 2] = mixedColor.b;
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(posArray, 3),
    );
    particlesGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colorArray, 3),
    );

    // Material
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    // Mesh
    const particlesMesh = new THREE.Points(
      particlesGeometry,
      particlesMaterial,
    );
    scene.add(particlesMesh);

    camera.position.z = 3;

    // Mouse interaction setup
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX - windowHalfX;
      mouseY = event.clientY - windowHalfY;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX = mouseX * 0.001;
      targetY = mouseY * 0.001;

      // Rotate entire particle system slowly
      particlesMesh.rotation.y += 0.002;
      particlesMesh.rotation.x += 0.001;

      // Add mouse follow effect
      particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
      particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);

      // Gentle wave motion
      particlesMesh.position.y = Math.sin(elapsedTime * 0.5) * 0.1;

      renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }
});

// =============================================================================
// LOG
// =============================================================================

console.log("VeetouchEvents - Page loaded and ready");

// =============================================================================
// EVENT SHOWCASE – CINEMATIC VIDEO SLIDESHOW
// =============================================================================

(function () {
  "use strict";

  const SLIDE_DURATION = 15000; // 15 seconds per slide
  const EXIT_DURATION = 450; // match CSS .showcaseExit duration

  class EventShowcase {
    constructor() {
      // DOM refs
      this.section = document.querySelector(".showcase-section");
      if (!this.section) return;

      this.slides = this.section.querySelectorAll(".showcase-slide");
      this.dots = this.section.querySelectorAll(".showcase-dot");
      this.progressBar = document.getElementById("showcaseProgress");
      this.counterCurrent = document.getElementById("showcaseCurrentNum");
      this.prevBtn = document.getElementById("showcasePrev");
      this.nextBtn = document.getElementById("showcaseNext");
      this.video = document.getElementById("showcaseVideo");

      this.totalSlides = this.slides.length;
      this.currentIndex = 0;
      this.timer = null;
      this.isPaused = false;
      this.isTransitioning = false;
      this.isVisible = false;
      
      this.videoSources = [
        "assets/videos/canada-day-event-1_D91AE7aq.mp4",
        "assets/videos/julius-begger-farewell-reception-dinner_niv03o5O.mp4",
        "assets/videos/teaser1_IE4NyzI0 (1).mp4"
      ];

      // Touch tracking
      this.touchStartX = 0;
      this.touchEndX = 0;

      this.init();
    }

    init() {
      this.bindNavigation();
      this.bindKeyboard();
      this.bindTouch();
      this.bindHoverPause();
      this.setupIntersectionObserver();
      this.startProgressBar();
    }

    // ─── Navigation Bindings ───────────────────────────────────
    bindNavigation() {
      this.prevBtn.addEventListener("click", () => this.prev());
      this.nextBtn.addEventListener("click", () => this.next());

      this.dots.forEach((dot) => {
        dot.addEventListener("click", () => {
          const idx = parseInt(dot.getAttribute("data-dot"), 10);
          if (idx !== this.currentIndex) this.goToSlide(idx);
        });
      });
    }

    bindKeyboard() {
      document.addEventListener("keydown", (e) => {
        if (!this.isVisible) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          this.next();
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          this.prev();
        }
      });
    }

    bindTouch() {
      this.section.addEventListener(
        "touchstart",
        (e) => {
          this.touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true },
      );

      this.section.addEventListener(
        "touchend",
        (e) => {
          this.touchEndX = e.changedTouches[0].screenX;
          this.handleSwipe();
        },
        { passive: true },
      );
    }

    handleSwipe() {
      const delta = this.touchStartX - this.touchEndX;
      const threshold = 50;
      if (Math.abs(delta) < threshold) return;

      if (delta > 0) {
        this.next(); // swipe left → next
      } else {
        this.prev(); // swipe right → prev
      }
    }

    bindHoverPause() {
      this.section.addEventListener("mouseenter", () => this.pause());
      this.section.addEventListener("mouseleave", () => this.resume());
    }

    // ─── Intersection Observer ─────────────────────────────────
    setupIntersectionObserver() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            this.isVisible = entry.isIntersecting;
            if (entry.isIntersecting) {
              this.resume();
              // lazy-play video
              if (this.video && this.video.paused) {
                this.video.play().catch(() => {});
              }
            } else {
              this.pause();
              if (this.video && !this.video.paused) {
                this.video.pause();
              }
            }
          });
        },
        { threshold: 0.25 },
      );
      observer.observe(this.section);
    }

    // ─── Slide Transition ──────────────────────────────────────
    goToSlide(index) {
      if (this.isTransitioning || index === this.currentIndex) return;
      this.isTransitioning = true;

      const oldSlide = this.slides[this.currentIndex];
      const newSlide = this.slides[index];

      // Stop current progress bar
      this.stopProgressBar();

      // Exit animation on old slide
      oldSlide.classList.add("showcase-slide--exit");
      oldSlide.classList.remove("showcase-slide--active");

      setTimeout(() => {
        oldSlide.classList.remove("showcase-slide--exit");

        // Activate new slide
        newSlide.classList.add("showcase-slide--active");

        // Update dots
        this.dots.forEach((d) => {
          d.classList.remove("showcase-dot--active");
          d.setAttribute("aria-selected", "false");
        });
        this.dots[index].classList.add("showcase-dot--active");
        this.dots[index].setAttribute("aria-selected", "true");

        // Update counter
        this.counterCurrent.textContent = String(index + 1).padStart(2, "0");

        this.currentIndex = index;
        this.isTransitioning = false;

        // Restart auto-advance
        if (!this.isPaused) {
          this.startProgressBar();
        }

        // --- NEW: Video Change Logic ---
        this.updateVideo(index);
      }, EXIT_DURATION);
    }

    updateVideo(index) {
      if (!this.video || !this.videoSources[index]) return;
      
      const newSrc = this.videoSources[index];
      const currentSrc = this.video.querySelector('source').getAttribute('src');
      
      // If video source is different, cross-fade
      if (newSrc !== currentSrc) {
        this.video.classList.add('showcase-video--fade-out');
        
        setTimeout(() => {
          this.video.querySelector('source').setAttribute('src', newSrc);
          this.video.load(); // Reload video with new source
          this.video.play().catch(() => {});
          this.video.classList.remove('showcase-video--fade-out');
        }, 800); // match CSS transition duration
      }
    }

    next() {
      const nextIndex = (this.currentIndex + 1) % this.totalSlides;
      this.goToSlide(nextIndex);
    }

    prev() {
      const prevIndex =
        (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
      this.goToSlide(prevIndex);
    }

    // ─── Progress Bar & Auto-Advance ──────────────────────────
    startProgressBar() {
      this.stopProgressBar();

      // Reset bar
      this.progressBar.classList.remove("showcase-progress-bar--animating");
      this.progressBar.style.width = "0%";

      // Force reflow so the reset takes effect before the animation class is added
      void this.progressBar.offsetWidth;

      // Start animation
      this.progressBar.classList.add("showcase-progress-bar--animating");

      // Set timer for auto-advance
      this.timer = setTimeout(() => {
        this.next();
      }, SLIDE_DURATION);
    }

    stopProgressBar() {
      clearTimeout(this.timer);
      this.timer = null;
      this.progressBar.classList.remove("showcase-progress-bar--animating");

      // Capture current width to freeze in place
      const computedWidth = getComputedStyle(this.progressBar).width;
      this.progressBar.style.width = computedWidth;
    }

    pause() {
      if (this.isPaused) return;
      this.isPaused = true;
      this.stopProgressBar();
    }

    resume() {
      if (!this.isPaused) return;
      this.isPaused = false;
      if (this.isVisible) {
        this.startProgressBar();
      }
    }
  }

  /**
   * --- GALLERY & LIGHTBOX ---
   * High-end masonry gallery with fullscreen viewer
   */
  class Gallery {
    constructor() {
      this.gallery = document.getElementById('imageGallery');
      this.loadMoreBtn = document.getElementById('loadMoreGallery');
      if (!this.gallery) return;

      this.isGalleryPage = document.body.classList.contains('page-gallery');

      // The full archive of UNUSED images (excluding the 6 featured on home)
      this.archiveImages = [
        "assets/images/img_p2_8.png", "assets/images/img_p3_2.png", "assets/images/img_p3_3.png",
        "assets/images/img_p3_4.png", "assets/images/img_p3_5.png", "assets/images/img_p3_6.png",
        "assets/images/img_p3_7.png", "assets/images/img_p3_8.png", "assets/images/img_p3_9.png",
        "assets/images/img_p4_2.png", "assets/images/img_p4_3.png", "assets/images/img_p4_4.png",
        "assets/images/img_p4_5.png", "assets/images/img_p4_6.png", "assets/images/img_p4_7.png",
        "assets/images/img_p4_8.png", "assets/images/img_p4_9.png", "assets/images/img_p5_2.png",
        "assets/images/img_p5_3.png", "assets/images/img_p5_4.png", "assets/images/img_p5_5.png",
        "assets/images/img_p5_6.png", "assets/images/img_p5_7.png", "assets/images/img_p5_8.png",
        "assets/images/img_p5_9.png", "assets/images/img_p6_1.png", "assets/images/img_p6_2.png",
        "assets/images/img_p6_3.png", "assets/images/img_p6_4.png", "assets/images/img_p6_5.png",
        "assets/images/img_p6_6.png", "assets/images/img_p6_7.png", "assets/images/img_p6_8.png",
        "assets/images/img_p6_9.png", "assets/images/img_p7_1.png", "assets/images/img_p7_2.png",
        "assets/images/img_p7_3.png", "assets/images/img_p7_4.png", "assets/images/img_p7_5.png",
        "assets/images/img_p7_6.png", "assets/images/img_p7_7.png", "assets/images/img_p7_8.png",
        "assets/images/img_p8_1.png", "assets/images/img_p8_2.png", "assets/images/img_p8_3.png",
        "assets/images/img_p8_4.png", "assets/images/img_p8_5.png", "assets/images/img_p8_6.png",
        "assets/images/img_p8_7.png", "assets/images/img_p8_8.png", "assets/images/img_p9_1.png",
        "assets/images/img_p9_2.png", "assets/images/img_p9_3.png", "assets/images/img_p9_4.png",
        "assets/images/img_p9_5.png", "assets/images/img_p9_6.png", "assets/images/img_p9_7.png",
        "assets/images/img_p9_8.png", "assets/images/img_p10_1.png", "assets/images/img_p10_2.png",
        "assets/images/img_p10_3.png", "assets/images/img_p10_4.png", "assets/images/img_p10_5.png",
        "assets/images/img_p10_6.png", "assets/images/img_p10_7.png", "assets/images/img_p10_8.png"
      ];
      
      this.itemsPerPage = 12;
      this.currentIndex = 0;
      this.lightbox = new Lightbox();

      this.init();
    }

    init() {
      if (this.isGalleryPage) {
        // Load initial batch if on Gallery Page
        this.loadMore();
        this.loadMoreBtn?.addEventListener('click', () => this.loadMore());
      }
      this.bindEvents();
    }

    bindEvents() {
      this.gallery.addEventListener('click', (e) => {
        const item = e.target.closest('.group');
        if (item) {
          const img = item.querySelector('img');
          const allImgs = Array.from(this.gallery.querySelectorAll('img')).map(el => el.src);
          const index = allImgs.indexOf(img.src);
          this.lightbox.open(allImgs, index);
        }
      });
    }

    loadMore() {
      const remaining = this.archiveImages.slice(this.currentIndex, this.currentIndex + this.itemsPerPage);
      if (remaining.length === 0) {
        if (this.loadMoreBtn) this.loadMoreBtn.style.display = 'none';
        return;
      }

      const fragment = document.createDocumentFragment();
      remaining.forEach((src, idx) => {
        const delay = (idx % 4) * 50;
        const item = document.createElement('div');
        item.className = 'break-inside-avoid overflow-hidden rounded-xl group relative cursor-pointer';
        item.setAttribute('data-aos', 'fade-up');
        item.setAttribute('data-aos-delay', delay);
        
        item.innerHTML = `
          <img src="${src}" loading="lazy" alt="Veetouch Event" class="w-full h-auto transition-transform duration-700 group-hover:scale-110">
          <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <div class="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
              </div>
          </div>
        `;
        fragment.appendChild(item);
      });

      this.gallery.appendChild(fragment);
      
      // Refresh AOS
      if (window.AOS) {
        setTimeout(() => window.AOS.refresh(), 100);
      }

      this.currentIndex += this.itemsPerPage;
      if (this.currentIndex >= this.archiveImages.length) {
        if (this.loadMoreBtn) this.loadMoreBtn.style.display = 'none';
      }
    }
  }

  class Lightbox {
    constructor() {
      this.images = [];
      this.currentIndex = 0;
      this.createDOM();
    }

    createDOM() {
      // Avoid duplicate creation if script re-runs
      if (document.querySelector('.lightbox')) {
        this.el = document.querySelector('.lightbox');
        this.img = this.el.querySelector('.lightbox-img');
        return;
      }

      this.el = document.createElement('div');
      this.el.className = 'lightbox';
      this.el.innerHTML = `
        <div class="lightbox-content">
          <span class="lightbox-close"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></span>
          <img class="lightbox-img" src="" alt="Zoomed view">
          <div class="lightbox-nav">
            <div class="lightbox-nav-btn prev"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg></div>
            <div class="lightbox-nav-btn next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></div>
          </div>
        </div>
      `;
      document.body.appendChild(this.el);

      this.img = this.el.querySelector('.lightbox-img');
      this.el.querySelector('.lightbox-close').addEventListener('click', (e) => { e.stopPropagation(); this.close(); });
      this.el.querySelector('.prev').addEventListener('click', (e) => { e.stopPropagation(); this.prev(); });
      this.el.querySelector('.next').addEventListener('click', (e) => { e.stopPropagation(); this.next(); });
      this.el.addEventListener('click', () => this.close());
      
      // Keyboard support
      document.addEventListener('keydown', (e) => {
        if (!this.el.classList.contains('lightbox--active')) return;
        if (e.key === 'Escape') this.close();
        if (e.key === 'ArrowLeft') this.prev();
        if (e.key === 'ArrowRight') this.next();
      });
    }

    open(images, index) {
      this.images = images;
      this.currentIndex = index;
      this.update();
      this.el.classList.add('lightbox--active');
      document.body.style.overflow = 'hidden';
    }

    close() {
      this.el.classList.remove('lightbox--active');
      document.body.style.overflow = '';
    }

    update() {
      this.img.style.opacity = '0';
      setTimeout(() => {
        this.img.src = this.images[this.currentIndex];
        this.img.style.opacity = '1';
      }, 150);
    }

    prev() {
      this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
      this.update();
    }

    next() {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.update();
    }
  }

  // Initialize on DOM ready
  const init = () => {
    new EventShowcase();
    new Gallery();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
