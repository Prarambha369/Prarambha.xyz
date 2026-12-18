import { useEffect, type RefObject } from "react";

/**
 * Subtle 3D tilt toward the pointer. Desktop / fine-pointer only, and disabled
 * under prefers-reduced-motion. Ported from pebo-codes-finish.
 */
export function useTilt(
  ref: RefObject<HTMLElement | null>,
  { enabled = true, max = 5 }: { enabled?: boolean; max?: number } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof window === "undefined" || !window.matchMedia) return undefined;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return undefined;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
      });
    };
    const onLeave = () => {
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "";
    };

    const applyReducedMotion = () => {
      if (reducedQuery.matches) {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        if (frame) {
          cancelAnimationFrame(frame);
          frame = null;
        }
        el.style.transform = "";
      } else {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      }
    };

    applyReducedMotion();
    if (reducedQuery.addEventListener) reducedQuery.addEventListener("change", applyReducedMotion);
    else reducedQuery.addListener(applyReducedMotion);
    return () => {
      if (reducedQuery.removeEventListener) reducedQuery.removeEventListener("change", applyReducedMotion);
      else reducedQuery.removeListener(applyReducedMotion);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "";
    };
  }, [ref, enabled, max]);
}
