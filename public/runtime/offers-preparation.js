/* Askane public animation, preserved for visual fidelity. Local assets and scoped lifecycle. */
(function (__scope) {
if (!__scope || __scope.disposed || (document.currentScript?.dataset.scopeId && document.currentScript.dataset.scopeId !== __scope.id)) return;

(function(){var d=document.documentElement;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('offres-js');__scope.timeout(function(){d.classList.add('offres-ready')},3500);})();

}).call(window, window.__askaneRuntimeScope);
