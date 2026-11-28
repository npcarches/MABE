"use client";

import { useEffect, useRef } from "react";
import { imageLarge } from "@/data/images";

interface ProjectLightboxProps {
  imgs: string[];
  /** Open photo index, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
  alt: string;
  labels: { close: string; prev: string; next: string; photoOf: string };
}

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP, static export */

/** Full-screen photo viewer on a native <dialog>: Esc closes, arrow keys step through the photos. */
export function ProjectLightbox({ imgs, index, onChange, alt, labels }: ProjectLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const count = imgs.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = (delta: number) => {
    if (index !== null) onChange((index + delta + count) % count);
  };

  return (
    <dialog
      className="lb"
      ref={ref}
      aria-label={alt}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
    >
      {index !== null && (
        <>
          <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
            <img src={imageLarge(imgs[index])} alt={`${alt} (${index + 1}/${count})`} />
          </div>
          <button className="lb-close" type="button" aria-label={labels.close} onClick={() => onChange(null)}>
            ×
          </button>
          {count > 1 && (
            <>
              <button className="lb-prev" type="button" aria-label={labels.prev} onClick={() => step(-1)}>
                ←
              </button>
              <button className="lb-next" type="button" aria-label={labels.next} onClick={() => step(1)}>
                →
              </button>
            </>
          )}
          <p className="lb-count" aria-live="polite">
            {labels.photoOf.replace("{n}", String(index + 1)).replace("{total}", String(count))}
          </p>
        </>
      )}
    </dialog>
  );
}
