// The site's shared chrome: the header with the brand and the nav strip, the
// footer as the site's map, and the skip link every page starts with. Every
// label comes from lib/ui-strings.ts or the config prop the page passes (its
// lib/site-config.json values); no inline literals, and a client component
// never imports lib/site-config — only its SiteConfig type, which compiles
// away.
"use client";

import { usePathname } from "next/navigation";
import type { SiteConfig } from "@/lib/site-config";
import { formatMessage, uiStringsFor } from "@/lib/ui-strings";
import { SiteEvents } from "@/components/SiteEvents";

function normalizePath(path: string | undefined): string {
  const trimmed = (path || "/").trim();
  return trimmed.replace(/\/+$/, "") || "/";
}

export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const t = uiStringsFor(config.language);
  const current = normalizePath(currentPath ?? usePathname());
  const contact = config.routes.find((r) => r.path === "/contact/");
  return (
    <header className="ss-header">
      <a className="skip-link" href="#main">{t.skipToContent}</a>
      <div className="ss-header-row">
        <a className="brand" href="/">
          {config.brandLogo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={config.brandLogo} alt="" width={34} height={34} className="brand-logo" />
          ) : null}
          <span className="brand-name">{t.brandLabel}</span>
        </a>
        <nav className="ss-header-links" aria-label={t.menuLabel}>
          {config.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={current === normalizePath(link.href) ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
          {contact ? (
            <a
              href={contact.path}
              aria-current={current === normalizePath(contact.path) ? "page" : undefined}
            >
              {contact.navLabel}
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ config }: { config: SiteConfig }) {
  const t = uiStringsFor(config.language);
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="ss-footer">
        <div className="ss-container">
          <div className="ss-footer-columns">
            {(config.footerGroups ?? []).map((group) => (
              <div key={group.title} className="ss-footer-group">
                <h3>{group.title}</h3>
                <nav aria-label={group.title}>
                  {group.links.map((link) => (
                    <a key={link.href} href={link.href}>{link.label}</a>
                  ))}
                </nav>
              </div>
            ))}
          </div>
          {config.footerNote ? <p className="ss-footer-note">{config.footerNote}</p> : null}
          <p className="ss-footer-small">
            {formatMessage(t.footerCopyright, { year, name: config.brandName })}
          </p>
        </div>
      </footer>
      <SiteEvents />
    </>
  );
}
