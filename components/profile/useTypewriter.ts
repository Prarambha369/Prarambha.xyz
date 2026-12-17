import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Typewriter effect: types each phrase, pauses, deletes, moves to the next.
 * Returns the current visible text. Falls back to the first phrase (static)
 * when disabled, when reduced motion is requested, or when there's one phrase.
 * Ported from pebo-codes-finish.
 */
export function useTypewriter(
  phrases: readonly string[],
  { enabled = true, typeMs = 55, deleteMs = 28, holdMs = 1600 } = {},
) {
  const list = useMemo(() => (Array.isArray(phrases) ? phrases.filter(Boolean) : []), [phrases]);
  const fallback = list[0] || "";

  // Read the motion preference after mount so server and client markup match.
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(mq.matches);
    update();
    if (mq.addEventListener) mq.addEventListener("change", update);
    else mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", update);
      else mq.removeListener(update);
    };
  }, []);

  const active = enabled && !prefersReduced && list.length > 1;

  const [text, setText] = useState(fallback);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return undefined;

    let phrase = 0;
    let pos = 0;
    let deleting = false;

    const tick = () => {
      const current = list[phrase];
      if (!deleting) {
        pos += 1;
        setText(current.slice(0, pos));
        if (pos === current.length) {
          deleting = true;
          timer.current = window.setTimeout(tick, holdMs);
          return;
        }
        timer.current = window.setTimeout(tick, typeMs);
      } else {
        pos -= 1;
        setText(current.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          phrase = (phrase + 1) % list.length;
        }
        timer.current = window.setTimeout(tick, deleting ? deleteMs : typeMs);
      }
    };

    // Clear the static fallback inside a task, then begin typing.
    timer.current = window.setTimeout(() => {
      setText("");
      tick();
    }, 0);

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [active, fallback, holdMs, typeMs, deleteMs, list]);

  return { text: active ? text : fallback, animating: active };
}
