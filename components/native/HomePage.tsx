// The home page, ported from the approved first-screen draft
// (.shipsite/plan/approved-drafts/home.html): the symptom-path finder is the
// first screen; below it the short answer beside the hero figure, the three
// paths with their record table, path one's steps, the FAQ and the closing
// actions, each answered once, in the order the composition gives.
import type { NativeRouteProps } from "@/components/native/registry";
import { formatMessage, uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import PathFinder from "@/components/native/PathFinder";
import {
  CtaButtons,
  DataTable,
  Inline,
  ItemsCards,
  ItemsPlain,
  PageFaq,
  Paragraphs,
  StepsList,
} from "@/components/native/blocks";

export default function HomePage({ content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const pathsSection = content.sections.find((s) => s.id === "paths");
  const table = pathsSection?.table;
  const icons = (table?.rows ?? []).map((r) => (r.recordKey ? `/images/entities/${r.recordKey}.svg` : undefined));

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-hero">
          <div className="ss-hero-head">
            <h1>{content.h1}</h1>
          </div>
          <div className="ss-hero-tool" id="path-finder-wrap">
            <PathFinder
              t={t}
              dataset={{
                columns: table?.columns ?? [],
                rows: (table?.rows ?? []).map((r) => ({ cells: r.cells })),
              }}
            />
          </div>
          <div className="ss-container hero-media">
            <p className="lede"><Inline text={content.heroText} /></p>
            <figure className="hero-fig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={content.hero?.src ?? "/images/slots/home-hero.png"}
                alt={content.hero?.alt ?? ""}
                width={940}
                height={650}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="figcap">
                图片来源：<a href={content.hero?.sourceUrl ?? "#"}>{content.hero?.credit}</a>
              </figcaption>
            </figure>
          </div>
        </section>

        {content.sections.map((section) => {
          if (section.id === "answer") {
            return (
              <section key={section.id} className="ss-section" id="answer">
                <div className="ss-container band-narrow">
                  <h2>{section.title}</h2>
                  <Paragraphs text={section.body} />
                  <ItemsPlain items={section.items ?? []} />
                </div>
              </section>
            );
          }
          if (section.id === "paths" && table) {
            return (
              <section key={section.id} className="ss-section" id="paths">
                <div className="ss-container split">
                  <div>
                    <h2>{section.title}</h2>
                    <Paragraphs text={section.body} />
                    <ItemsCards items={section.items ?? []} icons={icons} />
                    <DataTable table={table} />
                  </div>
                  <aside className="sticky">
                    <strong>{t.asideSourceHeading}</strong>
                    <p>{formatMessage(t.asideCheckedLine, { date: table.lastCheckedAt ?? "" })}</p>
                    <ul>
                      {table.rows.map((r) => (
                        <li key={r.recordKey ?? r.cells[0]}>{r.cells[0]}</li>
                      ))}
                    </ul>
                    <p><a href="/update-manually/">{t.asideLinkText}</a></p>
                  </aside>
                </div>
              </section>
            );
          }
          if (section.id === "steps") {
            const steps = section.steps ?? [];
            return (
              <section key={section.id} className="ss-section" id="steps">
                <div className="ss-container band-narrow">
                  <h2>{section.title}</h2>
                  <Paragraphs text={section.body} />
                  <ol className="flow-strip" aria-label={`${section.title} 一览`}>
                    {steps.map((s, i) => (
                      <li key={i}>
                        <span className="flow-num" aria-hidden="true">{i + 1}</span>
                        <span>{s.title}</span>
                      </li>
                    ))}
                  </ol>
                  <StepsList steps={steps} />
                </div>
              </section>
            );
          }
          return null;
        })}

        {content.faq?.length ? (
          <section className="ss-section" id="faq">
            <div className="ss-container band-narrow">
              <h2>{t.faqHeading}</h2>
              <PageFaq items={content.faq} />
            </div>
          </section>
        ) : null}

        <section className="ss-section ss-closing" id="actions">
          <div className="ss-container closing-band">
            <h2>{t.closingTitle}</h2>
            <p>{t.closingLine}</p>
            <div className="closing-actions">
              <CtaButtons ctas={content.ctas} />
              <a className="link-quiet" href="#path-finder-wrap">{t.closingBackLabel}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
