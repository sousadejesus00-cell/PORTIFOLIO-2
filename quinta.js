const services = [
    "Prime",
    "Saga Nissan",
    "Tabacaria Hash",
    "Prime Contabilidade",
    "Saga Jeep"
];

let activeIndex = 0;

function initHoverSlider() {
    const listContainer = document.getElementById('services-list');
    
    services.forEach((text, index) => {
        const itemWrapper = document.createElement('span');
        itemWrapper.className = "relative inline-block origin-bottom overflow-hidden cursor-pointer text-4xl font-bold uppercase tracking-tighter";
        itemWrapper.dataset.index = index;
        
        // Split text into words and chars to support spaces
        const words = text.split(" ");
        words.forEach((word, wIndex) => {
            const chars = word.split("");
            chars.forEach((char) => {
                const charWrap = document.createElement('span');
                charWrap.className = "char-wrap";
                
                const charBg = document.createElement('span');
                charBg.className = "char-bg";
                charBg.innerHTML = char;
                
                const charFg = document.createElement('span');
                charFg.className = "char-fg";
                charFg.innerHTML = char;
                
                charWrap.appendChild(charBg);
                charWrap.appendChild(charFg);
                itemWrapper.appendChild(charWrap);
            });
            
            // Add space between words
            if (wIndex < words.length - 1) {
                const spaceWrap = document.createElement('span');
                spaceWrap.className = "char-wrap";
                spaceWrap.innerHTML = '<span class="char-bg">&nbsp;</span><span class="char-fg">&nbsp;</span>';
                itemWrapper.appendChild(spaceWrap);
            }
        });
        
        listContainer.appendChild(itemWrapper);
        
        // Hover Logic
        itemWrapper.addEventListener('mouseenter', () => {
            if (activeIndex === index) return;
            const prevIndex = activeIndex;
            activeIndex = index;
            
            animateItem(itemWrapper, true);
            
            // Reset previous
            const prevItem = listContainer.children[prevIndex];
            if (prevItem) animateItem(prevItem, false);
            
            // Image transition
            const currentImg = document.getElementById(`img-${index}`);
            const prevImg = document.getElementById(`img-${prevIndex}`);
            
            if (prevImg) {
                gsap.to(prevImg, {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
                    duration: 0.8,
                    ease: "power3.inOut"
                });
            }
            if (currentImg) {
                gsap.fromTo(currentImg, {
                    clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
                }, {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                    duration: 0.8,
                    ease: "power3.inOut"
                });
            }
        });

        // Click Logic
        itemWrapper.addEventListener('click', () => {
            const isAlreadyActive = (activeIndex === index);
            
            if (!isAlreadyActive) {
                const prevIndex = activeIndex;
                activeIndex = index;
                
                animateItem(itemWrapper, true);
                
                // Reset previous
                const prevItem = listContainer.children[prevIndex];
                if (prevItem) animateItem(prevItem, false);
                
                // Image transition
                const currentImg = document.getElementById(`img-${index}`);
                const prevImg = document.getElementById(`img-${prevIndex}`);
                
                if (prevImg) {
                    gsap.to(prevImg, {
                        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
                        duration: 0.8,
                        ease: "power3.inOut"
                    });
                }
                if (currentImg) {
                    gsap.fromTo(currentImg, {
                        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
                    }, {
                        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                        duration: 0.8,
                        ease: "power3.inOut"
                    });
                }
            }
            
            // Show respective image in Lightbox Modal
            const currentImg = document.getElementById(`img-${index}`);
            if (currentImg) {
                const img = currentImg.querySelector('img');
                const lightbox = document.getElementById('lightbox');
                const lightboxImg = document.getElementById('lightbox-img');
                if (img && lightbox && lightboxImg) {
                    lightboxImg.src = img.src;
                    lightbox.classList.add('active');
                }
            }
        });
    });
    
    // Initial active state
    if (listContainer.children[0]) {
        animateItem(listContainer.children[0], true);
        gsap.set("#img-0", { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" });
    }
}

function animateItem(itemWrapper, isActive) {
    const charWraps = itemWrapper.querySelectorAll('.char-wrap');
    
    charWraps.forEach((wrap, i) => {
        const bg = wrap.querySelector('.char-bg');
        const fg = wrap.querySelector('.char-fg');
        
        gsap.to(bg, {
            y: isActive ? "-110%" : "0%",
            duration: 0.3,
            delay: i * 0.025,
            ease: "power3.inOut"
        });
        
        gsap.to(fg, {
            y: isActive ? "0%" : "110%",
            duration: 0.3,
            delay: i * 0.025,
            ease: "power3.inOut"
        });
    });
}

function initLightbox() {
    const wrappers = document.querySelectorAll('.slide-image-wrapper');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');

    wrappers.forEach((wrapper, idx) => {
        wrapper.addEventListener('click', () => {
            if (idx === activeIndex) {
                const img = wrapper.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightbox.classList.add('active');
                }
            }
        });
    });

    function closeLightboxModal() {
        lightbox.classList.remove('active');
    }

    closeLightbox.addEventListener('click', closeLightboxModal);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightboxModal();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightboxModal();
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    // Initial page transition
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('reverse') === 'true') {
        pageEnterFromTop();
        window.history.replaceState({}, document.title, window.location.pathname);
    } else {
        pageEnterFromBelow();
    }

    initHoverSlider();
    initLightbox();
    
    // Scroll logic to navigate back to page 4 or forward to page 6
    let accumulatedScrollUp = 0;
    let accumulatedScrollDown = 0;
    let isNavigating = false;
    
    window.addEventListener('wheel', (e) => {
        // Don't scroll navigate if lightbox is open
        if (document.getElementById('lightbox') && document.getElementById('lightbox').classList.contains('active')) return;
        
        if (isNavigating) return;
        
        if (e.deltaY < 0) {
            accumulatedScrollDown = 0;
            accumulatedScrollUp += e.deltaY;
            if (accumulatedScrollUp < -150) {
                isNavigating = true;
                pageExitToTop("trasceder pagina.html?reverse=true");
            }
        } else if (e.deltaY > 0) {
            accumulatedScrollUp = 0;
            accumulatedScrollDown += e.deltaY;
            if (accumulatedScrollDown > 150) {
                isNavigating = true;
                pageExitToBack("social-media.html");
            }
        } else {
            accumulatedScrollUp = 0;
            accumulatedScrollDown = 0;
        }
    }, { passive: true });

    // Touch support for navigation
    let touchStartY = 0;
    window.addEventListener("touchstart", (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    
    window.addEventListener("touchend", (e) => {
        // Don't scroll navigate if lightbox is open
        if (document.getElementById('lightbox') && document.getElementById('lightbox').classList.contains('active')) return;
        if (isNavigating) return;
        
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchStartY - touchEndY; // positive = swipe up = scroll down (forward)
        
        if (deltaY > 100) { // swipe up (forward)
            isNavigating = true;
            pageExitToBack("social-media.html");
        } else if (deltaY < -100) { // swipe down (backward)
            isNavigating = true;
            pageExitToTop("trasceder pagina.html?reverse=true");
        }
    }, { passive: true });
});
