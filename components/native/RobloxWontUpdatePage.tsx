// The symptom-driven troubleshooting guide for a Mac Roblox client that won't
// update: answer first, then the four common causes, the three-symptom triage,
// the quick-fix checklist, the full reinstall fallback and the after-update
// checks. Content arrives as a prop from the route's own renderer; each
// section keeps its frozen id as anchor. Same design family as /updates/ and
// /update-manually/ — no tool, no new look.
import type { NativeRouteProps } from "@/components/native/registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import {
  CtaButtons,
  Inline,
  ItemsCards,
  PageFaq,
  Paragraphs,
} from "@/components/native/blocks";

export default function RobloxWontUpdatePage({ content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-section doc-hero">
          <div className="ss-container band-narrow">
            <h1 className="text-display">{content.h1}</h1>
            {content.hint ? <p className="ss-hint"><Inline text={content.hint} /></p> : null}
            <p className="lede"><Inline text={content.heroText} /></p>
          </div>
        </section>

        {content.sections.map((section) => (
          <section className="ss-section" id={section.id} key={section.id}>
            <div className="ss-container band-narrow">
              <h2>{section.title}</h2>
              <Paragraphs text={section.body} />
              {section.items?.length ? <ItemsCards items={section.items} /> : null}
            </div>
          </section>
        ))}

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
