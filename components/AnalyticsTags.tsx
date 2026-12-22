"use client";

// Loads the owner's analytics tags from lib/site-config.json's analyticsTags
// on the production build only. The component renders nothing: each tag's
// script is appended to document.head from this effect, so preview and
// non-production builds ship no analytics at all. Like every client
// component it reads the config JSON directly, never lib/site-config.
//
// Vendor bootstrap is ordinary code here, not script text. The only URLs
// this file names are the vendor bootstrap endpoints below; Plausible's src
// always comes from the config. The Worker's CSP already allows these hosts
// (worker.mjs withMeasurementHosts + scripts/csp-script-hosts.mjs).
import { useEffect } from "react";
import rawSiteConfig from "@/lib/site-config.json";

type AnalyticsTagsConfig = {
  ga4?: string;
  gtm?: string;
  clarity?: string;
  cloudflare?: string;
  plausible?: { src?: string; domain?: string };
};

type GtagArg = string | Date | number | Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArg[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

let tagsLoaded = false;

export function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production" || tagsLoaded) return;
    const tags = (rawSiteConfig as { analyticsTags?: AnalyticsTagsConfig }).analyticsTags;
    if (!tags || typeof tags !== "object") return;
    tagsLoaded = true;

    const addScript = (src: string, attributes: Record<string, string> = {}) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      for (const [name, value] of Object.entries(attributes)) {
        script.setAttribute(name, value);
      }
      document.head.appendChild(script);
    };

    // Google Analytics 4.
    if (typeof tags.ga4 === "string" && tags.ga4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: GtagArg[]) {
        window.dataLayer?.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", tags.ga4);
      addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tags.ga4)}`);
    }

    // Microsoft Clarity.
    if (typeof tags.clarity === "string" && tags.clarity) {
      window.clarity =
        window.clarity ||
        function clarity(...args: unknown[]) {
          const fn = window.clarity as unknown as { q?: unknown[] };
          fn.q = fn.q || [];
          fn.q.push(args);
        };
      addScript(`https://www.clarity.ms/tag/${encodeURIComponent(tags.clarity)}`);
    }

    // Google Tag Manager.
    if (typeof tags.gtm === "string" && tags.gtm) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tags.gtm)}`);
    }

    // Cloudflare Web Analytics.
    if (typeof tags.cloudflare === "string" && tags.cloudflare) {
      addScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
      });
    }

    // Plausible: the src comes from the config, never written here.
    if (tags.plausible && typeof tags.plausible.src === "string" && tags.plausible.src) {
      try {
        const url = new URL(tags.plausible.src);
        if (url.protocol === "https:") {
          addScript(
            tags.plausible.src,
            typeof tags.plausible.domain === "string" && tags.plausible.domain
              ? { "data-domain": tags.plausible.domain }
              : {},
          );
        }
      } catch {
        // An invalid configured address is skipped, never loaded.
      }
    }
  }, []);

  return null;
}
