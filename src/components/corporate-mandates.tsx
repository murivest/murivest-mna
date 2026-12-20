/** M&A section for large corporates operating in Africa: who the firm acts
 *  for, the mandate types, and the multi-jurisdiction clearance map. Semantic
 *  lists and a real table, so readers and machines get the same facts. */
import {
  AUDIENCES,
  CLEARANCE,
  CLEARANCE_HEAD,
  CLEARANCE_NOTE,
  MANDATE_TYPES,
} from "../content/corporate-mandates";

export default function CorporateMandates() {
  return (
    <section className="section" id="large-corporates" aria-labelledby="large-corporates-title">
      <div className="container">
        <div className="grid">
          <div className="col-main">
            <p className="sec-kicker sec-kicker--bronze reveal">
              <span aria-hidden="true">—</span> Large corporates in Africa
            </p>
            <h2 className="reveal" id="large-corporates-title">
              M&amp;A for the largest corporates operating in Africa.
            </h2>
          </div>
          <div className="col-body reveal">
            <p>
              Murivest M&amp;A Co. Ltd acts for boards of African-headquartered groups and for Fortune
              500 companies with African operations. A transaction at this scale crosses regulators,
              exchanges, competition authorities and borders. One senior team holds that process, so the
              board decides once and the filings follow in order.
            </p>
          </div>
        </div>

        <h3 className="reveal corp-subhead">Who the firm acts for</h3>
        <dl className="facts">
          {AUDIENCES.map((a) => (
            <div className="fact" key={a.name}>
              <dt>{a.name}</dt>
              <dd>{a.line}</dd>
            </div>
          ))}
        </dl>

        <h3 className="reveal corp-subhead">Mandates for large corporates</h3>
        <ol className="work-list">
          {MANDATE_TYPES.map((m) => (
            <li key={m.num} className="reveal">
              <span className="work-num">{m.num}</span>
              <span className="sector-focus-name">
                <span className="work-name">{m.name}</span>
                <span className="sector-focus-line">{m.line}</span>
              </span>
            </li>
          ))}
        </ol>

        <h3 className="reveal corp-subhead">The clearance map on a multi-country deal</h3>
        <figure className="article-table reveal">
          <div className="table-scroll">
            <table>
              <caption className="visually-hidden">
                Clearance layers on a cross-border transaction in Africa, what each decides and who holds it
              </caption>
              <thead>
                <tr>
                  {CLEARANCE_HEAD.map((h) => (
                    <th scope="col" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CLEARANCE.map(([layer, decides, owner]) => (
                  <tr key={layer}>
                    <th scope="row">{layer}</th>
                    <td>{decides}</td>
                    <td>{owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption>{CLEARANCE_NOTE}</figcaption>
        </figure>
      </div>
    </section>
  );
}