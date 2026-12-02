"use client";

import { useI18n } from "@/i18n/i18n-provider";
import { PageHead } from "@/components/page-head";
import { ProjectGallery } from "@/components/project-gallery";
import { PartnersSection } from "@/components/partners-section";

export default function ProjectsPage() {
  const { m } = useI18n();
  const p = m.projectsPage;
  return (
    <>
      <PageHead eyebrow={`01 / ${m.nav.projects}`} title={p.title} heading={p.heading} lead={p.lead} />

      <section className="block">
        <div className="wrap">
          <ProjectGallery />
        </div>
      </section>

      <PartnersSection />
    </>
  );
}
