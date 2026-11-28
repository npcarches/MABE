"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { PROJECTS, findProject, projectClient, type ProjectId, type ProjectText } from "@/data/projects";
import { href, projectHref, projectsHref } from "@/data/routes";
import { Img } from "./img";
import { Reveal } from "./reveal";
import { ProjectLightbox } from "./project-lightbox";
import { typeLabels } from "@/i18n/labels";

/** Case page for one project: cover + facts, story, photo grid with lightbox, previous/next project. */
export function ProjectDetail({ id }: { id: ProjectId }) {
  const { m } = useI18n();
  const [photo, setPhoto] = useState<number | null>(null);
  const p = findProject(id)!;
  const t: ProjectText = m.projects[id];
  const pp = m.projectsPage;
  const typeName = typeLabels(m);

  const at = PROJECTS.indexOf(p);
  const prev = PROJECTS[(at - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(at + 1) % PROJECTS.length];

  const story = [
    { h: pp.challenge, body: t.challenge },
    { h: pp.approach, body: t.approach },
    { h: pp.result, body: t.result },
    { h: pp.request, body: t.request },
  ].filter((s): s is { h: string; body: string } => !!s.body);

  return (
    <>
      <title>{`${t.title} | MABE`}</title>

      <section className="pdx-hero">
        <div className="pdx-cover">
          <Img k={p.imgs[0]} alt={t.title} sizes="(max-width: 960px) 100vw, 50vw" priority />
        </div>
        <div className="pdx-intro">
          <Link className="pdx-back" href={projectsHref(p.type)}>
            ← {pp.backToAll}
          </Link>
          <div>
            <div className="chips" style={{ marginBottom: 20 }}>
              <span className="chip brand">{typeName[p.type]}</span>
              <span className="chip gray">{p.brand}</span>
            </div>
            <h1>{t.title}</h1>
          </div>
          <dl className="pdx-meta">
            <div>
              <dt>{pp.client}</dt>
              <dd>{projectClient(p)}</dd>
            </div>
            <div>
              <dt>{pp.industry}</dt>
              <dd>{t.industry}</dd>
            </div>
            <div>
              <dt>{m.footer.services}</dt>
              <dd>{typeName[p.type]}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <Reveal className="pdx-story">
            {story.map((s) => (
              <div key={s.h}>
                <h2 className="pdx-h">{s.h}</h2>
                <p>{s.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {p.imgs.length > 1 && (
        <section className="block soft">
          <div className="wrap">
            <div className="pdx-gallery">
              {p.imgs.slice(1).map((k, i) => (
                <button key={k} type="button" aria-label={`${pp.viewPhoto} ${i + 2}`} onClick={() => setPhoto(i + 1)}>
                  <Img k={k} alt="" sizes="(max-width: 640px) 100vw, 50vw" lazy />
                </button>
              ))}
            </div>
            <p className="pdx-note">{pp.copyright}</p>
          </div>
        </section>
      )}

      <nav className="pdx-nav" aria-label={pp.moreProjects}>
        <Link href={projectHref(prev.id)}>
          <small>← {pp.prevProject}</small>
          <b>{m.projects[prev.id].title}</b>
        </Link>
        <Link href={projectHref(next.id)}>
          <small>{pp.nextProject} →</small>
          <b>{m.projects[next.id].title}</b>
        </Link>
      </nav>

      <section className="block">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>{pp.quoteHeading}</h2>
              <p>{m.home.contact.body}</p>
            </div>
            <div className="cta-row">
              <Link className="btn" href={href("lien-he")}>
                {m.common.getQuote}
              </Link>
              <Link className="btn line" href={href("bang-gia")}>
                {m.common.viewPricing}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectLightbox
        imgs={p.imgs}
        index={photo}
        onChange={setPhoto}
        alt={t.title}
        labels={{ close: m.common.close, prev: m.common.prev, next: m.common.next, photoOf: pp.photoOf }}
      />
    </>
  );
}
