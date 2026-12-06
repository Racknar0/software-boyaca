/* Askane public animation, preserved for visual fidelity. Local assets and scoped lifecycle. */
(function (__scope) {
if (!__scope || __scope.disposed || (document.currentScript?.dataset.scopeId && document.currentScript.dataset.scopeId !== __scope.id)) return;

(function () {
  if (window.__offresCh) return; window.__offresCh = 1;
  var root = document.documentElement;
  function start() {
    var sec = document.querySelector('[data-offres-ch]');
    if (!sec) return;
    var G = window.gsap, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!G || reduce) { root.classList.add('offres-ch-ready'); return; }
    var fail = __scope.timeout(function () { root.classList.add('offres-ch-ready'); }, 4500);
    var t0 = Date.now();
    (function wait() {
      if (window.ScrollTrigger || Date.now() - t0 > 2500) { __scope.clearTimeout(fail); run(sec, G, window.ScrollTrigger); }
      else __scope.timeout(wait, 60);
    })();
  }
  function run(sec, G, ST) {
    if (ST) G.registerPlugin(ST);
    var $ = function (s, c) { return Array.prototype.slice.call((c || sec).querySelectorAll(s)); };
    var eyebrow = sec.querySelector('.offres-ch_eyebrow'), sub = sec.querySelector('.offres-ch_subtitle');
    var lines = $('.offres-ch_line-inner, .offres-ch_line-accent');
    var cards = $('[data-ch-card]');
    var layers = $('[data-ch-layer]'), beam = sec.querySelector('.offres-ch_beam');
    var rows = $('[data-ch-row]'), crits = $('[data-ch-crit]');
    var photo = sec.querySelector('.offres-ch_photo'), quote = sec.querySelector('.offres-ch_quote');
    var mfHalo = sec.querySelector('.offres-ch_mf-halo');
    var loops = [];

    // États de départ
    G.set([eyebrow, sub], { autoAlpha: 0, y: 18 });
    G.set(lines, { yPercent: 118 });
    G.set(cards, { autoAlpha: 0, y: 70, rotationX: 7, transformPerspective: 1400, transformOrigin: '50% 0%' });
    G.set(layers, { autoAlpha: 0, x: -36 });
    G.set(rows, { autoAlpha: 0, y: 18 });
    G.set(crits, { autoAlpha: 0, x: -14 });
    if (photo) G.set(photo, { autoAlpha: 0, y: 40 });
    if (quote) G.set(quote, { autoAlpha: 0, y: 26 });
    if (beam) G.set(beam, { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 50%' });
    root.classList.add('offres-ch-ready');

    var head = G.timeline({ paused: true, defaults: { ease: 'expo.out' } })
      .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.9 }, 0)
      .to(lines, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.08)
      .to(sub, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.35);

    function enterRow(row) {
      var cs = $('[data-ch-card]', row);
      var tl = G.timeline({ defaults: { ease: 'expo.out' } });
      tl.to(cs, { autoAlpha: 1, y: 0, rotationX: 0, duration: 1.4, stagger: 0.14, clearProps: 'opacity,visibility' }, 0);
      var ls = $('[data-ch-layer]', row);
      if (ls.length) tl.to(ls, { autoAlpha: 1, x: 0, duration: 1.2, stagger: 0.12, clearProps: 'opacity,visibility' }, 0.35);
      if (beam && row.contains(beam)) tl.to(beam, { autoAlpha: 1, scale: 1, duration: 2, ease: 'power2.out' }, 0.5);
      var rs = $('[data-ch-row]', row);
      if (rs.length) tl.to(rs, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07, clearProps: 'opacity,visibility' }, 0.35);
      var cr = $('[data-ch-crit]', row);
      if (cr.length) tl.to(cr, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.07, clearProps: 'opacity,visibility' }, 0.45);
      if (photo && row.contains(photo)) tl.to(photo, { autoAlpha: 1, y: 0, duration: 1.4, clearProps: 'opacity,visibility' }, 0.3);
      if (quote && row.contains(quote)) tl.to(quote, { autoAlpha: 1, y: 0, duration: 1.3, clearProps: 'opacity,visibility' }, 0.45);
      tl.add(function () { cs.forEach(float); }, 1.2);
    }

    // Les cartes flottent doucement, chacune à son rythme
    function float(c, i) {
      if (c.__fl) return; c.__fl = 1;
      var k = cards.indexOf(c);
      loops.push(G.to(c, { y: '-=' + (5 + (k % 3)), duration: 3.4 + (k % 4) * 0.45, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: (k % 3) * 0.4 }));
    }

    // Boucles d'ambiance
    if (beam) loops.push(G.to(beam, { opacity: 0.72, scale: 1.08, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 }));
    if (mfHalo) loops.push(G.to(mfHalo, { opacity: 0.65, scaleX: 1.12, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 50%' }));
    // Les critères sont vérifiés un par un, en boucle
    if (crits.length) {
      var scan = G.timeline({ repeat: -1, repeatDelay: 1.2, delay: 2.4 });
      crits.forEach(function (c, i) {
        var ic = c.querySelector('.offres-ch_icon-crit'), o = { v: 0 };
        var set = function () { c.style.setProperty('--scan', o.v); };
        scan.to(o, { v: 1, duration: 0.35, ease: 'power2.out', onUpdate: set }, i * 0.55)
          .fromTo(ic, { scale: 1 }, { scale: 1.45, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out', transformOrigin: '50% 50%' }, i * 0.55 + 0.1)
          .to(o, { v: 0, duration: 0.6, ease: 'power2.in', onUpdate: set }, i * 0.55 + 0.45);
      });
      loops.push(scan);
    }

    // Survol : reflet qui suit la souris + gravité (la carte s'enfonce et s'incline)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      cards.forEach(function (c) {
        var big = c.offsetWidth > 700 ? 0.6 : 1;
        var rx = G.quickTo(c, 'rotationX', { duration: 0.7, ease: 'power3' });
        var ry = G.quickTo(c, 'rotationY', { duration: 0.7, ease: 'power3' });
        var L = { x: 50, y: 30 };
        var paint = function () { c.style.setProperty('--mx', L.x + '%'); c.style.setProperty('--my', L.y + '%'); };
        var lx = G.quickTo(L, 'x', { duration: 0.45, ease: 'power3', onUpdate: paint });
        var ly = G.quickTo(L, 'y', { duration: 0.45, ease: 'power3', onUpdate: paint });
        var ls = $('[data-ch-layer]', c).map(function (l) {
          var d = parseFloat(l.getAttribute('data-ch-layer')) || 1;
          return { d: d, x: G.quickTo(l, 'x', { duration: 0.9, ease: 'power3' }), y: G.quickTo(l, 'y', { duration: 0.9, ease: 'power3' }) };
        });
        var ph = c.querySelector('.offres-ch_photo');
        var px_ = ph ? G.quickTo(ph, 'x', { duration: 1, ease: 'power3' }) : null;
        __scope.listen(c, 'mouseenter', function () {
          c.setAttribute('data-ch-hover', '');
          G.set(c, { transformPerspective: 1600, transformOrigin: '50% 50%' });
          G.to(c, { scale: 0.985, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
        });
        __scope.listen(c, 'mousemove', function (e) {
          var r = c.getBoundingClientRect();
          var px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
          var py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
          ry((px - 0.5) * 6 * big); rx((0.5 - py) * 5 * big);
          lx(px * 100); ly(py * 100);
          ls.forEach(function (l) { l.x((px - 0.5) * 14 * l.d); l.y((py - 0.5) * 8 * l.d); });
          if (px_) px_((px - 0.5) * -10);
        });
        __scope.listen(c, 'mouseleave', function () {
          c.removeAttribute('data-ch-hover');
          rx(0); ry(0);
          G.to(c, { scale: 1, duration: 1.3, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
          ls.forEach(function (l) { l.x(0); l.y(0); });
          if (px_) px_(0);
        });
      });
    }

    if (ST) {
      ST.create({ trigger: sec.querySelector('.offres-ch_header'), start: 'top 85%', once: true, onEnter: function () { head.play(); } });
      $('.offres-ch_row-a, .offres-ch_row-b, .offres-ch_row-c').forEach(function (row) {
        ST.create({ trigger: row, start: 'top 88%', once: true, onEnter: function () { enterRow(row); } });
      });
      ST.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: function (s) { loops.forEach(function (l) { s.isActive ? l.resume() : l.pause(); }); } });
    } else {
      head.play(); $('.offres-ch_row-a, .offres-ch_row-b, .offres-ch_row-c').forEach(enterRow);
    }
  }
  if (document.readyState === 'loading') __scope.listen(document, 'DOMContentLoaded', start); else start();
})();

}).call(window, window.__askaneRuntimeScope);
