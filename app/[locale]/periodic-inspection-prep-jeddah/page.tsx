import React from "react";
import type { Metadata } from "next";
import { localPages } from "@/config/localPages";
import { LocalLandingPage } from "@/components/LocalLandingPage";

const pageConfig = localPages["periodic-inspection-prep-jeddah"];

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const isArabic = params.locale !== "en";
  const copy = isArabic ? pageConfig.ar : pageConfig.en;
  const baseUrl = "https://www.markazjeddah.site";
  const arUrl = `${baseUrl}/ar/${pageConfig.slug}/`;
  const enUrl = `${baseUrl}/en/${pageConfig.slug}/`;
  const canonical = isArabic ? arUrl : enUrl;

  return {
    title: { absolute: copy.seoTitle },
    description: copy.seoDescription,
    alternates: {
      canonical,
      languages: { ar: arUrl, en: enUrl, "x-default": arUrl },
    },
    openGraph: {
      title: copy.seoTitle,
      description: copy.seoDescription,
      url: canonical,
      siteName: "مركز جدة - Markaz Jeddah",
      locale: isArabic ? "ar_SA" : "en_US",
      type: "website",
      images: [{ url: "/og-image.jpg?v=2", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.seoTitle,
      description: copy.seoDescription,
      images: ["/og-image.jpg?v=2"],
    },
  };
}

export default function PeriodicInspectionPrepJeddahPage({ params }: { params: { locale: string } }) {
  return <LocalLandingPage config={pageConfig} locale={params.locale} />;
}
