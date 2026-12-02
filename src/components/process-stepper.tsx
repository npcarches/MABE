"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { FLOW_BADGES, FLOW_IMAGES, type Service } from "@/data/flow";
import { Img } from "./img";
import { Segmented, processOptions } from "./segmented";

/** Length of the fade-out before the stage content switches (matches the .stage.swap CSS transition). */
const SWAP_MS = 280;

/**
 * Five-step process walkthrough. `compact` (home page) shows only the service tabs and the numbered
 * steps with their key figures; the full version adds the detail stage below and changes only when a step is clicked.
 */
export function ProcessStepper({ compact = false }: { compact?: boolean }) {
  const { m } = useI18n();
  const [svc, setSvc] = useState<Service>("look");
  const [idx, setIdx] = useState(0);
  // Step whose text/image is on screen; trails `idx` by the fade-out when animating.
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);

  const steps = m.flow[svc].steps;
  const st = steps[shown];
  const stepCount = FLOW_IMAGES[svc].length;

  const go = (i: number, animate: boolean) => {
    setIdx(i);
    if (animate) setSwapping(true);
    else setShown(i);
  };

  // Fade out, then show the new step.
  useEffect(() => {
    if (!swapping) return;
    const id = setTimeout(() => {
      setShown(idx);
      setSwapping(false);
    }, SWAP_MS);
    return () => clearTimeout(id);
  }, [swapping, idx]);

  const chooseService = (s: Service) => {
    setSvc(s);
    setIdx(0);
    setShown(0);
    setSwapping(false);
  };

  const fillWidth = compact ? "100%" : `${(idx / (stepCount - 1)) * 100}%`;

  return (
    <>
      <Segmented
        className="seg seg-wrap"
        label={m.common.chooseService}
        options={processOptions(m)}
        value={svc}
        onChange={chooseService}
      />
      <p className="muted">{m.flow[svc].note}</p>

      <div className="stepper">
        <div className="track">
          <div className="track-line">
            <div className="fill" style={{ width: fillWidth }}></div>
          </div>
          {steps.map((s, i) =>
            compact ? (
              <div key={`${svc}-${i}`} className="node done">
                <span className="dot">{i + 1}</span>
                <span className="lbl">{s.label}</span>
                {FLOW_BADGES[i] && (
                  <span className="badge">{m.flowBadges[FLOW_BADGES[i]]}</span>
                )}
              </div>
            ) : (
              <button
                key={`${svc}-${i}`}
                type="button"
                className={
                  i < idx ? "node done" : i === idx ? "node on" : "node"
                }
                aria-label={`${m.common.step} ${i + 1}: ${s.label}`}
                aria-current={i === idx ? "step" : undefined}
                onClick={() => go(i, true)}
              >
                <span className="dot">{i + 1}</span>
                <span className="lbl">{s.label}</span>
                {FLOW_BADGES[i] && (
                  <span className="badge">{m.flowBadges[FLOW_BADGES[i]]}</span>
                )}
              </button>
            ),
          )}
        </div>
        {!compact && (
          <div className={swapping ? "stage swap" : "stage"}>
            <div className="stage-text">
              <h3>{`${m.common.step} ${shown + 1}: ${st.title}`}</h3>
              <ul>
                {st.bullets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="chips">
                {st.chips.map((x) => (
                  <span className="chip" key={x}>
                    {x}
                  </span>
                ))}
              </div>
              <div className="ctrls">
                <span className="count">{`${shown + 1} / ${stepCount}`}</span>
              </div>
            </div>
            <div className="stage-img">
              <Img
                k={FLOW_IMAGES[svc][shown]}
                alt={st.title}
                sizes="(max-width: 960px) 100vw, 560px"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
