document.addEventListener("DOMContentLoaded", () => {
    const IMAGES = [
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.27 (3).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.27 (4).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.27 (5).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.27 (6).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.28 (4).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.28 (5).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.28 (6).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.28 (7).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.28 (8).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.29 (3).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.29 (4).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.29 (5).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 11.03.29 (6).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 16.48.21.jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 17.43.24 (1).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 17.43.25 (2).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 18.45.32 (2).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 18.45.32 (3).jpeg",
        "assentes 02/WhatsApp Image 2026-04-27 at 18.45.33 (1).jpeg"
    ];

    const TOTAL_IMAGES = 19;
    const MAX_SCROLL = 2000;
    
    let containerSize = { width: window.innerWidth, height: window.innerHeight };
    window.addEventListener('resize', () => {
        containerSize = { width: window.innerWidth, height: window.innerHeight };
    });

    const cardsContainer = document.getElementById("cards-container");
    const introText = document.getElementById("intro-text");
    const arcContent = document.getElementById("arc-content");

    // Scatter Positions Initial
    const scatterPositions = IMAGES.map(() => ({
        x: (Math.random() - 0.5) * 1500,
        y: (Math.random() - 0.5) * 1000,
        rotation: (Math.random() - 0.5) * 180,
        scale: 0.6,
        opacity: 0,
    }));

    // Create DOM Elements
    const cards = [];
    IMAGES.slice(0, TOTAL_IMAGES).forEach((src, i) => {
        const card = document.createElement("div");
        card.className = "flip-card";
        
        card.innerHTML = `
            <div class="flip-card-inner">
                <div class="flip-card-front">
                    <img src="${src}" alt="hero-${i}">
                    <div class="overlay"></div>
                </div>
                <div class="flip-card-back">
                    <p class="view-text">View</p>
                    <p class="details-text">Details</p>
                </div>
            </div>
        `;
        cardsContainer.appendChild(card);
        cards.push({
            el: card,
            current: { x: 0, y: 0, rotation: 0, scale: 1, opacity: 0 },
            target: { x: 0, y: 0, rotation: 0, scale: 1, opacity: 0 }
        });
    });

    // Intro Phase Logic
    let introPhase = "scatter"; // "scatter", "line", "circle"
    setTimeout(() => introPhase = "line", 500);
    setTimeout(() => introPhase = "circle", 2500);

    // Virtual Scroll Logic
    const urlParams = new URLSearchParams(window.location.search);
    const isReverse = urlParams.get('reverse') === 'true';

    let targetScroll = isReverse ? MAX_SCROLL : 0;
    let currentScroll = isReverse ? MAX_SCROLL : 0;
    let isTransitioning = isReverse;
    
    if (isReverse) {
        gsap.set("#virtual-scroll-container", { opacity: 0, scale: 1.5, filter: "blur(20px)" });
        gsap.set("video, .noise-overlay", { opacity: 0 });
        
        gsap.to("#virtual-scroll-container", { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power2.out", onComplete: () => { isTransitioning = false; }});
        gsap.to("video", { opacity: 1, duration: 1.5, ease: "power2.out" });
        gsap.to(".noise-overlay", { opacity: 0.7, duration: 1.5, ease: "power2.out" });
        
        // Remove param da URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    
    function checkTransition() {
        if (targetScroll >= MAX_SCROLL && !isTransitioning) {
            isTransitioning = true;
            pageExitToBack("habilidades.html");
        }
    }
    
    // Prevent default scrolling and capture wheel events
    window.addEventListener("wheel", (e) => {
        if (isTransitioning) return;
        e.preventDefault();
        targetScroll = Math.min(Math.max(targetScroll + e.deltaY, 0), MAX_SCROLL);
        checkTransition();
    }, { passive: false });

    // Touch support for scroll
    let touchStartY = 0;
    window.addEventListener("touchstart", (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: false });
    
    window.addEventListener("touchmove", (e) => {
        if (isTransitioning) return;
        e.preventDefault();
        const touchY = e.touches[0].clientY;
        const deltaY = touchStartY - touchY;
        touchStartY = touchY;
        targetScroll = Math.min(Math.max(targetScroll + deltaY, 0), MAX_SCROLL);
        checkTransition();
    }, { passive: false });

    // Mouse Parallax Logic
    let targetMouseX = 0;
    let currentMouseX = 0;
    document.addEventListener("mousemove", (e) => {
        const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouseX = normalizedX * 100;
    });

    // Helper Math Function
    const lerp = (start, end, t) => start * (1 - t) + end * t;

    // Animation Loop
    function render() {
        // Smooth scroll and mouse with lerp (acts like spring damping)
        currentScroll = lerp(currentScroll, targetScroll, 0.05);
        currentMouseX = lerp(currentMouseX, targetMouseX, 0.05);

        // Calculate morph progress based on scroll (0 to 500 maps to 0 to 1)
        let morphValue = Math.max(0, Math.min(currentScroll / 500, 1));

        // Calculate scroll rotation (500 to 2000 maps to 0 to 360)
        let rotateValue = Math.max(0, Math.min((currentScroll - 500) / 1500, 1)) * 360;

        // Intro text opacity & position
        if (introPhase === "circle" && morphValue < 0.5) {
            introText.style.opacity = 1 - morphValue * 2;
            introText.style.filter = `blur(0px)`;
            introText.style.transform = `translate(-50%, -50%) translateY(0px)`;
        } else {
            introText.style.opacity = 0;
            introText.style.filter = `blur(10px)`;
        }

        // Arc content opacity
        if (morphValue > 0.8) {
            let p = (morphValue - 0.8) / 0.2; // 0 to 1
            arcContent.style.opacity = p;
            arcContent.style.transform = `translate(-50%, ${20 * (1 - p)}px)`;
        } else {
            arcContent.style.opacity = 0;
        }

        // Calculate targets for each card
        cards.forEach((c, i) => {
            if (introPhase === "scatter") {
                c.target = scatterPositions[i];
            } else if (introPhase === "line") {
                const lineSpacing = 70;
                const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
                const lineX = i * lineSpacing - lineTotalWidth / 2 + 35;
                c.target = { x: lineX, y: 0, rotation: 0, scale: 1, opacity: 1 };
            } else {
                const isMobile = containerSize.width < 768;
                const minDimension = Math.min(containerSize.width, containerSize.height);

                // Circle Position
                const circleRadius = Math.min(minDimension * 0.35, 350);
                const circleAngle = (i / TOTAL_IMAGES) * 360;
                const circleRad = (circleAngle * Math.PI) / 180;
                const circlePos = {
                    x: Math.cos(circleRad) * circleRadius,
                    y: Math.sin(circleRad) * circleRadius,
                    rotation: circleAngle + 90,
                };

                // Bottom Arc Position
                const baseRadius = Math.min(containerSize.width, containerSize.height * 1.5);
                const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
                
                // Adjusting arcApexY so it appears correctly on screen
                const arcApexY = containerSize.height * (isMobile ? -0.1 : -0.2); 
                const arcCenterY = arcApexY + arcRadius;

                const spreadAngle = isMobile ? 100 : 130;
                const startAngle = -90 - (spreadAngle / 2);
                const step = spreadAngle / (TOTAL_IMAGES - 1);

                const scrollProgress = Math.min(Math.max(rotateValue / 360, 0), 1);
                const maxRotation = spreadAngle * 2.5;
                const boundedRotation = -scrollProgress * maxRotation;

                const currentArcAngle = startAngle + (i * step) + boundedRotation;
                const arcRad = (currentArcAngle * Math.PI) / 180;

                const arcPos = {
                    x: Math.cos(arcRad) * arcRadius + currentMouseX,
                    y: Math.sin(arcRad) * arcRadius + arcCenterY,
                    rotation: currentArcAngle + 90,
                    scale: isMobile ? 1.4 : 1.8,
                };

                // Morphing between Circle and Arc based on scroll
                c.target = {
                    x: lerp(circlePos.x, arcPos.x, morphValue),
                    y: lerp(circlePos.y, arcPos.y, morphValue),
                    rotation: lerp(circlePos.rotation, arcPos.rotation, morphValue),
                    scale: lerp(1, arcPos.scale, morphValue),
                    opacity: 1,
                };
            }

            // Apply lerp for springy feel on cards
            c.current.x = lerp(c.current.x, c.target.x, 0.08);
            c.current.y = lerp(c.current.y, c.target.y, 0.08);
            c.current.rotation = lerp(c.current.rotation, c.target.rotation, 0.08);
            c.current.scale = lerp(c.current.scale, c.target.scale, 0.08);
            c.current.opacity = lerp(c.current.opacity, c.target.opacity, 0.08);

            // Apply to DOM
            c.el.style.transform = `translate(${c.current.x}px, ${c.current.y}px) rotate(${c.current.rotation}deg) scale(${c.current.scale})`;
            c.el.style.opacity = c.current.opacity;
        });

        requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
});
