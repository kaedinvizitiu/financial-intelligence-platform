"use client";
import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  window.addEventListener("popstate", callback);
  return () => { media.removeEventListener("change", callback); window.removeEventListener("popstate", callback); };
}
function snapshot() {
  // A non-persistent accessibility/QA override; system preference stays primary.
  return new URLSearchParams(window.location.search).get("motion") === "reduce" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export function useMotionPreference() { return useSyncExternalStore(subscribe, snapshot, () => true); }
