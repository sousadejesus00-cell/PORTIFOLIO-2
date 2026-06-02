document.addEventListener("DOMContentLoaded", () => {
  // WordsPullUp Component Logic
  const titleContainer = document.getElementById("hero-title");
  const text = "Meu Portfólio";
  const words = text.split(" ");
  
  words.forEach((word, i) => {
    const isLast = i === words.length - 1;
    
    // Create motion.span equivalent
    const span = document.createElement("span");
    span.className = "word-span inline-block relative";
    span.style.marginRight = isLast ? "0" : "0.25em";
    span.style.transitionDuration = "0.6s";
    span.style.transitionDelay = `${i * 0.08}s`;
    
    // Text node
    span.textContent = word;
    
    // Add asterisk if it's the last word
    if (isLast) {
      const asterisk = document.createElement("span");
      asterisk.className = "absolute top-[0.65em] -right-[0.3em] text-[0.31em]";
      asterisk.textContent = "*";
      span.appendChild(asterisk);
    }
    
    titleContainer.appendChild(span);
  });

  // Intersection Observer to trigger animations (useInView equivalent)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        
        // Handle generic animated elements (<p> and <button>)
        if (entry.target.classList.contains("animate-element")) {
          const delay = entry.target.getAttribute("data-delay") || "0";
          const duration = entry.target.getAttribute("data-duration") || "0.6";
          
          entry.target.style.transitionDelay = `${delay}s`;
          entry.target.style.transitionDuration = `${duration}s`;
          entry.target.classList.add("is-visible");
        }
        
        // Handle WordsPullUp staggered animation
        if (entry.target.id === "hero-title") {
          const spans = entry.target.querySelectorAll(".word-span");
          spans.forEach(span => span.classList.add("is-visible"));
        }
        
        // trigger once
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Observe elements
  document.querySelectorAll(".animate-element, #hero-title").forEach(el => {
    observer.observe(el);
  });
});
