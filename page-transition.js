/**
 * page-transition.js
 * Efeito: página atual recua (scale + fade) enquanto a nova página sobe de baixo.
 * Usado nas páginas: pagina inicial → habilidades → trasceder → design
 */

/**
 * Animação de ENTRADA: página sobe de baixo
 * @param {string} [selector="body"] - Elemento a animar
 */
function pageEnterFromBelow(selector = "body") {
  gsap.set(selector, { y: "100vh", opacity: 0, scale: 1 });
  gsap.to(selector, {
    y: "0vh",
    opacity: 1,
    scale: 1,
    duration: 0.9,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });
}

/**
 * Animação de ENTRADA reversa: página desce (vindo de cima)
 * Usado quando o utilizador volta (scroll up)
 * @param {string} [selector="body"]
 */
function pageEnterFromTop(selector = "body") {
  gsap.set(selector, { y: "-100vh", opacity: 0, scale: 1 });
  gsap.to(selector, {
    y: "0vh",
    opacity: 1,
    scale: 1,
    duration: 0.9,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });
}

/**
 * Animação de SAÍDA para frente: página atual recua enquanto próxima sobe de baixo.
 * @param {string} nextPage - URL da próxima página
 * @param {string} [selector="body"]
 */
function pageExitToBack(nextPage, selector = "body") {
  gsap.to(selector, {
    scale: 0.88,
    opacity: 0,
    filter: "blur(6px)",
    duration: 0.7,
    ease: "power2.inOut",
    onComplete: () => {
      window.location.href = nextPage;
    }
  });
}

/**
 * Animação de SAÍDA para trás (scroll up): página sobe para fora
 * @param {string} prevPage - URL da página anterior
 * @param {string} [selector="body"]
 */
function pageExitToTop(prevPage, selector = "body") {
  gsap.to(selector, {
    y: "-100vh",
    opacity: 0,
    duration: 0.7,
    ease: "power2.inOut",
    onComplete: () => {
      window.location.href = prevPage;
    }
  });
}
