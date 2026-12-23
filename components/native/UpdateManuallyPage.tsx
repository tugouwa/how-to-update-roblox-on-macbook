// The manual-update guide: the symptom matcher answers first (tool, then the
// worked example), then the four repair sections in order — stuck progress,
// the outdated loop, the clean reinstall, data safety — and the closing
// log-collection section and FAQ. Content arrives as a prop from the route's
// own renderer; each section keeps its frozen id as anchor.
import type { NativeRouteProps } from "@/components/native/registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import SymptomMatcher from "@/components/native/SymptomMatcher";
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

export default function UpdateManuallyPage({ content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const section = (id: string) => content.sections.find((s) => s.id === id);

  const symptoms = section("symptoms");
  const stuckProgress = section("stuck-progress");
  const outdatedLoop = section("outdated-loop");
  const reinstall = section("reinstall");
  const dataSafety = section("data-safety");
  const logs = section("logs");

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

        {symptoms ? (
          <section className="ss-section" id={symptoms.id}>
            <div className="ss-container band-narrow">
              {/* Frozen copy shard names this block #answer; the section's own
                  id stays `symptoms` (the matcher's links point at it). */}
              <span className="anchor" id="answer" />
              <h2>{symptoms.title}</h2>
              <SymptomMatcher t={t} />
              <Paragraphs text={symptoms.body} />
              <ItemsPlain items={symptoms.items ?? []} />
            </div>
          </section>
        ) : null}

        {stuckProgress ? (
          <section className="ss-section" id={stuckProgress.id}>
            <div className="ss-container band-narrow">
              <h2>{stuckProgress.title}</h2>
              <Paragraphs text={stuckProgress.body} />
              <StepsList steps={stuckProgress.steps ?? []} />
              {stuckProgress.table ? <DataTable table={stuckProgress.table} /> : null}
            </div>
          </section>
        ) : null}

        {outdatedLoop ? (
          <section className="ss-section" id={outdatedLoop.id}>
            <div className="ss-container band-narrow">
              <h2>{outdatedLoop.title}</h2>
              <Paragraphs text={outdatedLoop.body} />
              <StepsList steps={outdatedLoop.steps ?? []} />
            </div>
          </section>
        ) : null}

        {reinstall ? (
          <section className="ss-section" id={reinstall.id}>
            <div className="ss-container band-narrow">
              {/* Frozen shard: this 5-step reinstall block is #steps. */}
              <span className="anchor" id="steps" />
              <h2>{reinstall.title}</h2>
              <Paragraphs text={reinstall.body} />
              <StepsList steps={reinstall.steps ?? []} />
            </div>
          </section>
        ) : null}

        {dataSafety ? (
          <section className="ss-section" id={dataSafety.id}>
            <div className="ss-container band-narrow">
              <h2>{dataSafety.title}</h2>
              <Paragraphs text={dataSafety.body} />
              <ItemsCards items={dataSafety.items ?? []} />
            </div>
          </section>
        ) : null}

        {logs ? (
          <section className="ss-section" id={logs.id}>
            <div className="ss-container band-narrow">
              {/* Frozen shard: the version-requirement / fallback block is #notes. */}
              <span className="anchor" id="notes" />
              <h2>{logs.title}</h2>
              <Paragraphs text={logs.body} />
              <StepsList steps={logs.steps ?? []} />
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
              <a className="link-quiet" href="/roblox-wont-update/">
                {t.wontUpdateLabel}
              </a>
              <a className="link-quiet" href="/contact/">{t.closingFeedbackLabel}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
