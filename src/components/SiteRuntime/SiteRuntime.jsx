"use client";

import { useEffect } from "react";
import RuntimeScope from "./RuntimeScope";

const PAGE_SCRIPTS = {
  home: ["showreel.js", "home-motion.js"],
  projects: ["projects-preparation.js", "projects-motion.js"],
  project: ["project-motion.js"],
  offers: [
    "offers-preparation.js",
    "offers-hero.js",
    "offers-motion.js",
    "offers-charter.js",
    "offers-ending.js",
    "offers-footer.js",
  ],
  legal: ["legal-motion.js"],
};

function loadScript(name, scope) {
  return new Promise((resolve, reject) => {
    if (scope.disposed) return resolve();
    const script = document.createElement("script");
    script.src = `/runtime/${name}`;
    script.async = false;
    script.dataset.scopeId = scope.id;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`No se pudo cargar el módulo visual: ${name}`));
    scope.scripts.add(script);
    document.body.appendChild(script);
  });
}

function bindContactForms(scope) {
  for (const form of document.querySelectorAll("form")) {
    scope.listen(form, "submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      // The reference's Webflow form endpoint is deliberately not connected.
      // Keep the user's entries and show the existing error region honestly.
      const error = form.closest(".w-form")?.querySelector(".w-form-fail");
      if (error) {
        error.textContent = "El envío del formulario todavía no está disponible. Puedes reservar una llamada.";
        error.setAttribute("role", "alert");
        error.style.display = "block";
      }
    });
  }
}

async function initialize(scope, page) {
  const root = document.documentElement;
  root.dataset.runtimeState = "loading";
  bindContactForms(scope);
  if (!window.gsap) await loadScript("gsap.min.js", scope);
  window.gsap?.ticker?.wake();
  if (page === "offers") {
    if (!window.ScrollTrigger) await loadScript("ScrollTrigger.min.js", scope);
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.enable();
  }
  for (const name of ["hero-preparation.js", "site-core.js", "navigation.js", ...(PAGE_SCRIPTS[page] || [])]) {
    if (scope.disposed) return;
    await loadScript(name, scope);
  }
  if (!scope.disposed) root.dataset.runtimeState = "ready";
}

function acquireRuntime(page) {
  let session = window.__askaneRuntimeSession;
  if (!session || session.scope.disposed) {
    const scope = new RuntimeScope();
    session = { scope, references: 0, cleanupTimer: null };
    window.__askaneRuntimeScope = scope;
    window.__askaneRuntimeSession = session;
    session.ready = initialize(scope, page).catch((error) => {
      if (scope.disposed) return;
      document.documentElement.dataset.runtimeState = "failed";
      document.documentElement.classList.remove("hero-wait", "pv1-intro");
      document.documentElement.classList.add("offres-ready", "hero-in");
      console.error("Inicialización visual de Askane:", error);
    });
  }
  session.references += 1;
  window.clearTimeout(session.cleanupTimer);
  return () => {
    session.references -= 1;
    // React StrictMode immediately reacquires the same document runtime.
    // Deferring release prevents duplicate canvas and event initialization.
    session.cleanupTimer = window.setTimeout(() => {
      if (session.references !== 0) return;
      session.scope.dispose();
      if (window.__askaneRuntimeSession === session) {
        delete window.__askaneRuntimeSession;
        delete window.__askaneRuntimeScope;
      }
    }, 0);
  };
}

export default function SiteRuntime({ page = "home", pageId, collectionId }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("w-mod-js", "w-mod-ix");
    if ("ontouchstart" in window) root.classList.add("w-mod-touch");
    if (pageId) root.setAttribute("data-wf-page", pageId);
    if (collectionId) root.setAttribute("data-wf-collection", collectionId);
    else root.removeAttribute("data-wf-collection");
    return acquireRuntime(page);
  }, [page, pageId, collectionId]);

  return null;
}
