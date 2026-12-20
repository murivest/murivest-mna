/** Representative mandate formats grid with the illustrative labelling. */
import { FORMATS, FORMAT_LABEL } from "../content/formats";

export default function Formats({ compact = false }: { compact?: boolean }) {
  return (
    <div className="formats-wrap">
      <p className="format-note" role="note">
        <span className="format-badge">Illustrative</span>
        {FORMAT_LABEL}
      </p>
      <ol className="format-grid" aria-label="Representative mandate formats">
        {FORMATS.map((f) => (
          <li className="format-card" key={f.num}>
            <p className="num">{f.num}</p>
            <h3>{f.name}</h3>
            <p className="format-row">
              <span className="format-key">Situation</span>
              {f.situation}
            </p>
            {!compact ? (
              <p className="format-row">
                <span className="format-key">What we hold</span>
                {f.held}
              </p>
            ) : null}
            <p className="format-row format-row--last">
              <span className="format-key">The board question</span>
              <em>{f.question}</em>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}