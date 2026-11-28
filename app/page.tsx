"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/i18n-provider";
import { href, projectHref, projectsHref } from "@/data/routes";
import { PACKAGES } from "@/data/pricing";
import { FEATURED, PROJECTS, PROJECT_TYPES, findProject } from "@/data/projects";
import { EMAIL, PEOPLE } from "@/data/contact";
import { HeroSlider, type HeroSlide } from "@/components/hero-slider";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { PartnersSection } from "@/components/partners-section";
import { LegacyHashRedirect } from "@/components/legacy-hash-redirect";
import { pad2, typeLabels } from "@/i18n/labels";

/** Counted from the portfolio data, so they stay true as projects are added. */
const PROJECT_COUNT = PROJECTS.length;
const BRAND_COUNT = new Set(PROJECTS.filter((p) => !p.sample).map((p) => p.brand)).size;


export default function HomePage() {
  const { m, vnd } = useI18n();
  const h = m.home;
  const typeName = typeLabels(m);

  const slides: HeroSlide[] = FEATURED.flatMap((id) => {
    const p = findProject(id);
    if (!p) return [];
    const t = m.projects[id];
    return [{ img: p.imgs[0], alt: t.title, title: t.title, meta: `${p.brand} · ${typeName[p.type]}`, href: projectHref(id) }];
  });

  const stats = [
    { value: String(PROJECT_COUNT), label: h.stats.projects },
    { value: String(BRAND_COUNT), label: h.stats.brands },
    { value: h.stats.daysValue, label: h.stats.days },
    { value: h.stats.revisionsValue, label: h.stats.revisions },
  ];

  return (
    <>
      <title>{h.title}</title>
      <LegacyHashRedirect />

      <HeroSlider
        slides={slides}
        eyebrow={h.hero.eyebrow}
        label={h.hero.carouselLabel}
      >
        <h1 className="hero-title">
          <span className="outline">{h.hero.line1}</span>
          <span className="solid">{h.hero.line2}</span>
        </h1>
        <p className="hs-lead">{h.hero.lead}</p>
        <div className="cta-row">
          <Link className="btn" href={href("du-an")}>
            {m.common.viewProjects} <span className="arrow">→</span>
          </Link>
          <Link className="btn line" href={href("lien-he")}>
            {m.common.getQuote}
          </Link>
        </div>
      </HeroSlider>

      <Marquee items={h.marquee} />

      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">{h.services.eyebrow}</span>
            <h2>{h.services.heading}</h2>
          </Reveal>
          <Reveal>
            <ol className="svc-rows">
              {PROJECT_TYPES.map((s, i) => {
                const svc = h.services[s];
                const pkg = s === "life" ? null : PACKAGES[s].standard.price;
                return (
                  <li key={s}>
                    <Link className="svc-row" href={projectsHref(s)}>
                      <span className="svc-n">{pad2(i + 1)}</span>
                      <span className="svc-name">{svc.name}</span>
                      <span className="svc-desc">
                        <small>{svc.kw}</small>
                        {svc.desc}
                      </span>
                      <span className="svc-price">
                        {pkg === null ? (
                          h.services.quote
                        ) : (
                          <>
                            {m.common.from}
                            <b>{vnd(pkg)}</b>
                            {s === "look" ? m.common.perLook : m.common.perSku}
                          </>
                        )}
                      </span>
                      <span className="arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">{h.stats.eyebrow}</span>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">{h.manifesto.eyebrow}</span>
            <h2 className="manifesto">
              {h.manifesto.a} <em>{h.manifesto.em}</em> <span className="arrow" aria-hidden="true">→</span> {h.manifesto.b}
            </h2>
          </Reveal>
          <Reveal>
            <ol className="values">
              {h.values.map((v) => (
                <li key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <p style={{ marginTop: 48 }}>
            <Link className="btn line" href={href("quy-trinh")}>
              {m.nav.process} <span className="arrow">→</span>
            </Link>
          </p>
        </div>
      </section>

      <PartnersSection />

      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">{h.faq.eyebrow}</span>
            <h2>{h.faq.heading}</h2>
          </Reveal>
          <Reveal className="faq">
            {h.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="faq-a">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="big-cta">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">{h.contact.eyebrow}</span>
            <h2 className="mega">
              {h.contact.a} <em>{h.contact.em}</em>
            </h2>
          </Reveal>
          <div className="big-cta-grid">
            <div>
              <p className="lead">{h.contact.body}</p>
              <p style={{ marginTop: 20 }}>
                <a className="text-link" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </p>
            </div>
            <div className="cta-row">
              {PEOPLE.map((p) => (
                <a key={p.phone} className="btn zalo" href={p.channels[0].url} target="_blank" rel="noopener">
                  Zalo {p.name}
                </a>
              ))}
              <Link className="btn line" href={href("lien-he")}>
                {h.contact.more} <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
