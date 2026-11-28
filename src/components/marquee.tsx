"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/i18n-provider";

interface MarqueeProps {
  items: readonly string[];
}

/**
 * Endless horizontal ticker. The moving strip is decorative (aria-hidden) and repeats the items so
 * the loop is seamless; screen readers get the unique items once as a visually hidden list.
 * Pauses on hover and with its own button; stops under prefers-reduced-motion (see .marquee in globals.css).
 */
export function Marquee({ items }: MarqueeProps) {
  const { m } = useI18n();
  const [stopped, setStopped] = useState(false);
  // Repeat short lists so one group is always wider than the viewport.
  const group = items.length < 6 ? [...items, ...items] : [...items];
  return (
    <div className={stopped ? "marquee is-paused" : "marquee"}>
      <ul className="sr-only">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {group.map((t, i) => (
              <span key={`${t}-${i}`}>{t}</span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="marquee-toggle"
        aria-label={stopped ? m.common.play : m.common.pause}
        aria-pressed={stopped}
        onClick={() => setStopped((v) => !v)}
      >
        {stopped ? "▶" : "❚❚"}
      </button>
    </div>
  );
}
