/* Askane public animation, preserved for visual fidelity. Local assets and scoped lifecycle. */
(function (__scope) {
if (!__scope || __scope.disposed || (document.currentScript?.dataset.scopeId && document.currentScript.dataset.scopeId !== __scope.id)) return;

(function () {
  var root = document.documentElement;
  function reveal() { root.classList.add('offres-ready'); }
  function nav() {
    var n = document.querySelector('.navbar_component.is-dark');
    if (!n) return;
    var on = function () { n.classList.toggle('is-scrolled', window.scrollY > 40); };
    on(); __scope.listen(window, 'scroll', on, { passive: true });
  }
  function run() {
    var hero = document.querySelector('[data-offres-hero]');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hero || reduce || !window.gsap) { reveal(); return; }
    var gsap = window.gsap;
    var $ = function (s) { return gsap.utils.toArray(hero.querySelectorAll(s)); };
    var one = function (s) { return hero.querySelector(s); };
    var beamsMain = $('.offres-hero_beam.is-core, .offres-hero_beam.is-inner');
    var beamsSide = $('.offres-hero_beam.is-pink, .offres-hero_beam.is-violet');
    var beams = beamsMain.concat(beamsSide);
    var flares = $('.offres-hero_flare'), bars = $('.offres-hero_bar');
    var folder = one('.offres-hero_folder'), glass = one('.offres-hero_glass'), stroke = one('.offres-hero_glass-stroke');
    var sheen = one('.offres-hero_glass-sheen'), rim = one('.offres-hero_rim'), rimG = hero.querySelector('#oh-rim-g');
    var wraps = $('.offres-hero_card-wrap'), cards = $('.offres-hero_card');
    var lineBoxes = $('.offres-hero_line'), lines = $('.offres-hero_line-inner');
    var eyebrow = one('.offres-hero_eyebrow'), text = one('.offres-hero_text'), buttons = one('.offres-hero_buttons');

    gsap.set(beams, { autoAlpha: 0, scaleY: 0.15, transformOrigin: '50% 0%', force3D: true });
    gsap.set(flares, { autoAlpha: 0, scaleX: 0.6, force3D: true });
    gsap.set(bars, { scaleY: 0, transformOrigin: '50% 100%', force3D: true });
    gsap.set(folder, { y: 56, transformPerspective: 1600, transformOrigin: '50% 50%', force3D: true });
    gsap.set([glass, stroke], { autoAlpha: 0 });
    gsap.set(cards, { autoAlpha: 0, y: 48, scale: 0.94, force3D: true });
    gsap.set(lines, { yPercent: 115 });
    gsap.set([eyebrow, buttons], { autoAlpha: 0, y: 18 });
    gsap.set(text, { autoAlpha: 0.01, y: 18 });
    reveal();

    var loops = [];
    ready(play);
    function play() {
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: startLoops });
    // 1. Faisceaux : allumage doux, de haut en bas
    tl.to(beamsMain, { scaleY: 1, duration: 2.2, stagger: 0.12 }, 0)
      .to(beamsMain, { autoAlpha: 1, duration: 1.6, ease: 'power2.inOut', stagger: 0.12 }, 0)
      .to(beamsSide, { scaleY: 1, duration: 2.4, stagger: 0.18 }, 0.3)
      .to(beamsSide, { autoAlpha: 1, duration: 1.6, ease: 'power2.inOut', stagger: 0.18 }, 0.3)
      .to(flares, { autoAlpha: 1, scaleX: 1, duration: 1.8, ease: 'power3.out', stagger: 0.1 }, 0.55)
    // 2. Dossier : remonte et le verre apparaît
      .to(folder, { y: 0, duration: 1.8 }, 0.35)
      .to(glass, { autoAlpha: 1, duration: 1.3, ease: 'power2.out' }, 0.35)
      .to(stroke, { autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0.6)
    // 3. Titre ligne par ligne
      .to(eyebrow, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.8)
      .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.1 }, 0.85)
      .to(text, { autoAlpha: 1, y: 0, duration: 1.2 }, 1.05)
      .to(buttons, { autoAlpha: 1, y: 0, duration: 1.2 }, 1.15)
    // 4. Cartes projets
      .to(cards, { autoAlpha: 1, y: 0, scale: 1, duration: 1.8, stagger: 0.09 }, 0.7)
    // 5. Barres, l'une après l'autre
      .to(bars, { scaleY: 1, duration: 1.8, stagger: 0.14 }, 0.9);
    }

    function startLoops() {
      gsap.set(lineBoxes, { overflow: 'visible' });
      cards.forEach(function (c, i) {
        loops.push(gsap.to(c, { y: '-=12', rotation: (i % 2 ? '+=' : '-=') + '1.4', duration: 3.2 + i * 0.55, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      });
      loops.push(gsap.to(beamsMain, { opacity: 0.82, scaleX: 1.04, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.8 }));
      loops.push(gsap.to(beamsSide, { opacity: 0.62, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 1 }));
      loops.push(gsap.to(bars, { opacity: 0.84, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.45 }));

      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        // Parallaxe souris sur 3 profondeurs
        var movers = wraps.map(function (w) {
          var d = parseFloat(w.getAttribute('data-depth')) || 1;
          return { d: d, x: gsap.quickTo(w, 'x', { duration: 1, ease: 'power3' }), y: gsap.quickTo(w, 'y', { duration: 1, ease: 'power3' }) };
        });
        var beamX = beams.map(function (b) { return gsap.quickTo(b, 'x', { duration: 1.6, ease: 'power3' }); });
        __scope.listen(hero, 'mousemove', function (e) {
          var r = hero.getBoundingClientRect();
          var nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
          movers.forEach(function (m) { m.x(nx * m.d * 32); m.y(ny * m.d * 24); });
          beamX.forEach(function (f) { f(nx * -14); });
        });
        __scope.listen(hero, 'mouseleave', function () {
          movers.forEach(function (m) { m.x(0); m.y(0); });
          beamX.forEach(function (f) { f(0); });
        });

        // Dossier : reflet + gravité (la souris "pèse" sur le verre)
        var rx = null, ry = null;
        var light = { x: 50, y: 40 };
        var paint = function () {
          sheen.style.setProperty('--oh-mx', light.x + '%');
          sheen.style.setProperty('--oh-my', light.y + '%');
          if (rimG) { rimG.setAttribute('cx', light.x * 9.8); rimG.setAttribute('cy', light.y * 6); }
        };
        var lx = gsap.quickTo(light, 'x', { duration: 0.45, ease: 'power3', onUpdate: paint });
        var ly = gsap.quickTo(light, 'y', { duration: 0.45, ease: 'power3', onUpdate: paint });
        var hoverIn = false;
        __scope.listen(folder, 'mouseenter', function () {
          hoverIn = true;
          gsap.killTweensOf(folder, 'rotationX,rotationY,scale');
          rx = gsap.quickTo(folder, 'rotationX', { duration: 0.7, ease: 'power3' });
          ry = gsap.quickTo(folder, 'rotationY', { duration: 0.7, ease: 'power3' });
          gsap.to(folder, { scale: 0.982, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
          gsap.to([sheen, rim], { opacity: 1, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
        });
        __scope.listen(folder, 'mousemove', function (e) {
          if (!rx) return;
          var r = folder.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          px = Math.min(Math.max(px, 0), 1); py = Math.min(Math.max(py, 0), 1);
          ry((px - 0.5) * 7);
          rx((0.5 - py) * 6);
          lx(px * 100); ly(py * 100);
        });
        __scope.listen(folder, 'mouseleave', function () {
          hoverIn = false;
          gsap.killTweensOf(folder, 'rotationX,rotationY,scale');
          gsap.to(folder, { rotationX: 0, rotationY: 0, scale: 1, duration: 1.4, ease: 'elastic.out(1, 0.45)' });
          gsap.to([sheen, rim], { opacity: 0, duration: 0.6, ease: 'power2.out', overwrite: 'auto' });
          rx = ry = null;
        });
      }
      stReady.then(function () {
        var ST = window.ScrollTrigger;
        if (!ST) return;
        gsap.registerPlugin(ST);
        var st = function () { return { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }; };
        wraps.forEach(function (w) {
          var d = parseFloat(w.getAttribute('data-depth')) || 1;
          gsap.to(w, { yPercent: -35 * d, ease: 'none', scrollTrigger: st() });
        });
        gsap.to(folder, { yPercent: -6, ease: 'none', scrollTrigger: st() });
        ST.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: function (s) { loops.forEach(function (l) { s.isActive ? l.resume() : l.pause(); }); } });
      });
    }
  }
  function ready(cb) {
    var done = false, go = function () { if (done) return; done = true; __scope.raf(function () { __scope.raf(cb); }); };
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fonts.then(function () { __scope.timeout(go, 60); });
    __scope.timeout(go, 1200);
  }
  var stReady = Promise.resolve();
  function boot(n) {
    if (window.gsap) {
      if (!window.ScrollTrigger) {
        var s = document.createElement('script');
        s.src = '/runtime/ScrollTrigger.min.js';
        stReady = new Promise(function (r) { s.onload = s.onerror = r; });
        document.head.appendChild(s);
      }
      return run();
    } else if (n < 80) { __scope.timeout(function () { boot(n + 1); }, 50); }
    else { reveal(); }
  }
  function start() { nav(); boot(0); }
  if (document.readyState === 'loading') __scope.listen(document, 'DOMContentLoaded', start); else start();
})();

}).call(window, window.__askaneRuntimeScope);
