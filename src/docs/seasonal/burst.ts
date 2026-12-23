import { packMarkSvg } from "./cursor";
import type { SeasonalEntry, SeasonalPack } from "./manifest";

/**
 * Click effect (#535): a few of the pack's marks spring out where the primary button goes down and fade within about
 * 600 ms. Plain DOM and one CSS animation (site.css › .yg-burst), removed when done; at most three at a time. Off with
 * reduced motion (the system's or the theme's), in high contrast and forced colors, and on fields that take input.
 */

type Palette = SeasonalEntry["palette"];

const PARTICLES = 6;
const MAX_LIVE = 3;
const FIELDS = 'input,textarea,select,[contenteditable=""],[contenteditable="true"]';

export function startClickBurst(doc: Document, pack: SeasonalPack, palette: Palette, random: () => number = Math.random): () => void {
  const win = doc.defaultView;
  if (!win) return () => {};
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">${packMarkSvg(pack, palette, 6, 6)}</svg>`;
  const image = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const quiet = win.matchMedia?.("(prefers-reduced-motion: reduce), (forced-colors: active)");
  const live = new Set<HTMLElement>();

  const onDown = (event: PointerEvent) => {
    const root = doc.documentElement;
    if (!event.isPrimary || event.button !== 0 || live.size >= MAX_LIVE) return;
    if (quiet?.matches || root.hasAttribute("data-seasonal-reduce") || root.getAttribute("data-theme") === "high-contrast") return;
    if (event.target instanceof Element && event.target.closest(FIELDS)) return;

    const burst = doc.createElement("span");
    burst.className = "yg-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.cssText = `left:${event.clientX}px;top:${event.clientY}px`;
    burst.style.setProperty("--burst-image", image);
    const turn = random() * Math.PI * 2;
    for (let index = 0; index < PARTICLES; index += 1) {
      const angle = turn + (index / PARTICLES) * Math.PI * 2 + (random() - 0.5) * 0.6;
      const distance = 22 + random() * 16;
      const particle = doc.createElement("i");
      particle.style.setProperty("--dx", `${(Math.cos(angle) * distance).toFixed(1)}px`);
      particle.style.setProperty("--dy", `${(Math.sin(angle) * distance).toFixed(1)}px`);
      particle.style.setProperty("--spin", `${Math.round((random() - 0.5) * 240)}deg`);
      burst.append(particle);
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      burst.remove();
      live.delete(burst);
    };
    burst.lastElementChild?.addEventListener("animationend", finish, { once: true });
    win.setTimeout(finish, 1200);
    live.add(burst);
    doc.body.append(burst);
  };

  doc.addEventListener("pointerdown", onDown, { passive: true });
  return () => {
    doc.removeEventListener("pointerdown", onDown);
    for (const burst of live) burst.remove();
    live.clear();
  };
}
