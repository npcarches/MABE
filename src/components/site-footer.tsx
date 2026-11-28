"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { ROUTES, href, projectsHref } from "@/data/routes";
import { EMAIL, INSTAGRAM, MAIN_ZALO, PEOPLE } from "@/data/contact";
import { typeLabels } from "@/i18n/labels";
import { PROJECT_TYPES } from "@/data/projects";

/** `logo` is rendered by the (server) layout so its SVG stays out of the client bundle. */
export function SiteFooter({ logo }: { logo: ReactNode }) {
  const { m } = useI18n();
  const typeName = typeLabels(m);
  return (
    <>
      <footer>
        <div className="wrap foot">
          <div className="f-top">
            <p className="f-slogan">{m.footer.slogan}</p>
            <Link className="btn" href={href("lien-he")}>
              {m.common.bookShoot} <span className="arrow">→</span>
            </Link>
          </div>
          <div className="f-grid">
            <div className="f-col">
              <h2 className="f-h">{m.footer.services}</h2>
              {PROJECT_TYPES.map((t) => (
                <Link key={t} href={projectsHref(t)}>
                  {typeName[t]}
                </Link>
              ))}
            </div>
            <div className="f-col">
              <h2 className="f-h">{m.footer.pages}</h2>
              {ROUTES.map((r) => (
                <Link key={r.id} href={r.href}>
                  {m.nav[r.label]}
                </Link>
              ))}
            </div>
            <div className="f-col">
              <h2 className="f-h">{m.footer.contact}</h2>
              {PEOPLE.map((p) => (
                <span key={p.phone}>{`Zalo: ${p.phone} (${p.name})`}</span>
              ))}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div className="f-col">
              <h2 className="f-h">{m.footer.social}</h2>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener">
                Instagram {INSTAGRAM.handle}
              </a>
              <a href={MAIN_ZALO} target="_blank" rel="noopener">
                Zalo
              </a>
            </div>
          </div>
          <div className="f-bottom">
            {logo}
            <span>{m.footer.tagline}</span>
            <span>{m.footer.rights}</span>
          </div>
        </div>
      </footer>
      <a className="sticky-zalo" href={MAIN_ZALO}>
        Zalo
      </a>
    </>
  );
}
