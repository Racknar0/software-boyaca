/* Askane public animation, preserved for visual fidelity. Local assets and scoped lifecycle. */
(function (__scope) {
if (!__scope || __scope.disposed || (document.currentScript?.dataset.scopeId && document.currentScript.dataset.scopeId !== __scope.id)) return;
document.documentElement.classList.add('prj-live');__scope.timeout(function(){if(!window.PRJ_OK)document.documentElement.classList.remove('prj-live')},6000);!function(){var q='(max-width: 767px) 300px, 600px',o=new __scope.MutationObserver(function(){for(var l=document.querySelectorAll('img.prj-star_img[srcset]:not([data-sz]),img.prj-star_alt[srcset]:not([data-sz])'),i=0;i<l.length;i++)l[i].setAttribute('sizes',q),l[i].setAttribute('data-sz','');'loading'!==document.readyState&&o.disconnect()});o.observe(document.documentElement,{childList:!0,subtree:!0})}()
}).call(window, window.__askaneRuntimeScope);
