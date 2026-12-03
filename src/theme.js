import { useSyncExternalStore } from "react";

// Two palettes. CSS reads the matching variables from [data-theme] in styles.css;
// the 3D scene and the bot SVGs read these values directly.
export const THEMES = {
  green: {
    name: "green",
    g: "#3ddc84", dim: "#1b6b43", hi: "#b9ffd8", dark: "#07100b", mid: "#0d2217",
    fog: "#050806", gridLine: "#0e2a1c", stars: "#9dffc8", packet: "#d9ffe9", core: "#0b3a24",
    alt: "#c084fc", altHi: "#ead4ff", altDim: "#5b3a85", altCore: "#24123a",
  },
  orange: {
    name: "orange",
    g: "#ff5b2e", dim: "#7a2f18", hi: "#ffd2c2", dark: "#110a07", mid: "#24120b",
    fog: "#070504", gridLine: "#2a140c", stars: "#ffb08a", packet: "#ffe3d6", core: "#3a160a",
    alt: "#4dd4ff", altHi: "#d3f3ff", altDim: "#1f6a87", altCore: "#0b2633",
  },
};

function initial() {
  try {
    const q = new URLSearchParams(window.location.search).get("theme");
    if (q && THEMES[q]) return q;
    const s = window.localStorage.getItem("portfolio-theme");
    if (s && THEMES[s]) return s;
  } catch (e) {
    /* storage can be unavailable */
  }
  return "green";
}

let current = initial();
const listeners = new Set();
if (typeof document !== "undefined") document.documentElement.dataset.theme = current;

export const getTheme = () => THEMES[current];
export const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export function setTheme(name) {
  if (!THEMES[name] || name === current) return;
  current = name;
  document.documentElement.dataset.theme = name;
  try {
    window.localStorage.setItem("portfolio-theme", name);
  } catch (e) {
    /* ignore */
  }
  listeners.forEach((f) => f());
}
export const toggleTheme = () => setTheme(current === "orange" ? "green" : "orange");
export const useTheme = () => useSyncExternalStore(subscribe, getTheme, getTheme);
