document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 2. Entrance Animation with GSAP
  if (typeof gsap !== "undefined") {
    // Fade in Title and subtitle
    gsap.from("#features-header", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out"
    });

    // Stagger cards from bottom with subtle rotation/scale
    gsap.from(".custom-card", {
      opacity: 0,
      y: 40,
      scale: 0.98,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.2
    });
  }

  // 3. Dark/Light Mode Switcher Logic
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  if (themeToggleBtn) {
    // Check local storage or system preference
    const isLightTheme = localStorage.getItem('color-theme') === 'light' || 
      (!('color-theme' in localStorage) && !window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isLightTheme) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
      // Toggle dark class
      if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('color-theme', 'light');
      } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('color-theme', 'dark');
      }
    });
  }
});
