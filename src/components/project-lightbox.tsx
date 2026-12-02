"use client";

import { useEffect, useRef, useState } from "react";
import { imageLarge, imageSrcSet } from "@/data/images";

interface ProjectLightboxProps {
  imgs: string[];
  /** Open photo index, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
  alt: string;
  labels: { close: string; prev: string; next: string; photoOf: string };
  /** Shown under the photo: the project type and title. */
  caption?: { eyebrow: string; title: string };
  /** Shareable link to this project, copied by the link button. */
  share?: { href: string; copyLabel: string; copiedLabel: string };
}

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP, static export */

/** Horizontal swipe distance (px) that counts as next/previous on touch screens. */
const SWIPE = 50;

/**
 * Full-screen photo viewer on a native <dialog>: Esc closes, ←/→ keys, the arrow buttons and swipes
 * step through the photos. The neighbouring photos are preloaded so stepping feels instant.
 */
export function ProjectLightbox({ imgs, index, onChange, alt, labels, caption, share }: ProjectLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);
  const open = index !== null;
  const count = imgs.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // Focus the viewer itself rather than its first button, so no focus ring shows on open; arrow keys still work.
      d.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);

  // Warm the cache for the previous and next photo.
  useEffect(() => {
    if (index === null || count < 2) return;
    for (const i of [index + 1, index - 1]) {
      const img = new Image();
      img.sizes = "100vw";
      img.srcset = imageSrcSet(imgs[(i + count) % count]);
    }
  }, [index, imgs, count]);

  const step = (delta: number) => {
    if (index !== null) onChange((index + delta + count) % count);
  };

  const copyLink = async () => {
    if (!share) return;
    try {
      await navigator.clipboard.writeText(new URL(share.href, window.location.href).href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(share.copyLabel, new URL(share.href, window.location.href).href);
    }
  };

  return (
    <dialog
      className="lb"
      ref={ref}
      tabIndex={-1}
      aria-label={caption?.title ?? alt}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > SWIPE) step(dx < 0 ? 1 : -1);
      }}
    >
      {index !== null && (
        <>
          <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
            <img
              key={imgs[index]}
              src={imageLarge(imgs[index])}
              srcSet={imageSrcSet(imgs[index])}
              sizes="100vw"
              alt={`${alt} (${index + 1}/${count})`}
            />
          </div>
          <div className="lb-tools">
            {share && (
              <button className="lb-btn" type="button" aria-label={copied ? share.copiedLabel : share.copyLabel} title={copied ? share.copiedLabel : share.copyLabel} onClick={copyLink}>
                {copied ? (
                  "✓"
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
                    <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
                  </svg>
                )}
              </button>
            )}
            <button className="lb-btn" type="button" aria-label={labels.close} onClick={() => onChange(null)}>
              ×
            </button>
          </div>
          {count > 1 && (
            <>
              <button className="lb-btn lb-prev" type="button" aria-label={labels.prev} onClick={() => step(-1)}>
                ‹
              </button>
              <button className="lb-btn lb-next" type="button" aria-label={labels.next} onClick={() => step(1)}>
                ›
              </button>
            </>
          )}
          <div className="lb-cap">
            {caption && (
              <>
                <span className="lb-eyebrow">{caption.eyebrow}</span>
                <b className="lb-title">{caption.title}</b>
              </>
            )}
            <span className="lb-count" aria-live="polite">
              <span aria-hidden="true">
                {index + 1} / {count}
              </span>
              <span className="sr-only">{labels.photoOf.replace("{n}", String(index + 1)).replace("{total}", String(count))}</span>
            </span>
          </div>
        </>
      )}
    </dialog>
  );
}
