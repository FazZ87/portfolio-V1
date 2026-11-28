/* =====================================================================
   APPARITIONS DOUCES AU SCROLL
   Tout élément avec la classe .reveal apparaît en fondu quand il
   entre à l'écran. (Désactivé si animations réduites : voir base.css.)
   ===================================================================== */

export function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // une seule fois
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );

  elements.forEach((el) => observer.observe(el));
}
