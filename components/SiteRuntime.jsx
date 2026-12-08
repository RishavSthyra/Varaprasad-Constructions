"use client";

import { useEffect } from "react";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${src}`));
    document.body.appendChild(script);
  });
}

export default function SiteRuntime() {
  useEffect(() => {
    // Original links deliberately use document navigation. Initialise only once
    // per document, after React hydrates, including development Strict Mode.
    if (window.__vpRuntime) return;
    window.__vpRuntime = (async () => {
      for (const src of [
        "/vendor/gsap.min.js",
        "/vendor/ScrollTrigger.min.js",
        "/vendor/lenis.min.js",
      ]) {
        try {
          await loadScript(src);
        } catch (error) {
          console.warn(error.message);
        }
      }
      await loadScript("/js/enquiry.js");
      await loadScript("/js/scriptv.js");
      await document.fonts.ready;
      window.vpLenis?.resize();
      window.ScrollTrigger?.refresh();
    })().catch((error) => console.error("Site initialisation failed", error));
  }, []);
  return null;
}
