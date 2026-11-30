"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/i18n-provider";
import { href, projectHref, projectsHref } from "@/data/routes";
import { PACKAGES } from "@/data/pricing";
import { FEATURED, PROJECT_TYPES, findProject } from "@/data/projects";
import { HeroSlider, type HeroSlide } from "@/components/hero-slider";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { PartnersSection } from "@/components/partners-section";
import { ContactChannels } from "@/components/contact-channels";
import { LegacyHashRedirect } from "@/components/legacy-hash-redirect";
import { pad2, typeLabels } from "@/i18n/labels";
import { useProjectViewer } from "@/components/project-viewer";
import { ProcessStepper } from "@/components/process-stepper";

export default function HomePage() {
  const { m, vnd } = useI18n();
  const h = m.home;
  const typeName = typeLabels(m);
  const { openOnClick, viewer } = useProjectViewer();

  const slides: HeroSlide[] = FEATURED.flatMap((id) => {
    const p = findProject(id);
    if (!p || p.type !== "look") return [];
    const t = m.projects[id];
    return [{ img: p.imgs[0], alt: t.title, title: t.title, meta: `${p.brand} · ${typeName[p.type]}`, href: projectHref(id), onOpen: openOnClick(id) }];
  });

  return (
    <>
      <title>{h.title}</title>
      <LegacyHashRedirect />

      <HeroSlider
        slides={slides}
        eyebrow={h.hero.eyebrow}
        label={h.hero.carouselLabel}
      >
        {/* The slogan stays English in both languages. */}
        <h1 className="hero-title" lang="en">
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
      {viewer}

      <Marquee items={h.marquee} />

      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head">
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
                          <b>{h.services.quote}</b>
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
          <Reveal className="sec-head">
            <h2>{h.process.heading}</h2>
          </Reveal>
          <Reveal>
            <ProcessStepper compact />
          </Reveal>
          <p style={{ marginTop: 48 }}>
            <Link className="btn line" href={href("quy-trinh")}>
              {m.nav.process} <span className="arrow">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>{h.outcomes.heading}</h2>
          </Reveal>
          <Reveal>
            <ol className="values">
              {h.outcomes.items.map((v) => (
                <li key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <PartnersSection />


      <section className="big-cta">
        <div className="wrap">
          <Reveal>
            <h2 className="mega">
              {h.contact.a} <em>{h.contact.em}</em>
            </h2>
          </Reveal>
          <div className="big-cta-grid">
            <div>
              <p className="lead">{h.contact.body}</p>
              <p style={{ marginTop: 28 }}>
                <Link className="btn line" href={href("lien-he")}>
                  {h.contact.more} <span className="arrow">→</span>
                </Link>
              </p>
            </div>
            <ContactChannels />
          </div>
        </div>
      </section>
    </>
  );
}
