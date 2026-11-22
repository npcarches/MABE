"use client";

import { useI18n } from "@/i18n/i18n-provider";
import { PageHead } from "@/components/page-head";
import { ProjectGallery } from "@/components/project-gallery";
import { PartnerLogos } from "@/components/partner-logos";

export default function ProjectsPage() {
  const { m } = useI18n();
  const p = m.projectsPage;
  return (
    <>
      <PageHead title={p.title} heading={p.heading} lead={p.lead} />

      <section className="block">
        <div className="wrap">
          <ProjectGallery />
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{p.partnersHeading}</h2>
          </div>
          <PartnerLogos />
        </div>
      </section>
    </>
  );
}
