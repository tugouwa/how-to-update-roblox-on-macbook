// The privacy policy: one reading column, the policy's own sections in order.
// Content arrives as a prop from the route's own renderer.
import type { NativeRouteProps } from "@/components/native/registry";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { Inline, Paragraphs } from "@/components/native/blocks";

export default function PrivacyPage({ content, config }: NativeRouteProps) {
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
        <section className="ss-section">
          <div className="ss-container band-narrow doc-body">
            {content.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                <Paragraphs text={s.body} />
              </section>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
