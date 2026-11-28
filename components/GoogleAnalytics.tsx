"use client";

import React from "react";
import Script from "next/script";
import { siteConfig } from "@/config/site";

export const GoogleAnalytics: React.FC = () => {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || siteConfig.analytics.googleAnalyticsId || "G-YZ52MKYE1V";
  const gtmId = siteConfig.analytics.googleTagManagerId || "GTM-TXMLX45L";

  if (!gaId || gaId.trim() === "") return null;

  return (
    <>
      {/* Google Analytics GA4 gtag.js */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}', {
              page_path: window.location.pathname,
            });
            ${gtmId ? `gtag('config', '${gtmId}');` : ""}
          `,
        }}
      />
    </>
  );
};
