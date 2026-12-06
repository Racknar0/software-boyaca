// The recovered visual modules are document-scoped. These adapters let React
// release their listeners, observers, frame loops and timers on unmount as well.
export default class RuntimeScope {
  constructor() {
    this.id = `askane-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    this.disposed = false;
    this.listeners = [];
    this.tickerListeners = [];
    this.observers = new Set();
    this.frames = new Set();
    this.timeouts = new Set();
    this.intervals = new Set();
    this.idles = new Set();
    this.images = new Set();
    this.scripts = new Set();
    this.controller = new AbortController();

    this.listen = (target, type, listener, options) => {
      if (this.disposed || !target) return;
      target.addEventListener(type, listener, options);
      this.listeners.push([target, type, listener, options]);
    };
    this.listenWindow = (...args) => this.listen(window, ...args);
    this.tickerAdd = (ticker, callback, ...options) => {
      if (this.disposed) return;
      ticker.add(callback, ...options);
      this.tickerListeners.push([ticker, callback]);
    };
    this.raf = (callback) => {
      if (this.disposed) return 0;
      const id = window.requestAnimationFrame((time) => {
        this.frames.delete(id);
        if (!this.disposed) callback.call(window, time);
      });
      this.frames.add(id);
      return id;
    };
    this.cancelRaf = (id) => {
      window.cancelAnimationFrame(id);
      this.frames.delete(id);
    };
    this.timeout = (callback, delay, ...args) => {
      if (this.disposed) return 0;
      const id = window.setTimeout(() => {
        this.timeouts.delete(id);
        if (!this.disposed) callback.apply(window, args);
      }, delay);
      this.timeouts.add(id);
      return id;
    };
    this.clearTimeout = (id) => {
      window.clearTimeout(id);
      this.timeouts.delete(id);
    };
    this.interval = (callback, delay, ...args) => {
      if (this.disposed) return 0;
      const id = window.setInterval(() => {
        if (!this.disposed) callback.apply(window, args);
      }, delay);
      this.intervals.add(id);
      return id;
    };
    this.clearInterval = (id) => {
      window.clearInterval(id);
      this.intervals.delete(id);
    };
    this.idle = (callback, options) => {
      if (!window.requestIdleCallback) {
        return this.timeout(() => callback({ didTimeout: true, timeRemaining: () => 0 }), 16);
      }
      if (this.disposed) return 0;
      const id = window.requestIdleCallback((deadline) => {
        this.idles.delete(id);
        if (!this.disposed) callback.call(window, deadline);
      }, options);
      this.idles.add(id);
      return id;
    };
    this.cancelIdle = (id) => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id);
      else this.clearTimeout(id);
      this.idles.delete(id);
    };
    this.fetch = (input, options = {}) => window.fetch(input, {
      ...options,
      signal: options.signal || this.controller.signal,
    });

    for (const name of ['IntersectionObserver', 'ResizeObserver', 'MutationObserver']) {
      const Native = window[name];
      const scope = this;
      if (!Native) continue;
      this[name] = function ScopedObserver(callback, options) {
        const observer = new Native(function observe(...args) {
          if (!scope.disposed) callback.apply(this, args);
        }, options);
        scope.observers.add(observer);
        return observer;
      };
    }
    const scope = this;
    this.Image = function ScopedImage(...args) {
      const image = new window.Image(...args);
      scope.images.add(image);
      return image;
    };
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.controller.abort();
    for (const [target, type, listener, options] of this.listeners) {
      target.removeEventListener(type, listener, options);
    }
    for (const observer of this.observers) observer.disconnect();
    for (const id of this.frames) window.cancelAnimationFrame(id);
    for (const id of this.timeouts) window.clearTimeout(id);
    for (const id of this.intervals) window.clearInterval(id);
    for (const id of this.idles) window.cancelIdleCallback?.(id);
    for (const image of this.images) {
      image.onload = null;
      image.onerror = null;
    }
    for (const script of this.scripts) script.remove();
    for (const [ticker, callback] of this.tickerListeners) ticker.remove(callback);
    window.ScrollTrigger?.getAll?.().forEach((trigger) => trigger.kill());
    window.ScrollTrigger?.disable?.();
    window.lenis?.destroy?.();
    window.gsap?.globalTimeline?.clear();
    window.gsap?.ticker?.sleep();
    for (const name of ['__askaneSite', '__offresCh', '__offresMk', '__offresEnd', '__pv1', 'AskHero', 'AskDots', 'BustHero', 'AskIllu', 'PRJ_OK', 'PV1_OK', 'PRJ', '__mkIllu']) {
      delete window[name];
    }
    this.listeners.length = 0;
    this.tickerListeners.length = 0;
    this.observers.clear();
    this.frames.clear();
    this.timeouts.clear();
    this.intervals.clear();
    this.idles.clear();
    this.images.clear();
    this.scripts.clear();
  }
}
