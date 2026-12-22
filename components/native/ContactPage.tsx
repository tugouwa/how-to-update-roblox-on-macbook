// The contact page: the form is the page's tool — what to write sits beside
// the fields it guides, what this site cannot handle sits in the aside, and
// who maintains the site closes with the page's CTAs and the way back to the
// form. Content arrives as a prop from the route's own renderer.
import type { NativeRouteProps } from "@/components/native/registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { ContactForm } from "@/components/native/ContactForm";
import { CtaButtons, Inline, ItemsCards, ItemsPlain, Paragraphs } from "@/components/native/blocks";

export default function ContactPage({ content, config, route }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const whatToWrite = content.sections.find((s) => s.id === "what-to-write");
  const cannotHelp = content.sections.find((s) => s.id === "what-we-cannot-help");
  const whoRuns = content.sections.find((s) => s.id === "who-runs-this");

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-section doc-hero">
          <div className="ss-container band-narrow">
            <h1>{content.h1}</h1>
            <p className="lede"><Inline text={content.heroText} /></p>
            {route.lastModified ? (
              <p className="doc-meta">最后更新：<time dateTime={route.lastModified}>{route.lastModified}</time></p>
            ) : null}
          </div>
        </section>

        <section className="ss-section" id="write">
          <div className="ss-container split">
            <div className="ss-tool contact-card">
              {whatToWrite ? (
                <section id={whatToWrite.id}>
                  <h2>{whatToWrite.title}</h2>
                  <p><Inline text={whatToWrite.body} /></p>
                  <ItemsPlain items={whatToWrite.items ?? []} />
                </section>
              ) : null}
              <ContactForm t={t} pagePath="/contact/" />
            </div>
            {cannotHelp ? (
              <aside className="sticky aside-cards" id={cannotHelp.id}>
                <h2>{cannotHelp.title}</h2>
                <p><Inline text={cannotHelp.body} /></p>
                <ItemsCards items={cannotHelp.items ?? []} stack />
              </aside>
            ) : null}
          </div>
        </section>

        {whoRuns ? (
          <section className="ss-section" id={whoRuns.id}>
            <div className="ss-container band-narrow">
              <h2>{whoRuns.title}</h2>
              <Paragraphs text={whoRuns.body} />
              <div className="closing-actions">
                <CtaButtons ctas={content.ctas} />
                <a className="link-quiet" href="#contact-form">{t.backToFormLabel}</a>
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}
