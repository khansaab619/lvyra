/**
 * ============================================================================
 * LYVRA ROOFTOP CAFÉ & RESTO — INTERACTIONS & GSAP ANIMATION ENGINE
 * Location: Sainikpuri, Hyderabad
 * ============================================================================
 */

/* --------------------------------------------------------------------------
   EDITABLE RESTAURANT CONFIGURATION
   Update WhatsApp number (with country code, e.g. "919876543210") when ready.
   Leave empty ("") to open a general WhatsApp share / Instagram fallback.
   -------------------------------------------------------------------------- */
const LYVRA_CONFIG = {
  restaurantName: "LYVRA Rooftop Café & Resto",
  location: "Sainikpuri, Hyderabad",
  whatsappNumber: "919281434284", // Editable: e.g., "919XXXXXXXXX" (no + or spaces)
  instagramUrl: "https://www.instagram.com/the_lyvra_rooftop/",
  mapsUrl: "https://maps.app.goo.gl/dgPhkiGteRysxEHq7"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialise Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Register GSAP & ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Check Reduced Motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Set current copyright year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Set default date in reservation form to today
  const resDateInput = document.getElementById("resDate");
  if (resDateInput) {
    const today = new Date().toISOString().split("T")[0];
    resDateInput.value = today;
    resDateInput.min = today;
  }

  // 3. Split Text Utility for Word-by-Word Reveals
  initTextSplitter();

  // 4. Run Preloader & Hero Entrance Sequence
  initPreloader(prefersReducedMotion);

  // 5. Navigation, Scroll Spy & Top Progress Bar
  initNavigation();

  // 6. Scroll-Triggered Reveals, Parallax & Pinned Horizontal Menu
  if (!prefersReducedMotion) {
    initScrollAnimations();
    initHorizontalMenu();
    initCustomCursor();
    initMagneticButtons();
  } else {
    // Ensure all elements are visible immediately if reduced motion is enabled
    gsap.set(".hero__media-wrap", { clipPath: "inset(0% 0% 0% 0% round 0px)" });
  }

  // 7. Interactive Modals, Lightbox & Celebration Pre-fill
  initMenuModal();
  initGalleryLightbox();
  initOccasionQuickSelect();
  initReservationForm();
});

/* ==========================================================================
   TEXT SPLITTER (Word-by-Word Wrapping)
   ========================================================================== */
function initTextSplitter() {
  const splitTargets = document.querySelectorAll('[data-split="words"]');

  splitTargets.forEach((el) => {
    const rawText = el.textContent.trim().replace(/\s+/g, " ");
    const words = rawText.split(" ");
    el.innerHTML = words
      .map(
        (word) =>
          `<span class="word-wrap"><span class="word-inner">${word}</span></span>`
      )
      .join(" ");
  });
}

/* ==========================================================================
   1. PRELOADER & HERO ENTRANCE SEQUENCE
   ========================================================================== */
function initPreloader(prefersReducedMotion) {
  const preloader = document.getElementById("preloader");
  const counterEl = document.getElementById("preloaderCounter");
  const barEl = document.getElementById("preloaderBar");

  if (!preloader) return;

  if (prefersReducedMotion) {
    preloader.style.display = "none";
    document.body.classList.remove("is-loading");
    return;
  }

  const progressObj = { value: 0 };
  const tl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = "none";
      document.body.classList.remove("is-loading");
      ScrollTrigger.refresh();
    }
  });

  // Step 1: Crest & Letter-by-letter LYVRA entrance
  tl.to(".preloader__crest", {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power3.out"
  })
    .to(
      ".preloader__letter",
      {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: "power4.out"
      },
      "-=0.3"
    )
    .to(
      ".preloader__tagline, .preloader__progress-wrap",
      {
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
      },
      "-=0.4"
    );

  // Step 2: Progress Counter 00% -> 100%
  tl.to(
    progressObj,
    {
      value: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        const current = Math.round(progressObj.value);
        if (counterEl) {
          counterEl.textContent = `${String(current).padStart(2, "0")}%`;
        }
        if (barEl) {
          barEl.style.width = `${current}%`;
        }
      }
    },
    "-=0.2"
  );

  // Step 3: Fade out loader content & split curtains
  tl.to(".preloader__content", {
    opacity: 0,
    y: -24,
    duration: 0.45,
    ease: "power3.in"
  })
    .to(
      ".preloader__curtain--top",
      {
        yPercent: -100,
        duration: 0.9,
        ease: "expo.inOut"
      },
      "-=0.1"
    )
    .to(
      ".preloader__curtain--bottom",
      {
        yPercent: 100,
        duration: 0.9,
        ease: "expo.inOut"
      },
      "<"
    );

  // Step 4: Hero Image Clip-Path & Headline Reveal
  tl.to(
    "#heroMediaWrap",
    {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      duration: 1.35,
      ease: "expo.out"
    },
    "-=0.65"
  )
    .to(
      "#heroImg",
      {
        scale: 1,
        duration: 1.8,
        ease: "power3.out"
      },
      "<"
    )
    .from(
      "#heroBadge",
      {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power3.out"
      },
      "-=1.2"
    )
    .from(
      "#heroTitle .word-inner",
      {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: "power4.out"
      },
      "-=1.0"
    )
    .from(
      "#heroSubtitle, #heroActions, #heroBottomBar",
      {
        opacity: 0,
        y: 24,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out"
      },
      "-=0.6"
    );
}

/* ==========================================================================
   NAVIGATION, MOBILE MENU & TOP PROGRESS BAR
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-nav__link");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  let lastScrollY = window.scrollY;
    // The hamburger only exists at <=1080px, so the header must never hide there
  const canHideHeader = window.matchMedia("(min-width: 1081px)");
  canHideHeader.addEventListener("change", () => header.classList.remove("is-hidden"));

  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;

      // Header glass state
      if (currentY > 60) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }

      // Smart hide/show on scroll direction (unless mobile menu is open)
      if (!mobileNav.classList.contains("is-open")) {
      if (canHideHeader.matches && currentY > lastScrollY && currentY > 280) {
          header.classList.add("is-hidden");
        } else {
          header.classList.remove("is-hidden");
        }
      }
      lastScrollY = currentY;

      // Update top scroll progress bar
      if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? currentY / docHeight : 0;
        scrollProgress.style.transform = `scaleX(${progress})`;
      }
    },
    { passive: true }
  );

  // Mobile Menu Toggle
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      });
    });
  }

  // Active Section Spy
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__link");

  window.addEventListener(
    "scroll",
    () => {
      let currentSectionId = "";
      const scrollPos = window.scrollY + 240;

      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
          currentSectionId = sec.getAttribute("id");
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${currentSectionId}`
        );
      });
    },
    { passive: true }
  );

  // Back to Top
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ==========================================================================
   GSAP SCROLL ANIMATIONS (Text Reveals, Staggered Cards & Parallax)
   ========================================================================== */
function initScrollAnimations() {
  // 1. Word-by-word Heading Reveals (excluding Hero which animates on load)
  const splitHeadings = document.querySelectorAll(
    'section:not(#hero) [data-split="words"]'
  );

  splitHeadings.forEach((heading) => {
    const words = heading.querySelectorAll(".word-inner");
    gsap.from(words, {
      yPercent: 105,
      opacity: 0,
      duration: 0.85,
      stagger: 0.04,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  });

  // 2. Fade-Up Elements (.reveal-up)
  const revealUps = document.querySelectorAll(".reveal-up");
  revealUps.forEach((el) => {
    gsap.from(el, {
      y: 38,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none"
      }
    });
  });

  // 3. Clip-Path Image Reveals (.reveal-clip)
  const revealClips = document.querySelectorAll(".reveal-clip");
  revealClips.forEach((item) => {
    gsap.fromTo(
      item,
      { clipPath: "inset(12% 8% 12% 8% round 16px)", opacity: 0.3 },
      {
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        opacity: 1,
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 85%"
        }
      }
    );
  });

  // 4. Image Parallax (.parallax-wrap > .parallax-img)
  const parallaxWraps = document.querySelectorAll(".parallax-wrap");
  parallaxWraps.forEach((wrap) => {
    const img = wrap.querySelector(".parallax-img");
    if (!img) return;

    gsap.fromTo(
      img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  });
}

/* ==========================================================================
   GSAP PINNED HORIZONTAL MENU GALLERY
   ========================================================================== */
function initHorizontalMenu() {
  const pinWrap = document.getElementById("menuPinWrap");
  const track = document.getElementById("menuTrack");
  const progressBar = document.getElementById("menuProgressBar");
  const pills = document.querySelectorAll(".menu-pill");
  const cards = document.querySelectorAll(".menu-card");

  if (!pinWrap || !track) return;

  // Use GSAP matchMedia so desktop/tablet pins smoothly and mobile uses native touch scroll
  const mm = gsap.matchMedia();

  mm.add("(min-width: 769px)", () => {
    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      return -(trackWidth - viewportWidth + 96);
    };

    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: pinWrap,
        start: "top top",
        end: () => `+=${Math.abs(getScrollAmount())}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Update progress bar
          if (progressBar) {
            progressBar.style.width = `${Math.max(15, self.progress * 100)}%`;
          }
          // Highlight active category pill
          const activeIndex = Math.min(
            cards.length - 1,
            Math.floor(self.progress * cards.length)
          );
          pills.forEach((pill, idx) => {
            pill.classList.toggle("is-active", idx === activeIndex);
          });
        }
      }
    });

    // Clicking a category pill scrolls smoothly to that card's position in the pinned timeline
    pills.forEach((pill, index) => {
      pill.addEventListener("click", () => {
        const st = tween.scrollTrigger;
        if (!st) return;
        const targetProgress = index / Math.max(1, cards.length - 1);
        const targetScroll = st.start + (st.end - st.start) * targetProgress;
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      });
    });
  });

  // Mobile pill click scrolls the horizontal container
  mm.add("(max-width: 768px)", () => {
    const viewport = document.querySelector(".menu-track-viewport");
    pills.forEach((pill, index) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        const card = cards[index];
        if (card && viewport) {
          viewport.scrollTo({
            left: card.offsetLeft - 20,
            behavior: "smooth"
          });
        }
      });
    });
  });
}

/* ==========================================================================
   CUSTOM CURSOR & MAGNETIC BUTTONS (Desktop)
   ========================================================================== */
function initCustomCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");

  if (!dot || !ring || !window.matchMedia("(pointer: fine)").matches) return;

  const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
  const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
  const xRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
  const yRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });

  window.addEventListener("mousemove", (e) => {
    xDot(e.clientX);
    yDot(e.clientY);
    xRing(e.clientX);
    yRing(e.clientY);
  });

  const interactiveElements = document.querySelectorAll(
    "a, button, .gallery-item, .menu-card, input, select, textarea"
  );

  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hovered"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hovered"));
  });
}

function initMagneticButtons() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const magnets = document.querySelectorAll(".magnetic-btn");
  magnets.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: relX * 0.22,
        y: relY * 0.22,
        duration: 0.35,
        ease: "power2.out"
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.4)"
      });
    });
  });
}

/* ==========================================================================
   MODALS, GALLERY LIGHTBOX & CELEBRATION/EVENT QUICK-SELECT
   ========================================================================== */
function initMenuModal() {
  const openBtn = document.getElementById("openFullMenuBtn");
  const modal = document.getElementById("menuModal");
  if (!openBtn || !modal) return;

  const closeTriggers = modal.querySelectorAll("[data-close-modal]");

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openModal);
  closeTriggers.forEach((btn) => btn.addEventListener("click", closeModal));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (!lightbox || !lightboxImg) return;

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.getAttribute("data-caption") || "";
      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = caption;

      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

function initOccasionQuickSelect() {
  const occasionSelect = document.getElementById("resOccasion");
  const contactSection = document.getElementById("contact");
  const triggers = document.querySelectorAll(".celeb-inquire-btn, .event-book-btn");

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const occasion = btn.getAttribute("data-occasion");
      if (occasionSelect && occasion) {
        occasionSelect.value = occasion;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          const nameInput = document.getElementById("guestName");
          if (nameInput) nameInput.focus();
        }, 750);
      }
    });
  });
}

/* ==========================================================================
   WHATSAPP TABLE RESERVATION CONCIERGE
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const toast = document.getElementById("reservationToast");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const guestName = document.getElementById("guestName").value.trim();
    const guestCount = document.getElementById("guestCount").value;
    const resDate = document.getElementById("resDate").value;
    const resTime = document.getElementById("resTime").value;
    const resOccasion = document.getElementById("resOccasion").value;
    const resNotes = document.getElementById("resNotes").value.trim();

    if (!guestName) {
      document.getElementById("guestName").focus();
      return;
    }

   const messageLines = [
    `*LYVRA ROOFTOP CAFE*`,
    `*TABLE RESERVATION CONFIRMATION*`,
    ``,
    `Sainikpuri, Hyderabad`,
    ``,
    `━━━━━━━━━━━━━━━━━━━━`,
    ``,
    `*GUEST DETAILS*`,
    ``,
    `*Name:* ${guestName}`,
    `*Guests:* ${guestCount}`,
    `*Date:* ${resDate}`,
    `*Time:* ${resTime}`,
    `*Occasion:* ${resOccasion}`,
];

if (resNotes) {
    messageLines.push(`*Special Notes:* ${resNotes}`);
}

messageLines.push(``);
messageLines.push(`━━━━━━━━━━━━━━━━━━━━`);
messageLines.push(``);
messageLines.push(`*Thank you for choosing LYVRA!*`);
messageLines.push(`We look forward to welcoming you.`);
    const encodedMessage = encodeURIComponent(messageLines.join("\n"));

    // Show confirmation toast
    if (toast) {
      toast.classList.add("is-visible");
      setTimeout(() => toast.classList.remove("is-visible"), 4500);
    }

    // Open WhatsApp with configured phone number (or general WhatsApp share if number is left blank for editing)
    const cleanPhone = LYVRA_CONFIG.whatsappNumber.replace(/\D/g, "");
    const whatsappUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodedMessage}`
      : `https://api.whatsapp.com/send?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}