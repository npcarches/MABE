"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { PROJECTS, PROJECT_TYPES, type ProjectType } from "@/data/projects";
import { projectHref } from "@/data/routes";
import { imageSmall } from "@/data/images";
import { Segmented } from "./segmented";
import { typeLabels } from "@/i18n/labels";

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP, static export */

type Filter = ProjectType | "all";
const FILTERS: Filter[] = ["all", ...PROJECT_TYPES];
const isFilter = (v: string | null): v is Filter => !!v && (FILTERS as string[]).includes(v);

/** Filterable "selected work" grid; each card opens the project's own page. */
export function ProjectGallery() {
  const { m } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");

  // Deep link from the home page service rows: /du-an/?type=look. Read after hydration
  // (the static HTML is the "all" view) and kept in the URL so Back returns to the same filter.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL is only known in the browser
    if (isFilter(t)) setFilter(t);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = f === "all" ? window.location.pathname : `${window.location.pathname}?type=${f}`;
    window.history.replaceState(window.history.state, "", url);
  };

  const typeName = typeLabels(m);
  const options = FILTERS.map((id) => ({ id, label: id === "all" ? m.projectsPage.all : typeName[id] }));
  const shown = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <>
      <div className="proj-top">
        <div>
          <span className="eyebrow">{m.projectsPage.featured}</span>
          <h2 style={{ margin: 0 }}>
            {shown.length} <span className="muted">/ {PROJECTS.length}</span>
          </h2>
        </div>
        <Segmented label={m.projectsPage.filterLabel} options={options} value={filter} onChange={choose} />
      </div>
      <div className="proj-grid">
        {shown.map((p) => {
          const t = m.projects[p.id];
          return (
            <Link key={p.id} className="proj" href={projectHref(p.id)}>
              <div className="ph">
                <img alt="" src={imageSmall(p.imgs[0])} loading="lazy" decoding="async" />
              </div>
              <div className="proj-body">
                <div className="chips">
                  <span className="chip brand">{typeName[p.type]}</span>
                  <span className="chip gray">{p.brand}</span>
                </div>
                <h3>{t.title}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
