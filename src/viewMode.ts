import { useSyncExternalStore } from "react";

// "original" is the 870px-wide layout of abstrusegoose.com; "mobile" is the
// mirror's small-screen variant. Until the reader picks one, the mode follows
// the viewport width; once they pick, the choice is remembered.

export type ViewMode = "original" | "mobile";

const STORAGE_KEY = "abstrusegoose:viewMode";
// The original layout needs 870px plus the page margins.
const MOBILE_QUERY = "(max-width: 899px)";
const MOBILE_CLASS = "mobile";

const media = window.matchMedia(MOBILE_QUERY);
const listeners = new Set<() => void>();

function readChoice(): ViewMode | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "original" || v === "mobile" ? v : null;
  } catch {
    return null;
  }
}

let choice = readChoice();

function current(): ViewMode {
  return choice ?? (media.matches ? "mobile" : "original");
}

function apply() {
  document.documentElement.classList.toggle(MOBILE_CLASS, current() === "mobile");
  listeners.forEach((l) => l());
}

media.addEventListener("change", () => {
  if (choice === null) apply();
});

// Call before the first render so the page doesn't flash in the wrong layout.
export function initViewMode() {
  apply();
}

export function setViewMode(mode: ViewMode) {
  choice = mode;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Storage unavailable: the choice lasts for this visit only.
  }
  apply();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useViewMode(): ViewMode {
  return useSyncExternalStore(subscribe, current);
}
