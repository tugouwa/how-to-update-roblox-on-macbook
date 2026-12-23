// Shared leaf renderers for the site's pages — the repeated parts styled once
// (here and in app/globals.css) while each page keeps its own composition:
// one inline-markdown renderer for frozen copy, the FAQ, the numbered steps,
// card rows, the record table and the CTA buttons.
import { Fragment, type ReactNode } from "react";
import type { PageCta, PageSection, PageTable } from "@/lib/content";

type Item = { title: string; body: string; rows?: { label: string; text: string }[] };

/** [text](href) inside frozen copy becomes a real link. */
export function Inline({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        return m ? (
          <a key={i} href={m[2]}>{m[1]}</a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

/** A frozen body string split on blank lines into paragraphs. */
export function Paragraphs({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split(/\n\n+/).map((p, i) => (
        <p key={i}><Inline text={p} /></p>
      ))}
    </>
  );
}

/** Collapsible FAQ rows; the first is open. Filled cards, no hairlines. */
export function PageFaq({ items }: { items: { question: string; answer: string }[] }): ReactNode {
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <details key={i} className="faq-item" open={i === 0}>
          <summary>{f.question}</summary>
          <div className="faq-answer"><Inline text={f.answer} /></div>
        </details>
      ))}
    </div>
  );
}

/** Numbered steps as filled cards. Content titles may carry their own "1." —
 *  the counter provides the number, so a leading one is stripped. */
export function StepsList({ steps }: { steps: NonNullable<PageSection["steps"]> }): ReactNode {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={i}>
          <div>
            <h3><Inline text={s.title.replace(/^\d+\.\s*/, "")} /></h3>
            <p><Inline text={s.body} /></p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Title+body items as a card row (optionally stacked, optionally with the
 *  site's entity icons on top). */
export function ItemsCards({ items, icons, stack = false }: { items: Item[]; icons?: Array<string | undefined>; stack?: boolean }): ReactNode {
  return (
    <div className={stack ? "duo duo-stack" : "duo"}>
      {items.map((item, i) => (
        <div key={i} className="duo-card">
          {icons?.[i] ? <img className="card-icon" src={icons[i]} alt="" width={34} height={34} /> : null}
          <h3><Inline text={item.title} /></h3>
          <p><Inline text={item.body} /></p>
        </div>
      ))}
    </div>
  );
}

/** Title+body items as a plain list (the title leads each entry). */
export function ItemsPlain({ items }: { items: Item[] }): ReactNode {
  return (
    <ul className="plain">
      {items.map((item, i) => (
        <li key={i}>
          <h3><Inline text={item.title} /></h3>
          {item.rows?.length ? (
            <dl className="plain-rows">
              {item.rows.map((row, j) => (
                <div key={j} className="plain-row">
                  <dt><Inline text={row.label} /></dt>
                  <dd><Inline text={row.text} /></dd>
                </div>
              ))}
            </dl>
          ) : (
            <p><Inline text={item.body} /></p>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The record table with row lines, status chips and labelled rows on phones.
 *  The caption carries the last-checked date, stated once, beside the table. */
export function DataTable({ table }: { table: PageTable }): ReactNode {
  return (
    <table className="data-card">
      {table.caption ? <caption>{table.caption}</caption> : null}
      <thead>
        <tr>{table.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
      </thead>
      <tbody>
        {table.rows.map((row, r) => (
          <tr key={r}>
            {row.cells.map((cell, i) => (
              <td key={i} data-label={table.columns[i]}>
                {i === row.cells.length - 1 && row.status ? <span className="chip">{cell}</span> : cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A code-drawn flow diagram (frozen copy's `flows`): filled chip nodes
 *  joined by arrows, captioned below. No hairlines or stroke boxes. */
export function FlowDiagram({ flow }: { flow?: { caption: string; nodes: string[] } }): ReactNode {
  if (!flow || !flow.nodes.length) return null;
  return (
    <figure className="flow-fig">
      <div className="flow" role="img" aria-label={flow.caption}>
        {flow.nodes.map((n, i) => (
          <Fragment key={i}>
            {i > 0 ? <span className="flow-arrow" aria-hidden="true">→</span> : null}
            <span className="flow-node">{n}</span>
          </Fragment>
        ))}
      </div>
      <figcaption className="figcap">{flow.caption}</figcaption>
    </figure>
  );
}

/** The page's CTAs from the frozen copy: primary as the accent button,
 *  secondary as the quiet surface button. */
export function CtaButtons({ ctas }: { ctas: PageCta[] }): ReactNode {
  return (
    <div className="cta-row">
      {ctas.map((c, i) => (
        <a key={i} className={c.primary ? "btn btn-primary" : "btn btn-ghost"} href={c.href}>{c.label}</a>
      ))}
    </div>
  );
}