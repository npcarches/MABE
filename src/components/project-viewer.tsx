"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { findProject, type ProjectId } from "@/data/projects";
import { VIEW_PARAM, projectHref } from "@/data/routes";
import { typeLabels } from "@/i18n/labels";
import { ProjectLightbox } from "./project-lightbox";

/**
 * One project's photo set in the full-screen viewer, opened over the current page.
 * `open(id)` starts at the first photo. Links keep their href (the shareable /du-an/?xem=<id> link),
 * so Cmd/Ctrl-click opens the project in a new tab. With `syncUrl`, the open project is kept in the
 * address bar and a ?xem=<id> link opens it on load.
 */
export function useProjectViewer({ syncUrl = false }: { syncUrl?: boolean } = {}) {
  const [view, setViewState] = useState<{ id: ProjectId; index: number } | null>(null);

  const setView = (v: { id: ProjectId; index: number } | null) => {
    setViewState(v);
    if (!syncUrl) return;
    const url = new URL(window.location.href);
    if (v) url.searchParams.set(VIEW_PARAM, v.id);
    else url.searchParams.delete(VIEW_PARAM);
    window.history.replaceState(window.history.state, "", url);
  };

  // Shared link: open the project named in ?xem=<id>. Read after hydration (the static HTML has no viewer open).
  useEffect(() => {
    if (!syncUrl) return;
    const id = new URLSearchParams(window.location.search).get(VIEW_PARAM);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL is only known in the browser
    if (id && findProject(id)) setViewState({ id: id as ProjectId, index: 0 });
  }, [syncUrl]);

  const open = (id: ProjectId) => setView({ id, index: 0 });

  /** onClick for a link to a project page: plain clicks open the viewer instead. */
  const openOnClick = (id: ProjectId) => (e: React.MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(id);
  };

  const viewer = <ProjectViewer view={view} onChange={setView} />;
  return { open, openOnClick, viewer };
}

function ProjectViewer({
  view,
  onChange,
}: {
  view: { id: ProjectId; index: number } | null;
  onChange: (v: { id: ProjectId; index: number } | null) => void;
}) {
  const { m } = useI18n();
  const p = view ? findProject(view.id) : undefined;
  const t = p ? m.projects[p.id] : undefined;
  const pp = m.projectsPage;

  return (
    <ProjectLightbox
      imgs={p?.imgs ?? []}
      index={p && view ? view.index : null}
      onChange={(i) => onChange(i === null || !view ? null : { id: view.id, index: i })}
      alt={t?.title ?? ""}
      labels={{ close: m.common.close, prev: m.common.prev, next: m.common.next, photoOf: pp.photoOf }}
      caption={p && t ? { eyebrow: `${typeLabels(m)[p.type]} · ${p.brand}`, title: t.title } : undefined}
      share={p ? { href: projectHref(p.id), copyLabel: pp.copyLink, copiedLabel: pp.linkCopied } : undefined}
    />
  );
}
