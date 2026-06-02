// ═══════════════════════════════════════════════════════════════
//  sexta.js  —  "PEEL OFF" NAVIGATION EFFECT (3 Sections)
// ═══════════════════════════════════════════════════════════════

document.addEventListener("DOMContentLoaded", () => {
  let currentState = 1; // 1: video, 2: spline, 3: space
  let isNavigating = false;
  let accumulatedScrollDown = 0;
  let accumulatedScrollUp = 0;

  // ─────────────────────────────────────────────────────────────
  // TEXT ANIMATIONS & VIDEO LOGIC
  // ─────────────────────────────────────────────────────────────
  const titleEl = document.getElementById("page-title");
  let letters = [];
  if (titleEl) {
    const originalText = titleEl.textContent.trim();
    titleEl.innerHTML = "";
    const words = originalText.split(" ");
    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement("span");
      wordSpan.style.display = "inline-block";
      wordSpan.style.whiteSpace = "nowrap";
      
      Array.from(word).forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = 0;
        span.style.display = "inline-block";
        wordSpan.appendChild(span);
        letters.push(span);
      });
      
      titleEl.appendChild(wordSpan);
      
      if (wIdx < words.length - 1) {
        const spaceSpan = document.createElement("span");
        spaceSpan.innerHTML = "&nbsp;";
        spaceSpan.style.display = "inline-block";
        titleEl.appendChild(spaceSpan);
      }
    });
  }

  const videoCard = document.getElementById("video-card-container");
  const videoEl = document.getElementById("prime-video");
  const hoverOverlay = document.getElementById("hover-overlay");

  if (videoCard && videoEl && hoverOverlay) {
    videoCard.addEventListener("mouseenter", () => {
      videoEl.play();
      gsap.to(videoEl, { scale: 1.05, duration: 0.8, ease: "power2.out" });
      gsap.to(hoverOverlay, { opacity: 0, duration: 0.3 });
    });
    videoCard.addEventListener("mouseleave", () => {
      videoEl.pause();
      gsap.to(videoEl, { scale: 1.0, duration: 0.8, ease: "power2.out" });
      gsap.to(hoverOverlay, { opacity: 1, duration: 0.3 });
    });
  }

  // Handle returning from the next page (identidade-visual.html)
  const urlParams = new URLSearchParams(window.location.search);
  const isReverse = urlParams.get("reverse") === "true";

  if (isReverse) {
    currentState = 2;
    // To see section 2, section 1 must be peeled off.
    gsap.set("#section-1", { y: "-100%" });
    gsap.set("#section-2", { y: "0%" });
    
    // Zoom out from space animation - fluid GSAP entry
    gsap.set("body", { scale: 0.9, opacity: 0 });
    gsap.to("body", { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out", clearProps: "transform,opacity" });
    window.history.replaceState({}, document.title, window.location.pathname);
  } else {
    // Normal entry from previous page (social-media.html) - instant page load
    gsap.set("#section-1", { y: "0%" });
    gsap.set("#section-2", { y: "0%" });
    
    gsap.set("body", { clearProps: "transform,opacity" });
    
    // Animate texts in section-1
    if (letters.length > 0) {
      gsap.fromTo(letters, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "back.out(2)", delay: 0.1 });
    }
    gsap.fromTo("#page-intro", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out", delay: 0.5 });
    gsap.fromTo("#video-card-container", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.7 });
  }

  // ─────────────────────────────────────────────────────────────
  // NAVIGATION LOGIC (Wheel Interception)
  // ─────────────────────────────────────────────────────────────
  window.addEventListener('wheel', (e) => {
    if (isNavigating) return;
    e.preventDefault();

    if (e.deltaY > 0) { // scroll down (PEEL OFF)
      accumulatedScrollUp = 0;
      accumulatedScrollDown += e.deltaY;
      if (accumulatedScrollDown > 300) {
        accumulatedScrollDown = 0;
        if (currentState === 1) {
          currentState = 2;
          // Section 1 peels off upwards, revealing Section 2 underneath
          gsap.to("#section-1", { y: "-100%", duration: 1.4, ease: "power2.inOut" });
          
          gsap.fromTo("#section-2 .pointer-events-auto", 
            { opacity: 0, x: -30 }, 
            { opacity: 1, x: 0, duration: 1, ease: "power2.out", delay: 0.8, stagger: 0.3 }
          );

        } else if (currentState === 2) {
          isNavigating = true;
          // Section 2 slides backwards (zooms out/scales down)
          gsap.to("body", { scale: 0.85, opacity: 0, duration: 1.2, ease: "power2.inOut", onComplete: () => { window.location.href = "identidade-visual.html"; } });
        }
      }
    } else if (e.deltaY < 0) { // scroll up (PULL DOWN)
      accumulatedScrollDown = 0;
      accumulatedScrollUp += Math.abs(e.deltaY);
      if (accumulatedScrollUp > 300) {
        accumulatedScrollUp = 0;
        if (currentState === 2) {
          currentState = 1;
          // Section 1 comes back down over Section 2
          gsap.to("#section-1", { y: "0%", duration: 1.4, ease: "power2.inOut" });
          
          if (letters.length > 0) {
            gsap.fromTo(letters, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "back.out(2)", delay: 0.8 });
          }
          gsap.fromTo("#page-intro", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out", delay: 1.4 });
          gsap.fromTo("#video-card-container", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 1.6 });

        } else if (currentState === 1) {
          isNavigating = true;
          // Go back to previous page (social-media.html) - instant transition
          window.location.href = "social-media.html?reverse=true";
        }
      }
    }
  }, { passive: false });

  let touchStartY = 0;
  window.addEventListener("touchstart", (e) => { touchStartY = e.touches[0].clientY; });
  window.addEventListener("touchend", (e) => {
    if (isNavigating) return;
    const deltaY = e.changedTouches[0].clientY - touchStartY;
    
    if (deltaY < -100) { // swipe up (scroll down = PEEL OFF)
      if (currentState === 1) {
        currentState = 2;
        gsap.to("#section-1", { y: "-100%", duration: 1.4, ease: "power2.inOut" });

        gsap.fromTo("#section-2 .pointer-events-auto", 
          { opacity: 0, x: -30 }, 
          { opacity: 1, x: 0, duration: 1, ease: "power2.out", delay: 0.8, stagger: 0.3 }
        );

      } else if (currentState === 2) {
        isNavigating = true;
        // Section 2 slides backwards (zooms out/scales down)
        gsap.to("body", { scale: 0.85, opacity: 0, duration: 1.2, ease: "power2.inOut", onComplete: () => { window.location.href = "identidade-visual.html"; } });
      }
    } else if (deltaY > 100) { // swipe down (scroll up = PULL DOWN)
      if (currentState === 2) {
        currentState = 1;
        gsap.to("#section-1", { y: "0%", duration: 1.4, ease: "power2.inOut" });

        if (letters.length > 0) {
          gsap.fromTo(letters, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "back.out(2)", delay: 0.8 });
        }
        gsap.fromTo("#page-intro", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out", delay: 1.4 });
        gsap.fromTo("#video-card-container", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 1.6 });

      } else if (currentState === 1) {
        isNavigating = true;
        window.location.href = "social-media.html?reverse=true";
      }
    }
  });

  // ─────────────────────────────────────────────────────────────
  // FIX SPLINE WATERMARKS
  // ─────────────────────────────────────────────────────────────
  const suppressWarnings = () => {
    document.querySelectorAll('spline-viewer').forEach((viewer) => {
      if (viewer.shadowRoot) {
        if (!viewer.shadowRoot.querySelector('#hide-warnings-style')) {
          const style = document.createElement('style');
          style.id = 'hide-warnings-style';
          style.textContent = `
            #warning, .warning, [id*="warning"], [class*="warning"],
            #file-protocol-warning, .file-protocol-warning,
            #error, .error, [id*="error"], [class*="error"],
            #local-warning, .local-warning,
            #logo, a#logo, #logo-container, .logo, a[href*="spline.design"],
            div[style*="background-color: rgb(255, 230, 230)"],
            div[style*="background-color: rgb(255, 200, 200)"],
            div[style*="z-index: 1000"] {
              display: none !important;
              visibility: hidden !important;
              opacity: 0 !important;
              pointer-events: none !important;
            }
          `;
          viewer.shadowRoot.appendChild(style);
        }

        // Direct removal of logo elements
        viewer.shadowRoot.querySelectorAll('a').forEach(a => {
          if (a.href && a.href.includes('spline.design')) {
            a.remove();
          }
        });
        viewer.shadowRoot.querySelectorAll('#logo, [id*="logo"], [class*="logo"]').forEach(el => {
          el.remove();
        });

        viewer.shadowRoot.querySelectorAll('div').forEach(div => {
          const text = div.textContent.toLowerCase();
          if (text.includes('locally') || text.includes('web server') || text.includes('protocol') || text.includes('warning')) {
            div.style.display = 'none';
            div.style.pointerEvents = 'none';
          }
        });
      }
    });
  };
  setInterval(suppressWarnings, 100);
});
