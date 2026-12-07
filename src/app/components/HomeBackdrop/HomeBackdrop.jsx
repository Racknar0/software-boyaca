"use client";

import { useEffect, useRef } from "react";
import "./HomeBackdrop.scss";

export default function HomeBackdrop({ children }) {
  const backdropRef = useRef(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const sections = [...backdrop.querySelectorAll(":scope > main > section:not(.home-hero_component), :scope > footer")];
    const hero = backdrop.querySelector(".home-hero_component");
    const pointerEffects = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const controller = new AbortController();
    const listenerOptions = { passive: true, signal: controller.signal };
    let lastPointer;
    let frame = 0;

    function renderPointer() {
      frame = 0;

      if (!lastPointer || !pointerEffects.matches) return;

      const { x, y } = lastPointer;
      const bounds = backdrop.getBoundingClientRect();
      const top = hero?.getBoundingClientRect().bottom ?? bounds.top;
      backdrop.toggleAttribute("data-pointer-active", y >= top && y < bounds.bottom);
      backdrop.style.setProperty("--sb-pointer-x", `${x - bounds.left}px`);
      backdrop.style.setProperty("--sb-pointer-y", `${y - bounds.top}px`);
    }

    function schedulePointer() {
      if (lastPointer && !frame) frame = window.requestAnimationFrame(renderPointer);
    }

    function alignSections() {
      const origin = backdrop.getBoundingClientRect();
      const bounds = sections.map((section) => section.getBoundingClientRect());

      sections.forEach((section, index) => {
        section.style.setProperty("--sb-dot-offset-x", `${bounds[index].left - origin.left}px`);
        section.style.setProperty("--sb-dot-offset-y", `${bounds[index].top - origin.top}px`);
      });

      schedulePointer();
    }

    function resetPointer() {
      lastPointer = undefined;
      backdrop.removeAttribute("data-pointer-active");
    }

    function movePointer(event) {
      if (event.pointerType !== "mouse" || !pointerEffects.matches) return;

      lastPointer = { x: event.clientX, y: event.clientY };
      schedulePointer();
    }

    alignSections();

    const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(alignSections) : null;
    resizeObserver?.observe(backdrop);
    sections.forEach((section) => resizeObserver?.observe(section));

    backdrop.addEventListener("pointermove", movePointer, listenerOptions);
    backdrop.addEventListener("pointerleave", resetPointer, listenerOptions);
    backdrop.addEventListener("pointercancel", resetPointer, listenerOptions);
    window.addEventListener("blur", resetPointer, listenerOptions);
    window.addEventListener("scroll", schedulePointer, listenerOptions);
    window.addEventListener("resize", alignSections, listenerOptions);
    pointerEffects.addEventListener("change", resetPointer, listenerOptions);

    return () => {
      controller.abort();
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      resetPointer();
    };
  }, []);

  return <div ref={backdropRef} className="sb-home-backdrop">{children}</div>;
}
