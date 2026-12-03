"use client";

import { useEffect } from "react";
import { preload } from "react-dom";

/**
 * Runs the page's browser scripts (files in public/js/) once, in the given order,
 * after React has finished loading the page.
 *
 * The scripts are plain JavaScript that fill in the menus, footer, help widget,
 * carousels and animations by working on the HTML that the components render.
 * They were written to run while the browser is still reading the page, so this
 * loader recreates that: while they run, document.readyState reads "loading", and
 * afterwards the "DOMContentLoaded" (and, if it already happened, "load") events
 * are sent once, so every script sees the same order of events as before.
 */
export default function PageScripts({ src }: { src: string[] }) {
  // Start downloading the files right away, while the page is still loading.
  for (const s of src) preload(s, { as: "script" });

  useEffect(() => {
    const w = window as unknown as { __pageScripts?: boolean };
    if (w.__pageScripts) return;
    w.__pageScripts = true;

    let pending = src.length;
    let loadFired = document.readyState === "complete";
    if (!loadFired) window.addEventListener("load", () => { if (pending > 0) loadFired = true; }, { once: true });

    Object.defineProperty(document, "readyState", { configurable: true, get: () => "loading" });
    const done = () => {
      delete (document as unknown as { readyState?: string }).readyState; // back to the real value
      document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
      if (loadFired) window.dispatchEvent(new Event("load"));
    };

    for (const s of src) {
      const el = document.createElement("script");
      el.src = s;
      el.async = false; // keep the order
      el.onload = el.onerror = () => { if (--pending === 0) done(); };
      document.body.appendChild(el);
    }
  }, [src]);

  return null;
}
