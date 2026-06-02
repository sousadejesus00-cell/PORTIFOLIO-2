const timelineData = [
  { id: 1, title: "SOCIAL MEDIA", date: "Ativo", content: "Social Media Completo: Estratégia de conteúdo, gestão de perfil e conexão com a audiência.", category: "Social", icon: "smartphone", relatedIds: [2, 4], status: "completed", energy: 90 },
  { id: 2, title: "DESIGN", date: "Ativo", content: "Design Completo: Identidade visual, layouts premium e direção criativa.", category: "Design", icon: "pen-tool", relatedIds: [1, 3], status: "in-progress", energy: 98 },
  { id: 3, title: "WEB DESIGN", date: "Ativo", content: "Web Design Criativo: Interfaces modernas, sites responsivos e experiências digitais.", category: "Web", icon: "layout", relatedIds: [2], status: "completed", energy: 70 },
  { id: 4, title: "IDENTIDADE VISUAL", date: "Ativo", content: "Identidade Visual Completa: Estética de marca, tipografia e comunicação visual estratégica.", category: "Branding", icon: "palette", relatedIds: [2, 1], status: "in-progress", energy: 80 }
];

let activeNodeId = null;
let rotationAngle = 0;
let autoRotate = true;
let pulseEffect = {};
let expandedItems = {};

let targetRotation = 0;
let isAnimatingToCenter = false;

const nodesContainer = document.getElementById('nodes-container');
const nodesMap = {};

function getStatusStyles(status) {
    switch (status) {
        case "completed": return "text-white bg-black border-white";
        case "in-progress": return "text-black bg-white border-black";
        case "pending": return "text-white bg-black/40 border-white/50";
        default: return "text-white bg-black/40 border-white/50";
    }
}

function getStatusText(status) {
    if (status === "completed") return "CONCLUÍDO";
    if (status === "in-progress") return "EM ANDAMENTO";
    return "PENDENTE";
}

function buildCard(item) {
    let relatedButtons = "";
    if (item.relatedIds.length > 0) {
        relatedButtons = item.relatedIds.map(relId => {
            const relItem = timelineData.find(i => i.id === relId);
            return `<button onclick="event.stopPropagation(); window.toggleItem(${relId})" class="flex items-center h-6 px-2 text-xs border border-white/20 bg-transparent hover:bg-white/10 text-white/80 hover:text-white transition-all">${relItem.title} <i data-lucide="arrow-right" class="ml-1 w-2 h-2 text-white/60"></i></button>`;
        }).join('');
    }
    
    return `
    <div class="absolute top-20 left-1/2 -translate-x-1/2 w-64 bg-black/90 backdrop-blur-lg border border-white/30 rounded-xl shadow-xl shadow-white/10 overflow-visible text-left p-4 cursor-default" onclick="event.stopPropagation()">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-white/50"></div>
        <div class="pb-2">
            <div class="flex justify-between items-center mb-2">
                <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${getStatusStyles(item.status)}">${getStatusText(item.status)}</span>
                <span class="text-xs font-mono text-white/50">${item.date}</span>
            </div>
            <h3 class="text-sm font-bold text-white">${item.title}</h3>
        </div>
        <div class="text-xs text-white/80">
            <p class="mb-4">${item.content}</p>
            
            <div class="pt-3 border-t border-white/10 mb-4">
                <div class="flex justify-between items-center text-xs mb-1">
                    <span class="flex items-center"><i data-lucide="zap" class="mr-1 w-3 h-3 text-yellow-400"></i> Nível de Energia</span>
                    <span class="font-mono">${item.energy}%</span>
                </div>
                <div class="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-blue-500 to-purple-500" style="width: ${item.energy}%"></div>
                </div>
            </div>
            
            ${item.relatedIds.length > 0 ? `
            <div class="pt-3 border-t border-white/10">
                <div class="flex items-center mb-2">
                    <i data-lucide="link" class="text-white/70 mr-1 w-3 h-3"></i>
                    <h4 class="text-[10px] uppercase tracking-wider font-medium text-white/70">Nós Conectados</h4>
                </div>
                <div class="flex flex-wrap gap-1">
                    ${relatedButtons}
                </div>
            </div>
            ` : ''}
        </div>
    </div>
    `;
}

function initDOM() {
    timelineData.forEach((item, index) => {
        const nodeEl = document.createElement('div');
        nodeEl.className = 'orbit-node cursor-pointer';
        
        const innerContainer = document.createElement('div');
        innerContainer.className = 'relative flex items-center justify-center';
        
        const ringSize = item.energy * 0.5 + 40;
        const energyRing = document.createElement('div');
        energyRing.className = 'energy-ring absolute rounded-full -inset-1';
        energyRing.style.width = `${ringSize}px`;
        energyRing.style.height = `${ringSize}px`;
        energyRing.style.left = `-${(ringSize-40)/2}px`;
        energyRing.style.top = `-${(ringSize-40)/2}px`;
        
        const iconCircle = document.createElement('div');
        iconCircle.className = 'icon-circle w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 transform';
        iconCircle.innerHTML = `<i data-lucide="${item.icon}" class="w-4 h-4"></i>`;
        
        const label = document.createElement('div');
        label.className = 'label-text absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold tracking-wider transition-all duration-300';
        label.textContent = item.title;
        
        const cardContainer = document.createElement('div');
        cardContainer.className = 'card-container hidden'; 
        
        innerContainer.appendChild(energyRing);
        innerContainer.appendChild(iconCircle);
        innerContainer.appendChild(label);
        innerContainer.appendChild(cardContainer);
        
        nodeEl.appendChild(innerContainer);
        
        nodeEl.onclick = (e) => {
            e.stopPropagation();
            window.toggleItem(item.id);
        };
        
        nodesContainer.appendChild(nodeEl);
        
        nodesMap[item.id] = { nodeEl, energyRing, iconCircle, label, cardContainer, item, index };
    });
    
    lucide.createIcons();
}

function updateDOM() {
    timelineData.forEach((item, index) => {
        const nodeData = nodesMap[item.id];
        if (!nodeData) return;
        
        const isExpanded = !!expandedItems[item.id];
        const isRelated = activeNodeId && timelineData.find(i => i.id === activeNodeId).relatedIds.includes(item.id);
        const isPulsing = !!pulseEffect[item.id];
        
        const angle = ((index / timelineData.length) * 360 + rotationAngle) % 360;
        const radius = 200; // Orbit radius
        const radian = (angle * Math.PI) / 180;

        const x = radius * Math.cos(radian);
        const y = radius * Math.sin(radian);

        const zIndex = Math.round(100 + 50 * Math.cos(radian));
        const opacity = Math.max(0.4, Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2)));
        
        const { nodeEl, energyRing, iconCircle, label, cardContainer } = nodeData;
        
        // Position update
        nodeEl.style.left = `calc(50% + ${x}px)`;
        nodeEl.style.top = `calc(50% + ${y}px)`;
        nodeEl.style.transform = `translate(-50%, -50%)`;
        nodeEl.style.zIndex = isExpanded ? 200 : zIndex;
        nodeEl.style.opacity = isExpanded ? 1 : opacity;
        
        // Classes update
        if (isPulsing) {
            energyRing.classList.add('animate-pulse', 'duration-1000');
        } else {
            energyRing.classList.remove('animate-pulse', 'duration-1000');
        }
        
        iconCircle.className = `icon-circle w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 transform 
            ${isExpanded ? 'bg-white text-black border-white shadow-lg shadow-white/30 scale-150' : 
              isRelated ? 'bg-white/50 text-black border-white animate-pulse' : 
              'bg-black text-white border-white/40'}`;
              
        label.className = `label-text absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold tracking-wider transition-all duration-300 
            ${isExpanded ? 'text-white scale-125' : 'text-white/70'}`;
            
        // Card toggle
        if (isExpanded) {
            if (cardContainer.classList.contains('hidden')) {
                cardContainer.innerHTML = buildCard(item);
                lucide.createIcons({ root: cardContainer });
                cardContainer.classList.remove('hidden');
                cardContainer.classList.add('block');
            }
        } else {
            cardContainer.classList.add('hidden');
            cardContainer.classList.remove('block');
            cardContainer.innerHTML = '';
        }
    });
}

window.toggleItem = function(id) {
    if (expandedItems[id]) {
        // Toggle off
        expandedItems = {};
        activeNodeId = null;
        autoRotate = true;
        pulseEffect = {};
    } else {
        // Toggle on
        expandedItems = { [id]: true };
        activeNodeId = id;
        autoRotate = false;
        
        const related = timelineData.find(i => i.id === id).relatedIds;
        pulseEffect = {};
        related.forEach(r => pulseEffect[r] = true);
        
        const nodeIndex = timelineData.findIndex(item => item.id === id);
        const tAngle = (nodeIndex / timelineData.length) * 360;
        
        let dest = (270 - tAngle) % 360;
        if (dest < 0) dest += 360;
        
        targetRotation = dest;
        isAnimatingToCenter = true;
    }
    updateDOM();
};

document.getElementById('container').onclick = (e) => {
    if (e.target.closest('.card-container')) return; // Ignore clicks inside the card
    expandedItems = {};
    activeNodeId = null;
    autoRotate = true;
    pulseEffect = {};
    updateDOM();
};

let lastTime = performance.now();
function loop(time) {
    const delta = time - lastTime;
    
    if (autoRotate) {
        rotationAngle = (rotationAngle + (15 * (delta / 1000))) % 360; // 15 degrees per sec
        updateDOM();
    } else if (isAnimatingToCenter) {
        let diff = targetRotation - rotationAngle;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        
        rotationAngle += diff * 0.1;
        if (Math.abs(diff) < 0.1) {
            rotationAngle = targetRotation;
            isAnimatingToCenter = false;
        }
        updateDOM();
    }
    
    lastTime = time;
    requestAnimationFrame(loop);
}

document.addEventListener("DOMContentLoaded", () => {
    // GSAP Entry Animation: surge de baixo
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('reverse') === 'true') {
        pageEnterFromTop();
        window.history.replaceState({}, document.title, window.location.pathname);
    } else {
        pageEnterFromBelow();
    }

    initDOM();
    updateDOM();
    requestAnimationFrame(loop);
});

// Back navigation logic (Scroll up) and Forward navigation (Scroll down)
let accumulatedScrollBack = 0;
let accumulatedScrollForward = 0;
let isNavigatingBackToPage1 = false;
let isNavigatingToPage3 = false;

window.addEventListener('wheel', (e) => {
    if (isNavigatingBackToPage1 || isNavigatingToPage3) return;
    
    // Scrolling up
    if (e.deltaY < 0) {
        accumulatedScrollBack += e.deltaY;
        accumulatedScrollForward = 0;
    } 
    // Scrolling down
    else if (e.deltaY > 0) {
        accumulatedScrollForward += e.deltaY;
        accumulatedScrollBack = 0;
    }
    
    // Scroll up → volta para pagina inicial
    if (accumulatedScrollBack < -150) {
        isNavigatingBackToPage1 = true;
        pageExitToTop("pagina inicial.html?reverse=true");
    }

    // Scroll down → avança para trasceder
    if (accumulatedScrollForward > 150) {
        isNavigatingToPage3 = true;
        pageExitToBack("trasceder pagina.html");
    }
}, { passive: true });

// Touch support for navigation
let touchStartY = 0;
window.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchend", (e) => {
    if (isNavigatingBackToPage1 || isNavigatingToPage3) return;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaY = touchStartY - touchEndY; // positive = swipe up = scroll down (forward)
    
    if (deltaY > 100) { // swipe up (forward)
        isNavigatingToPage3 = true;
        pageExitToBack("trasceder pagina.html");
    } else if (deltaY < -100) { // swipe down (backward)
        isNavigatingBackToPage1 = true;
        pageExitToTop("pagina inicial.html?reverse=true");
    }
}, { passive: true });
