"use client";

import { useEffect } from "react";
import RuntimeScope from "./RuntimeScope";

export default function SiteRuntime() {
  useEffect(() => {
    const root = document.documentElement;
    const scope = new RuntimeScope();
    window.__askaneRuntimeScope = scope;

    const script = document.createElement("script");
    script.src = "/runtime/home-motion.js";
    script.dataset.scopeId = scope.id;
    script.onload = () => { root.dataset.runtimeState = "ready"; };
    script.onerror = () => { root.dataset.runtimeState = "failed"; };
    scope.scripts.add(script);
    document.body.appendChild(script);

    return () => {
      scope.dispose();
      if (window.__askaneRuntimeScope === scope) delete window.__askaneRuntimeScope;
      delete root.dataset.runtimeState;
    };
  }, []);

  return null;
}
