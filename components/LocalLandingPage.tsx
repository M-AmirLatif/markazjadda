import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { localPages, localPageSlugs, type LocalPageConfig } from "@/config/localPages";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Navigation,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
} from "lucide-react";

interface LocalLandingPageProps {
  config: LocalPageConfig;
  locale: string;
}

const BASE_URL = "https://www.markazjeddah.site";

export const LocalLandingPage: React.FC<LocalLandingPageProps> = ({
  config,
  locale,
}) => {
  const isArabic = locale !== "en";
  const copy = isArabic ? config.ar : config.en;
  const pageUrl = `${BASE_URL}/${isArabic ? "ar" : "en"}/${config.slug}/`;
  const homeUrl = `${BASE_URL}/${isArabic ? "ar" : "en"}/`;
  const servicesUrl = `${BASE_URL}/${isArabic ? "ar" : "en"}/services/`;

  const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    copy.whatsappMsg
  )}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.serviceSchemaName,
    serviceType: copy.serviceSchemaType,
    description: copy.seoDescription,
    url: pageUrl,
    areaServed: {
      "@type": "City",
      name: "Jeddah",
    },
    provider: {
      "@type": "AutoBodyShop",
      "@id": `${BASE_URL}/#business`,
      name: isArabic ? siteConfig.name.ar : siteConfig.name.en,
      telephone: siteConfig.contact.phoneRaw,
      url: BASE_URL,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const relatedPages = localPageSlugs
    .filter((slug) => slug !== config.slug)
    .map((slug) => localPages[slug]);

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: isArabic ? "الرئيسية" : "Home", url: homeUrl },
          { name: isArabic ? "الخدمات" : "Services", url: servicesUrl },
          { name: copy.h1, url: pageUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Visual Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-shop-muted mb-8"
      >
        <Link href={`/${locale}/`} className="hover:text-shop-gold transition-colors">
          {isArabic ? "الرئيسية" : "Home"}
        </Link>
        {isArabic ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        <Link href={`/${locale}/services/`} className="hover:text-shop-gold transition-colors">
          {isArabic ? "الخدمات" : "Services"}
        </Link>
        {isArabic ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        <span className="text-shop-gold font-semibold">{copy.badge}</span>
      </nav>

      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-shop-gold bg-shop-gold/10 px-3.5 py-1.5 rounded-full border border-shop-gold/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{copy.badge}</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {copy.h1}
          </h1>
          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {copy.lead}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-shop-gold hover:bg-shop-gold-hover text-neutral-950 font-extrabold text-sm sm:text-base transition-all shadow-lg shadow-shop-gold/20 active:scale-95"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>{isArabic ? "تواصل عبر واتساب الآن" : "Chat on WhatsApp"}</span>
            </a>

            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-shop-card hover:bg-shop-charcoal border border-shop-border text-white font-bold text-sm sm:text-base transition-all"
            >
              <Phone className="w-4 h-4 text-shop-gold" />
              <span className="phone-number ltr-number">{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-950 border border-shop-gold/30 shadow-2xl">
            {config.heroMedia.type === "video" ? (
              <video
                src={config.heroMedia.src}
                poster={config.heroMedia.poster}
                preload="metadata"
                controls
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={config.heroMedia.src}
                alt={isArabic ? config.heroMedia.altAr : config.heroMedia.altEn}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mb-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">
          {copy.highlightsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel space-y-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-shop-gold/15 text-shop-gold flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process + Secondary Photo */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 p-6 sm:p-10 rounded-3xl bg-shop-card border border-shop-border glossy-panel">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {copy.stepsTitle}
          </h2>
          <div className="space-y-3">
            {copy.steps.map((step, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-shop-charcoal/80 border border-white/5 flex items-start gap-3 text-sm text-slate-200"
              >
                <span className="w-6 h-6 rounded-full bg-shop-gold text-neutral-950 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950 border border-shop-border">
            <img
              src={config.secondaryImage.src}
              alt={isArabic ? config.secondaryImage.altAr : config.secondaryImage.altEn}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Local Areas Served */}
      <section className="mb-16 p-6 sm:p-10 rounded-3xl bg-shop-charcoal/60 border border-shop-gold/25">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-shop-gold shrink-0" />
              <span>{copy.areasTitle}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
              {copy.areasNote}
            </p>
          </div>
          <a
            href={siteConfig.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-shop-gold hover:bg-shop-gold-hover text-neutral-950 font-bold text-xs sm:text-sm shrink-0"
          >
            <Navigation className="w-4 h-4 fill-current" />
            <span>{isArabic ? "افتح الموقع على خرائط جوجل" : "Open in Google Maps"}</span>
          </a>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {copy.areas.map((area, idx) => (
            <span
              key={idx}
              className="px-3.5 py-2 rounded-xl bg-shop-card border border-white/10 text-xs sm:text-sm font-semibold text-slate-200"
            >
              {area}
            </span>
          ))}
        </div>
      </section>

      {/* Focused FAQs */}
      <section className="mb-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
          {copy.faqsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-shop-card border border-shop-border space-y-2.5"
            >
              <h3 className="text-sm sm:text-base font-bold text-shop-gold">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Local Services */}
      <section className="mb-16">
        <h2 className="text-xl font-extrabold text-white mb-5">
          {isArabic ? "خدمات أخرى متخصصة بجدة" : "Other Specialized Services in Jeddah"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedPages.map((rel) => {
            const relCopy = isArabic ? rel.ar : rel.en;
            return (
              <Link
                key={rel.slug}
                href={`/${locale}/${rel.slug}/`}
                className="p-5 rounded-2xl bg-shop-card border border-shop-border hover:border-shop-gold/50 transition-all group flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-bold text-shop-gold block mb-1">
                    {relCopy.badge}
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-shop-gold transition-colors">
                    {relCopy.h1}
                  </span>
                </div>
                {isArabic ? (
                  <ArrowLeft className="w-4 h-4 text-shop-gold shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-shop-gold shrink-0" />
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-3xl bg-gradient-to-br from-amber-500 via-shop-gold to-yellow-600 p-8 sm:p-12 text-neutral-950 shadow-2xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">{copy.ctaTitle}</h2>
          <p className="text-sm sm:text-base font-medium opacity-90">{copy.ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-neutral-950 hover:bg-neutral-900 text-white font-extrabold text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current text-shop-gold" />
              <span>{isArabic ? "راسلنا عبر واتساب" : "Message Us on WhatsApp"}</span>
            </a>
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/25 hover:bg-white/35 text-neutral-950 font-bold text-sm transition-all"
            >
              <span>{isArabic ? "الموقع ونموذج الاستفسار" : "Location & Inquiry Form"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
