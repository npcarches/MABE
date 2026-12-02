"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { imageLarge, imageSrcSet } from "@/data/images";
import { pad2 } from "@/i18n/labels";
import { useI18n } from "@/i18n/i18n-provider";

export interface HeroSlide {
  /** Image key (see src/data/images.ts). */
  img: string;
  alt: string;
  title: string;
  /** Small line under the title, e.g. "Em Tấm · Lookbook". */
  meta: string;
  href: string;
  /** Click handler for the "view project" link, e.g. to open the photo viewer instead of navigating. */
  onOpen?: (e: React.MouseEvent) => void;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  /** Headline, lead and buttons, drawn over the slides. */
  children: ReactNode;
  eyebrow: string;
  /** Accessible name of the carousel. */
  label: string;
}

/** Time each slide stays up, in ms. */
const INTERVAL = 4000;

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP, static export */

/**
 * Full-height hero with a crossfading project slideshow, a "view project" link to the current slide and prev/pause/next buttons.
 * Auto-advance is driven by the progress bar's CSS animation (animationend → next slide), so pausing
 * the animation pauses the slideshow, and prefers-reduced-motion (no animation) means no autoplay.
 * Paused by the pause button, while keyboard focus is inside it, or while the tab is hidden. It does not pause on
 * hover: the hero fills the first screen, so the pointer is almost always over it.
 * Only the first photo loads at first paint; the next one is fetched once it has loaded, and shown slides keep theirs.
 */
export function HeroSlider({ slides, children, eyebrow, label }: HeroSliderProps) {
  const { m } = useI18n();
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [focus, setFocus] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  // Set when the first photo has loaded, so the next slide does not compete with it.
  const [firstLoaded, setFirstLoaded] = useState(false);
  const firstImg = useRef<HTMLImageElement>(null);
  const count = slides.length;

  // A cached photo can finish loading before hydration attaches onLoad.
  useEffect(() => {
    if (firstImg.current?.complete) setFirstLoaded(true);
  }, []);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (count === 0) return null;

  const show = (i: number) => {
    setIndex(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
  };
  const go = (d: number) => show((index + d + count) % count);
  const current = slides[index];
  const next = (index + 1) % count;
  const paused = stopped || focus || hidden;

  return (
    <section
      className={paused ? "hs paused" : "hs"}
      aria-roledescription="carousel"
      aria-label={label}
      // Keyboard focus only: a mouse click leaves focus on the clicked arrow, which should not stop the slideshow.
      onFocus={(e) => e.target.matches(":focus-visible") && setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      }}
    >
      <div className="hs-media">
        {slides.map((s, i) => {
          const load = seen.has(i) || (firstLoaded && i === next);
          return (
            <figure
              className={i === index ? "hs-slide is-on" : "hs-slide"}
              key={s.img}
              aria-hidden={i === index ? undefined : true}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${count}`}
            >
              <img
                src={load ? imageLarge(s.img) : undefined}
                srcSet={load ? imageSrcSet(s.img) : undefined}
                sizes="(max-width: 960px) 100vw, 50vw"
                alt={s.alt}
                decoding="async"
                fetchPriority={i === 0 ? "high" : "low"}
                ref={i === 0 ? firstImg : undefined}
                onLoad={i === 0 ? () => setFirstLoaded(true) : undefined}
              />
            </figure>
          );
        })}
      </div>

      <div className="wrap hs-inner">
        <div className="hs-top">
          <span className="eyebrow">{eyebrow}</span>
          <span className="hs-count" aria-hidden="true">
            <b>{pad2(index + 1)}</b> / {pad2(count)}
          </span>
        </div>
        <div>{children}</div>
        <div className="hs-bottom">
          <div className="hs-now">
            <Link className="text-link" href={current.href} onClick={current.onOpen} aria-label={`${m.projectsPage.viewProject}: ${current.title}`}>
              {m.projectsPage.viewProject} <span className="arrow">→</span>
            </Link>
            <div className="hs-ctrls">
              <button type="button" aria-label={m.common.prev} onClick={() => go(-1)}>
                ←
              </button>
              <button type="button" aria-label={stopped ? m.common.play : m.common.pause} aria-pressed={stopped} onClick={() => setStopped((v) => !v)}>
                {stopped ? "▶" : "❚❚"}
              </button>
              <button type="button" aria-label={m.common.next} onClick={() => go(1)}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hs-progress" aria-hidden="true">
        {/* Re-keyed per slide so the CSS animation restarts. */}
        <i key={index} className="run" style={{ "--dur": `${INTERVAL}ms` } as CSSProperties} onAnimationEnd={() => go(1)} />
      </div>
    </section>
  );
}
