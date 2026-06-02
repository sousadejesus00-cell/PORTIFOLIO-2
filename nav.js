// Navigation header logic for sliding cursor tab bar (auto-injected)

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inject Styles
  const style = document.createElement("style");
  style.textContent = `
    .nav-container {
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 100;
      background: rgba(9, 9, 11, 0.6);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 100px;
      padding: 6px;
      display: flex;
      gap: 4px;
      box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.4);
      transition: all 0.3s ease;
    }

    .nav-link {
      position: relative;
      padding: 10px 20px;
      font-size: 13px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.6);
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      border-radius: 100px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 2;
    }

    .nav-link:hover {
      color: rgba(255, 255, 255, 1);
    }

    .nav-link.active {
      color: #000;
    }

    .nav-indicator {
      position: absolute;
      top: 6px;
      left: 0;
      height: calc(100% - 12px);
      background: white;
      border-radius: 100px;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1;
      pointer-events: none;
    }

    /* Ocultar a nav no mobile */
    @media (max-width: 768px) {
      .nav-container {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);

  const navTargets = [
    { title: "Início", path: "pagina inicial.html" },
    { title: "Habilidades", path: "habilidades.html" },
    { title: "Transcender", path: "trasceder pagina.html" },
    { title: "Design", path: "design.html" },
    { title: "Social", path: "social-media.html" },
    { title: "Web Design", path: "web-design.html" },
    { title: "Identidade", path: "identidade-visual.html" },
    { title: "Preços", path: "precificacao.html" }
  ];

  // 3. Construct HTML
  let currentPath = window.location.pathname.split('/').pop() || "pagina inicial.html";
  
  // Special cases if filenames differ slightly
  if (currentPath === "index.html") currentPath = "pagina inicial.html";

  const navHTML = `
    <nav class="nav-container" id="main-nav">
      <div class="nav-indicator" id="nav-indicator"></div>
      ${navTargets.map(target => `
        <a href="${target.path}" class="nav-link ${currentPath === target.path ? 'active' : ''}" data-path="${target.path}">
          ${target.title}
        </a>
      `).join('')}
    </nav>
  `;

  document.body.insertAdjacentHTML('afterbegin', navHTML);

  // 4. Setup Indicator Logic
  const indicator = document.getElementById("nav-indicator");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateIndicator(activeElement) {
    if (!activeElement || !indicator) return;
    
    const container = document.getElementById("main-nav");
    const containerRect = container.getBoundingClientRect();
    const elementRect = activeElement.getBoundingClientRect();
    
    const leftPos = elementRect.left - containerRect.left;
    
    indicator.style.width = \`\${elementRect.width}px\`;
    indicator.style.transform = \`translateX(\${leftPos}px)\`;
  }

  // Set initial indicator position
  setTimeout(() => {
    const activeLink = document.querySelector(".nav-link.active") || navLinks[0];
    updateIndicator(activeLink);
  }, 50);

  // Hover effects
  navLinks.forEach(link => {
    link.addEventListener("mouseenter", (e) => {
      updateIndicator(e.target);
    });
  });

  // Reset to active on mouse leave
  const navContainer = document.getElementById("main-nav");
  if (navContainer) {
    navContainer.addEventListener("mouseleave", () => {
      const activeLink = document.querySelector(".nav-link.active");
      if (activeLink) updateIndicator(activeLink);
    });
  }
});
