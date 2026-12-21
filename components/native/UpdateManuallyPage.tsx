// The manual-update guide: when a reinstall is actually needed, the five
// numbered steps, the version/network notes, the FAQ, and the closing action
// back to the home page's three-path comparison. Content arrives as a prop
// from the route's own renderer; each section keeps its frozen id as anchor.
import type { NativeRouteProps } from "@/components/native/registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import {
  CtaButtons,
  Inline,
  ItemsCards,
  PageFaq,
  Paragraphs,
  StepsList,
} from "@/components/native/blocks";

export default function UpdateManuallyPage({ content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const answer = content.sections.find((s) => s.id === "answer");
  const pathOne = content.sections.find((s) => s.id === "path-one");
  const steps = content.sections.find((s) => s.id === "steps");
  const notes = content.sections.find((s) => s.id === "notes");

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-section doc-hero">
          <div className="ss-container band-narrow">
            <h1>{content.h1}</h1>
            <p className="lede"><Inline text={content.heroText} /></p>
          </div>
        </section>

        {answer ? (
          <section className="ss-section" id={answer.id}>
            <div className="ss-container band-narrow">
              <h2>{answer.title}</h2>
              <Paragraphs text={answer.body} />
              <ItemsCards items={answer.items ?? []} />
            </div>
          </section>
        ) : null}

        {pathOne ? (
          <section className="ss-section" id={pathOne.id}>
            <div className="ss-container band-narrow">
              <h2>{pathOne.title}</h2>
              <Paragraphs text={pathOne.body} />
              <StepsList steps={pathOne.steps ?? []} />
            </div>
          </section>
        ) : null}

        {steps ? (
          <section className="ss-section" id={steps.id}>
            <div className="ss-container band-narrow">
              <h2>{steps.title}</h2>
              <Paragraphs text={steps.body} />
              <StepsList steps={steps.steps ?? []} />
            </div>
          </section>
        ) : null}

        {notes ? (
          <section className="ss-section" id={notes.id}>
            <div className="ss-container band-narrow">
              <h2>{notes.title}</h2>
              <Paragraphs text={notes.body} />
              <ItemsCards items={notes.items ?? []} />
            </div>
          </section>
        ) : null}

        {content.faq?.length ? (
          <section className="ss-section" id="faq">
            <div className="ss-container band-narrow">
              <h2>{t.faqHeading}</h2>
              <PageFaq items={content.faq} />
            </div>
          </section>
        ) : null}

        <section className="ss-section ss-closing" id="actions">
          <div className="ss-container">
            <div className="closing-actions">
              <CtaButtons ctas={content.ctas} />
              <a className="link-quiet" href="/contact/">{t.closingFeedbackLabel}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
