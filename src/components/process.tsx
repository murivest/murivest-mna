/** Process renders: compact strip (home) and full detail walk (/process). */
import Link from "next/link";
import { STEPS } from "../content/steps";

/** Compact six-column strip with a link into the full walk. */
export function ProcessStrip() {
  return (
    <div className="process-wrap">
      <ol className="process-list">
        {STEPS.map((s) => (
          <li key={s.num}>
            <Link href={`/process#step-${s.num}`}>
              <span className="process-num">{s.num}</span>
              <span className="process-name">{s.name}</span>
              <span className="process-line">{s.line}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="process-more reveal">
        <Link href="/process">How we run a mandate, step by step — objectives, decision gates, deliverables.</Link>
      </p>
    </div>
  );
}

/** Full detail: one block per step with the six board-memo fields. */
export function ProcessDetail() {
  return (
    <div className="process-detail">
      {STEPS.map((s) => (
        <section className="step-block" key={s.num} id={`step-${s.num}`}>
          <div className="step-head">
            <p className="num">{s.num}</p>
            <h2>{s.name}</h2>
            <p className="step-goal">{s.goal}</p>
          </div>
          <dl className="step-facts">
            <div className="fact-row">
              <dt>Activities</dt>
              <dd>{s.activities}</dd>
            </div>
            <div className="fact-row">
              <dt>Information required</dt>
              <dd>{s.information}</dd>
            </div>
            <div className="fact-row">
              <dt>Decision gate</dt>
              <dd>{s.gate}</dd>
            </div>
            <div className="fact-row">
              <dt>Deliverables</dt>
              <dd>{s.deliverables}</dd>
            </div>
            <div className="fact-row">
              <dt>Stakeholders</dt>
              <dd>{s.stakeholders}</dd>
            </div>
          </dl>
        </section>
      ))}
    </div>
  );
}
