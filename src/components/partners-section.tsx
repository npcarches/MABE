"use client";

import { useI18n } from "@/i18n/i18n-provider";
import { PartnerLogos } from "./partner-logos";
import { Reveal } from "./reveal";

/** "Partners and brands we have worked with" logo strip on the home page. */
export function PartnersSection() {
  const { m } = useI18n();
  return (
    <section className="block soft">
      <div className="wrap">
        <Reveal className="sec-head row">
          <div>
            <span className="eyebrow">{m.home.partnersEyebrow}</span>
            <h2 style={{ margin: 0 }}>{m.home.partnersHeading}</h2>
          </div>
          <PartnerLogos />
        </Reveal>
      </div>
    </section>
  );
}
