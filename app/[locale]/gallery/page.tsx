import React from "react";
import type { Metadata } from "next";
import { getDictionary, isRtl } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildPageMetadata(params.locale, "gallery");
}
import { siteConfig } from "@/config/site";
import { GalleryGrid } from "@/components/GalleryGrid";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Camera, Sparkles, ShieldCheck } from "lucide-react";

export default function GalleryPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const isArabic = isRtl(locale);
  const baseUrl = "https://www.markazjeddah.site";
  const langPrefix = isArabic ? "ar" : "en";

  const videoItems = siteConfig.gallery.filter((item) => item.type === "video");
  const videoListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: videoItems.map((vid, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "VideoObject",
        name: isArabic ? vid.titleAr : vid.titleEn,
        description: isArabic ? vid.titleAr : vid.titleEn,
        thumbnailUrl: vid.poster ? `${baseUrl}${vid.poster}` : `${baseUrl}/og-image.jpg?v=2`,
        contentUrl: `${baseUrl}${vid.src}`,
        uploadDate: "2026-11-28T00:00:00+03:00",
        publisher: {
          "@type": "AutoBodyShop",
          "@id": `${baseUrl}/#business`,
          name: isArabic ? siteConfig.name.ar : siteConfig.name.en,
        },
      },
    })),
  };

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: isArabic ? "الرئيسية" : "Home", url: `${baseUrl}/${langPrefix}/` },
          { name: isArabic ? "أعمالنا" : "Gallery", url: `${baseUrl}/${langPrefix}/gallery/` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoListSchema) }}
      />
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold text-shop-gold uppercase tracking-wider bg-shop-gold/10 px-3 py-1 rounded-full border border-shop-gold/20">
          {dict.galleryPage.badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4">
          {dict.galleryPage.title}
        </h1>
        <p className="text-sm sm:text-base text-shop-muted leading-relaxed">
          {dict.galleryPage.subtitle}
        </p>
      </div>

      {/* Featured Before/After Interactive Section */}
      <div className="mb-20">
        <div className="text-center mb-6">
          <span className="text-xs font-bold text-shop-gold bg-shop-gold/10 px-3 py-1 rounded-full border border-shop-gold/20 inline-block">
            {dict.common.beforeAfter}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">
            {isArabic ? "مقارنة حقيقية: صدمة الشاسيه والرفرف قبل وبعد السمكرة" : "Real Comparison: Collision Damage Before & After Restoration"}
          </h2>
        </div>

        <BeforeAfterSlider
          beforeSrc="/assets/posters/video_12.webp"
          afterSrc="/assets/posters/video_14.webp"
          beforeLabel={dict.galleryPage.before}
          afterLabel={dict.galleryPage.after}
          titleAr="إصلاح سمكرة صدمة خلفية وتعديل استقامة الشاسيه"
          titleEn="Rear Collision Repair & Unibody Straightening"
          locale={locale}
        />
      </div>

      {/* Full Real Works Filterable Gallery */}
      <GalleryGrid items={siteConfig.gallery} locale={locale} dict={dict} />
    </div>
  );
}
