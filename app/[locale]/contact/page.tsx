import React from "react";
import type { Metadata } from "next";
import { getDictionary, isRtl } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildPageMetadata(params.locale, "contact");
}
import { siteConfig } from "@/config/site";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { MapPin, Phone, MessageCircle, Clock, ExternalLink, Navigation, QrCode, Download } from "lucide-react";
import { ServiceInquiryForm } from "@/components/ServiceInquiryForm";

export default function ContactPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const isArabic = isRtl(locale);
  const baseUrl = "https://www.markazjeddah.site";
  const langPrefix = isArabic ? "ar" : "en";

  const directWhatsAppUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    isArabic ? siteConfig.contact.defaultWhatsAppMsgAr : siteConfig.contact.defaultWhatsAppMsgEn
  )}`;

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: isArabic ? "الرئيسية" : "Home", url: `${baseUrl}/${langPrefix}/` },
          { name: isArabic ? "تواصل معنا" : "Contact", url: `${baseUrl}/${langPrefix}/contact/` },
        ]}
      />
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold text-shop-gold uppercase tracking-wider bg-shop-gold/10 px-3 py-1 rounded-full border border-shop-gold/20">
          {dict.contactPage.badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4">
          {dict.contactPage.title}
        </h1>
        <p className="text-sm sm:text-base text-shop-muted leading-relaxed">
          {dict.contactPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Phone & WhatsApp */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel">
            <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-shop-gold" />
              <span>{dict.contactPage.phoneTitle}</span>
            </h2>

            <div className="space-y-4">
              <div>
                <span className="text-xs text-shop-muted block mb-1">
                  {isArabic ? "الاتصال المباشر:" : "Direct Call:"}
                </span>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="text-lg font-bold text-white hover:text-shop-gold phone-number"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div>
                <span className="text-xs text-shop-muted block mb-2">
                  {isArabic ? "محادثة واتساب الفورية:" : "Instant WhatsApp Chat:"}
                </span>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{isArabic ? "تحدث عبر واتساب الآن" : "Chat on WhatsApp Now"}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Address & Landmarks */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel">
            <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-shop-gold" />
              <span>{dict.contactPage.addressTitle}</span>
            </h2>

            <p className="text-sm text-white font-medium mb-3">
              {isArabic ? siteConfig.location.addressAr : siteConfig.location.addressEn}
            </p>

            <div className="p-3.5 rounded-xl bg-shop-charcoal/80 border border-white/5 text-xs text-shop-muted space-y-1 mb-5">
              <strong className="text-shop-gold block mb-1">
                {dict.common.landmarks}:
              </strong>
              {isArabic ? (
                <>
                  <p>• {siteConfig.location.landmarksAr[0]}</p>
                  <p>• {siteConfig.location.landmarksAr[1]}</p>
                </>
              ) : (
                <>
                  <p>• {siteConfig.location.landmarksEn[0]}</p>
                  <p>• {siteConfig.location.landmarksEn[1]}</p>
                </>
              )}
            </div>

            <a
              href={siteConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-shop-gold hover:bg-shop-gold-hover text-neutral-950 font-bold text-sm shadow-md"
            >
              <Navigation className="w-4 h-4 fill-current" />
              <span>{dict.contactPage.directionsBtn}</span>
            </a>
          </div>

          {/* Card 3: Hours & Schedule */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-shop-gold" />
              <span>{dict.contactPage.hoursTitle}</span>
            </h2>
            <div className="space-y-1.5 text-xs sm:text-sm text-slate-300">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="font-semibold text-white">{isArabic ? "السبت – الخميس:" : "Saturday – Thursday:"}</span>
                <span className="text-shop-gold font-bold">9:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="font-semibold text-white">{isArabic ? "الجمعة:" : "Friday:"}</span>
                <span className="text-shop-gold font-bold">{isArabic ? "5:00 م – 10:00 م (بعد العصر)" : "5:00 PM – 10:00 PM (After Asr)"}</span>
              </div>
            </div>
          </div>

          {/* Card 4: Official CR & Payment Methods */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel space-y-4">
            <div>
              <span className="text-xs text-shop-muted block mb-1">
                {isArabic ? "التسجيل التجاري والاعتماد الرسمي:" : "Commercial Registration & Licensing:"}
              </span>
              <p className="text-sm font-bold text-white">
                {isArabic ? "السجل التجاري: 7040610946" : "CR Number: 7040610946"}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {isArabic ? "إشراف وإدارة: م. شهباز مجيد" : "Supervised by: M. Shahbaz Majeed"}
              </p>
            </div>

            <div className="pt-3 border-t border-white/5">
              <span className="text-xs font-bold text-shop-gold block mb-2">
                {isArabic ? "طرق الدفع المتاحة بالمركز:" : "Accepted Payment Methods:"}
              </span>
              <div className="flex flex-wrap gap-1.5 text-xs text-slate-200">
                <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-shop-gold/30 text-shop-gold font-semibold">مدى Mada</span>
                <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-white/10 font-medium">شبكة Shabka POS</span>
                <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-white/10 font-medium">{isArabic ? "تحويل الأهلي SNB" : "SNB Transfer"}</span>
                <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-white/10 font-medium">{isArabic ? "كاش نقداً" : "Cash"}</span>
                <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-white/10 font-medium">Apple Pay</span>
              </div>
            </div>
          </div>

          {/* Card 5: Workshop QR Code for Invoices, Counters & Sharing */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-gold/30 glossy-panel space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <QrCode className="w-5 h-5 text-shop-gold" />
              <span>{isArabic ? "باركود الموقع للطباعة والمشاركة (QR Code)" : "Workshop QR Code"}</span>
            </h2>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              {/* White background container for effortless scanning */}
              <div className="p-3 rounded-2xl bg-white shadow-xl shrink-0">
                <img
                  src="/qr.png"
                  alt="Markaz Jeddah QR Code"
                  width={140}
                  height={140}
                  className="w-32 h-32 object-contain"
                />
              </div>

              <div className="space-y-2 text-center sm:text-start">
                <p className="text-xs font-semibold text-slate-200">
                  {isArabic
                    ? "امسح الباركود بكاميرا الجوال لفتح الموقع ومشاركته فوراً."
                    : "Scan with your smartphone camera to open and share our website."}
                </p>
                <p className="text-[11px] text-shop-muted">
                  {isArabic
                    ? "مخصص للطباعة على الفواتير، كروت العمل، وطاولة الاستقبال."
                    : "Ready for printing on invoices, business cards, and reception counter."}
                </p>

                <a
                  href="/qr.png"
                  download="markazjeddah-qr.png"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-shop-gold hover:bg-shop-gold-hover text-neutral-950 font-bold text-xs transition-all active:scale-95 shadow-md shadow-shop-gold/20"
                >
                  <Download className="w-4 h-4" />
                  <span>{isArabic ? "تحميل صورة الباركود للطباعة" : "Download QR Code Image"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Google Map Iframe (No API key, plain embed) */}
        <div className="lg:col-span-7 h-[550px] rounded-3xl overflow-hidden bg-shop-card border border-shop-border shadow-2xl relative">
          <iframe
            src={siteConfig.location.googleMapsEmbedIframe}
            title="Markaz Jeddah Location"
            className="w-full h-full border-0 filter grayscale-[20%] contrast-[1.1]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="absolute top-4 start-4 bg-neutral-950/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-shop-border text-xs text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-shop-gold"></span>
            <span>{isArabic ? "حي الأمير عبد المجيد، جدة 22333" : "Prince Abdulmajeed, Jeddah 22333"}</span>
          </div>
        </div>
      </div>

      {/* Direct Service Selection & Instant WhatsApp Consultation */}
      <div className="mb-12">
        <ServiceInquiryForm locale={locale} />
      </div>
    </div>
  );
}
