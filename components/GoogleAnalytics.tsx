"use client";

import React from "react";
import Script from "next/script";
import { siteConfig } from "@/config/site";

export const GoogleAnalytics: React.FC = () => {
  const tagId = process.env.NEXT_PUBLIC_GA_ID || siteConfig.analytics.googleAnalyticsId;

  if (!tagId || tagId.trim() === "") return null;

  const isGtm = tagId.startsWith("GTM-");

  if (isGtm) {
    return (
      <>
        {/* Google Tag Manager / Google Tag */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${tagId}`}
        />
        <Script
          id="google-tag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${tagId}');
            `,
          }}
        />
      </>
    );
  }

  return (
    <>
      {/* Google Analytics GA4 */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${tagId}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
};
