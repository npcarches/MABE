"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { href } from "@/data/routes";
import {
  PACKAGES,
  LONG_TERM_DISCOUNT,
  VOLUME_DISCOUNTS,
  discount,
  type PricedService,
} from "@/data/pricing";
import { PageHead } from "@/components/page-head";
import { PriceEstimator } from "@/components/price-estimator";

/** Tier cards per service, in display order; "custom" has no fixed price. */
const TIERS = ["standard", "advanced", "custom"] as const;

/** Advanced-tier bullets (by index) that differ from Standard and get highlighted. */
const ADV_HIGHLIGHTS: Record<PricedService, number[]> = {
  look: [4, 5],
  cat: [1, 2],
};

/** Worked example for the formula, computed from the real prices and rates so it stays true when they change. */
function exampleLine(vnd: (n: number) => string) {
  const looks = VOLUME_DISCOUNTS[VOLUME_DISCOUNTS.length - 1].min;
  const price = PACKAGES.look.standard.price;
  const { rate } = discount("look", looks, false);
  return `${looks} look × ${vnd(price)} × (1 − ${Math.round(rate * 100)}%) = ${vnd(looks * price * (1 - rate))}`;
}

/** List price of the Advanced photo count at the Standard per-photo rate, shown struck through. */
function origPrice(s: PricedService) {
  const { standard, advanced } = PACKAGES[s];
  return (standard.price / standard.photos) * advanced.photos;
}

export default function PricingPage() {
  const { m, vnd } = useI18n();
  const [mode, setMode] = useState<PricedService>("look");
  const unit = mode === "look" ? "look" : "SKU";
  const p = m.pricing;
  const perUnit = { look: m.common.perLook, cat: m.common.perSku };
  const cta = {
    standard: p.tiers.chooseStandard,
    advanced: p.tiers.chooseAdvanced,
    custom: p.tiers.getQuote,
  };

  return (
    <>
      <PageHead
        eyebrow={`02 / ${m.nav.pricing}`}
        title={p.title}
        heading={p.heading}
        lead={p.lead}
        className="one-line"
      />

      <section className="block">
        <div className="wrap">
          {/* Discounts on the left, quick estimate on the right. */}
          <div className="pk-pair">
            <div className="pk-sec">
              <div className="pk-title">
                <h2>{p.discount.heading}</h2>
                <span className="muted">{p.discount.sub}</span>
              </div>
              <div className="disc-wrap">
                <div className="disc">
                  <div className="disc-card">
                    <h3>{p.discount.volume.title}</h3>
                    <p className="muted">{p.discount.volume.sub}</p>
                    <ul>
                      {VOLUME_DISCOUNTS.map((t, i) => {
                        const next = VOLUME_DISCOUNTS[i + 1];
                        return (
                          <li key={t.min}>
                            <span>
                              {next
                                ? `${t.min}–${next.min - 1} ${unit}`
                                : `${m.pricing.discount.from} ${t.min} ${unit}`}
                            </span>
                            <b>{Math.round(t.rate * 100)}%</b>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="disc-card">
                    <h3>{p.discount.longTerm.title}</h3>
                    <p className="muted">{p.discount.longTerm.sub}</p>
                    <ul>
                      <li>
                        <span>{`${m.pricing.discount.from} ${LONG_TERM_DISCOUNT.months} ${p.discount.months}`}</span>
                        <b>{Math.round(LONG_TERM_DISCOUNT.rate * 100)}%</b>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="incl">
                  <b>{p.discount.formula.title}</b>
                  <p className="formula">{p.discount.formula.expression}</p>
                  <p className="muted">{`${p.discount.formula.example}: ${exampleLine(vnd)}`}</p>
                  <p className="muted">{p.discount.noStack}</p>
                </div>
              </div>
            </div>
            <div className="pk-sec">
              <div className="pk-title">
                <h2>{p.estimator.heading}</h2>
                <span className="muted">{p.estimator.sub}</span>
              </div>
              <PriceEstimator mode={mode} onModeChange={setMode} />
            </div>
          </div>

          {(["look", "cat"] as PricedService[]).map((s) => {
            const sec = p[s];
            return (
              <div className="pk-sec" key={s}>
                <div className="pk-title">
                  <h2>{sec.title}</h2>
                  <span className="muted">{sec.sub}</span>
                </div>
                <div className="tiers">
                  {TIERS.map((tier) => {
                    const popular = tier === "advanced";
                    return (
                      <div className={popular ? "tier pop" : "tier"} key={tier}>
                        {popular && (
                          <span className="pop-tag">{p.tiers.popular}</span>
                        )}
                        <h3>{p.tiers[tier]}</h3>
                        <div className="price">
                          {tier === "custom" ? (
                            p.tiers.customPrice
                          ) : (
                            <>
                              {tier === "advanced" && (
                                <s className="was">{vnd(origPrice(s))}</s>
                              )}
                              {vnd(PACKAGES[s][tier].price)}{" "}
                              <small>{perUnit[s]}</small>
                            </>
                          )}
                        </div>
                        <ul>
                          {sec.bullets[tier].map((raw, i) => {
                            const [head, ...subs] = raw.split("\n");
                            const bold = i === 0 && tier !== "custom";
                            const hl =
                              tier === "advanced" &&
                              (i === 0 || ADV_HIGHLIGHTS[s].includes(i));
                            return (
                              <li key={head} className={hl ? "hl" : undefined}>
                                {bold || subs.length > 0 ? <b>{head}</b> : head}
                                {subs.length > 0 && (
                                  <ul className="sub">
                                    {subs.map((x) => (
                                      <li key={x}>
                                        {x.split("|").map((part, n) => (
                                          <Fragment key={part}>
                                            {n > 0 && <br />}
                                            {part}
                                          </Fragment>
                                        ))}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                        <Link
                          className={popular ? "btn" : "btn line"}
                          href={href("lien-he")}
                        >
                          {cta[tier]}
                        </Link>
                      </div>
                    );
                  })}
                </div>
                {
                  <div className="incl">
                    <b>{sec.inclTitle}</b>
                    <ul>
                      {sec.incl.map((x) => {
                        const [h, ...rest] = x.split(": ");
                        return (
                          <li key={x}>
                            <b>{h}:</b> {rest.join(": ")}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                }
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
