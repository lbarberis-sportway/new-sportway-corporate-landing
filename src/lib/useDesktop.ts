"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(min-width: 48rem)"; // md di Tailwind: 768px

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

// true solo da md in su. Sul server e sul primo paint è false (mobile-first):
// evita mismatch di hydration e impedisce layout pinned/orizzontali su mobile.
export function useDesktop() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
