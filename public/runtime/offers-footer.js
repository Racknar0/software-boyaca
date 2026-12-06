/* Askane public animation, preserved for visual fidelity. Local assets and scoped lifecycle. */
(function (__scope) {
if (!__scope || __scope.disposed || (document.currentScript?.dataset.scopeId && document.currentScript.dataset.scopeId !== __scope.id)) return;

(() => {
  const ITEMS_SEL = ".fog-footer";

  // Réglages
  const MAX_MOVE_X = 700;   // px (amplitude horizontale)
  const MIN_DUR = 4000;   // ms
  const MAX_DUR = 10000;   // ms
  const EASING = "ease-in-out";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const items = Array.from(document.querySelectorAll(ITEMS_SEL));
  if (!items.length) return;

  const rand = (min, max) => Math.random() * (max - min) + min;

  function wanderX(el) {
    const x = rand(-MAX_MOVE_X, MAX_MOVE_X);
    const dur = rand(MIN_DUR, MAX_DUR);

    el.style.willChange = "transform";

    const anim = el.animate(
      [{ transform: el._fogT || "translate3d(0,0,0)" }, { transform: `translate3d(${x}px, 0, 0)` }],
      { duration: dur, easing: EASING, fill: "forwards" }
    );

    el._fogT = `translate3d(${x}px, 0, 0)`;
    anim.onfinish = () => wanderX(el);
  }

  items.forEach((el, i) => {
    __scope.timeout(() => wanderX(el), i * 200);
  });
})();

}).call(window, window.__askaneRuntimeScope);
