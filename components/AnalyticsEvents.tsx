"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor || typeof window.gtag !== "function") return;

      const href = anchor.getAttribute("href") || "";
      const pagePath = window.location.pathname;
      const linkText = (anchor.textContent || "").trim().slice(0, 80);

      if (href.includes("wa.me/")) {
        window.gtag("event", "whatsapp_click", {
          event_category: "lead",
          event_label: linkText || "WhatsApp CTA",
          page_path: pagePath,
          link_url: href,
        });
      } else if (href.startsWith("tel:")) {
        window.gtag("event", "phone_call_click", {
          event_category: "lead",
          event_label: linkText || href,
          page_path: pagePath,
          link_url: href,
        });
      } else if (
        href.includes("maps.app.goo.gl") ||
        href.includes("google.com/maps") ||
        href.includes("maps.google.com")
      ) {
        window.gtag("event", "maps_directions_click", {
          event_category: "local_intent",
          event_label: linkText || "Google Maps Link",
          page_path: pagePath,
          link_url: href,
        });
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
