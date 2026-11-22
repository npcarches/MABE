"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/i18n-provider";
import { href } from "@/data/routes";
import { PACKAGES } from "@/data/pricing";
import { Img } from "@/components/img";
import { PartnerLogos } from "@/components/partner-logos";
import { LegacyHashRedirect } from "@/components/legacy-hash-redirect";

/** People only, ordered by background tone, white to dark, so the wall reads as one gradient. */
const GALLERY = ["look-em-13", "look-em-2", "look-em-15", "look-em-10", "lb-2-1", "lb-2-4", "lb-1-5", "lb-1-1", "look-em-18", "lb-4-1", "lb-3-1", "look-em-4"] as const;

const SERVICE_STRIPS = {
  look: ["look-lrc-12", "look-em-15", "look-lrc-17"],
  cat: ["tr-4-1", "tr-3-1", "tr-5-1"],
} as const;

export default function HomePage() {
  const { m, vnd } = useI18n();
  const h = m.home;
  const perUnit = { look: m.common.perLook, cat: m.common.perSku };

  return (
    <>
      <title>{h.title}</title>
      <LegacyHashRedirect />
      <section className="hero">
        <div className="mosaic">
          <div className="tile text">
            <h1>{h.hero.heading}</h1>
            <div>
              <p className="lead">{h.hero.lead}</p>
              <div className="cta-row">
                <Link className="btn" href={href("bang-gia")}>
                  {m.common.viewPricing}
                </Link>
                <Link className="btn line" href={href("lien-he")}>
                  {m.common.bookShoot}
                </Link>
              </div>
            </div>
          </div>
          <figure className="tile t1">
            <Img k="lb-1-1" alt={m.alt["lb-1-1"]} sizes="(max-width: 960px) 50vw, 240px" />
          </figure>
          <figure className="tile t2">
            <Img k="cp-gemgarden-1" sizes="(max-width: 960px) 100vw, 480px" />
            <figcaption className="tile-label">Gemgarden · {m.common.catalog}</figcaption>
          </figure>
          <figure className="tile t3">
            <Img k="lb-3-1" alt={m.alt["lb-3-1"]} sizes="(max-width: 960px) 50vw, 240px" />
          </figure>
          <figure className="tile t4">
            <Img k="tr-1-1" sizes="(max-width: 960px) 50vw, 240px" />
          </figure>
          <figure className="tile t5">
            <Img k="lb-2-1" alt={m.alt["lb-2-1"]} sizes="(max-width: 960px) 50vw, 240px" />
            <figcaption className="tile-label">Em Tấm · {m.common.lookbook}</figcaption>
          </figure>
        </div>
        <div className="wrap hero-meta">
          <ul className="perks">
            {h.hero.perks.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="tagline">{h.lookbookCaption}</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <h2>{h.values.heading}</h2>
          </div>
          <div className="val-grid">
            {h.values.items.map((v) => (
              <div className="val" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{h.gallery.heading}</h2>
            <p className="muted">{h.gallery.sub}</p>
          </div>
          <div className="gal">
            {GALLERY.map((k) => (
              <div className="ph" key={k}>
                <Img k={k} alt={m.alt[k]} sizes="(max-width: 960px) 50vw, 300px" lazy />
              </div>
            ))}
          </div>
          <p className="tagline">{h.lookbookCaption}</p>
          <p style={{ marginTop: 24 }}>
            <Link className="btn" href={href("du-an")}>
              {h.gallery.cta}
            </Link>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <h2>{m.projectsPage.partnersHeading}</h2>
          </div>
          <PartnerLogos />
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{h.phases.heading}</h2>
          </div>
          <div className="phases">
            {h.phases.items.map((p) => (
              <div key={p.title}>
                {p.title}
                <small>{p.sub}</small>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="btn line" href={href("quy-trinh")}>
              {h.phases.cta}
            </Link>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>{h.cta.heading}</h2>
              <p>{h.cta.body}</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn" href={href("lien-he")}>
                {m.common.bookShoot}
              </Link>
              <Link className="btn line" href={href("bang-gia")}>
                {m.common.viewPricing}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="block ink">
        <div className="wrap">
          <div className="sec-head">
            <h2>{h.services.heading}</h2>
            <p className="muted">{h.services.sub}</p>
          </div>
          <div className="svc-grid">
            {(["look", "cat"] as const).map((s) => {
              const svc = h.services[s];
              return (
                <article className="svc" key={s}>
                  <div className="strip">
                    {SERVICE_STRIPS[s].map((k) => (
                      <div className="ph" key={k}>
                        <Img k={k} alt={m.alt[k]} sizes="(max-width: 960px) 33vw, 200px" lazy />
                      </div>
                    ))}
                  </div>
                  <h3>{svc.title}</h3>
                  <p className="muted">{svc.body}</p>
                  <ul>
                    {svc.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="row">
                    <span className="from">
                      {m.common.from} <b>{vnd(PACKAGES[s].standard.price)}</b> {perUnit[s]}
                    </span>
                    <Link className="btn line small" href={href("bang-gia")}>
                      {svc.cta}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
