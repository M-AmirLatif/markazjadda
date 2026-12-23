import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, isRtl } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildPageMetadata(params.locale, "services");
}
import { siteConfig } from "@/config/site";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Wrench, PaintBucket, Sparkles, Cog, Zap, MessageCircle, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Tag, Award, Clock, FileText, Car } from "lucide-react";
import { ServiceInquiryForm } from "@/components/ServiceInquiryForm";

const serviceIcons: Record<string, React.ReactNode> = {
  Wrench: <Wrench className="w-8 h-8 text-shop-gold" />,
  PaintBucket: <PaintBucket className="w-8 h-8 text-shop-gold" />,
  Sparkles: <Sparkles className="w-8 h-8 text-shop-gold" />,
  Cog: <Cog className="w-8 h-8 text-shop-gold" />,
  Zap: <Zap className="w-8 h-8 text-shop-gold" />,
};

// Map each service to authentic photo/video from our assets
const serviceMediaMap: Record<string, { type: "image" | "video"; src: string; poster?: string; alt: string }> = {
  dent_repair: {
    type: "image",
    src: "/assets/images/efb82417-e126-49d5-8a81-cfb4ad4662d2.webp",
    alt: "سمكرة وتعديل صدمات سيارة دفع رباعي وتجهيز الرفرف والباب",
  },
  oven_paint: {
    type: "video",
    src: "/assets/videos/video_18.mp4",
    poster: "/assets/posters/video_18.webp",
    alt: "رش بوية داخل كبينة بوية فرن الدهان بمركز جدة",
  },
  mechanical: {
    type: "image",
    src: "/assets/images/40bfa9c0-a5d6-44e1-87f3-ea5535803094.webp",
    alt: "صيانة ميكانيكية ومعدات الورشة المعتمدة",
  },
  electrical: {
    type: "video",
    src: "/assets/videos/video_16.mp4",
    poster: "/assets/posters/video_16.webp",
    alt: "صيانة وتوصيل كهرباء وإسطبات السيارة بعد الإصلاح",
  },
};

export default function ServicesPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const isArabic = isRtl(locale);

  const baseUrl = "https://www.markazjeddah.site";
  const langPrefix = isArabic ? "ar" : "en";

  const localGuides = [
    {
      href: `/${locale}/dent-repair-jeddah/`,
      title: isArabic ? "سمكرة وتعديل صدمات جدة" : "Dent & Chassis Repair in Jeddah",
      sub: isArabic ? "الأمير عبدالمجيد ومعارض الجوهرة" : "Prince Abdulmajeed & Al Jawharah",
    },
    {
      href: `/${locale}/oven-paint-jeddah/`,
      title: isArabic ? "رش بوية فرن ضمان سنتين" : "Oven-Baked Car Paint (2-Yr Warranty)",
      sub: isArabic ? "كبينة معزولة ومطابقة اللون" : "Sealed booth & exact color match",
    },
    {
      href: `/${locale}/accident-repair-najm-jeddah/`,
      title: isArabic ? "إصلاح حوادث نجم والمرور" : "Najm & Moroor Repair Permits",
      sub: isArabic ? "إذن إصلاح رسمي جنوب جدة" : "Official permits in South Jeddah",
    },
    {
      href: `/${locale}/periodic-inspection-prep-jeddah/`,
      title: isArabic ? "تجهيز السيارة للفحص الدوري" : "Periodic Inspection (Fahas) Prep",
      sub: isArabic ? "عضلات وأنوار وكهرباء قرب المحطة" : "Suspension, lights & electrical",
    },
  ];

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: isArabic ? "الرئيسية" : "Home", url: `${baseUrl}/${langPrefix}/` },
          { name: isArabic ? "الخدمات" : "Services", url: `${baseUrl}/${langPrefix}/services/` },
        ]}
      />
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold text-shop-gold uppercase tracking-wider bg-shop-gold/10 px-3 py-1 rounded-full border border-shop-gold/20">
          {dict.servicesPage.badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4">
          {dict.servicesPage.title}
        </h1>
        <p className="text-sm sm:text-base text-shop-muted leading-relaxed">
          {dict.servicesPage.subtitle}
        </p>
      </div>

      {/* Specialized Jeddah Service Guides (Internal SEO Links) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-16">
        {localGuides.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            className="p-4 rounded-2xl bg-shop-card border border-shop-border hover:border-shop-gold/50 transition-all group flex items-center justify-between gap-2"
          >
            <div>
              <span className="text-xs sm:text-sm font-bold text-white group-hover:text-shop-gold block transition-colors">
                {g.title}
              </span>
              <span className="text-[11px] text-shop-muted block mt-0.5">{g.sub}</span>
            </div>
            {isArabic ? (
              <ArrowLeft className="w-4 h-4 text-shop-gold shrink-0" />
            ) : (
              <ArrowRight className="w-4 h-4 text-shop-gold shrink-0" />
            )}
          </Link>
        ))}
      </div>

      {/* Pricing, Warranty & Experience Verified Guarantee Banner */}
      <div className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 sm:p-8 rounded-3xl bg-shop-card border border-shop-gold/30 shadow-2xl glossy-panel">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-shop-gold/15 text-shop-gold flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-shop-gold" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-shop-gold uppercase tracking-wider block mb-1">
              {isArabic ? "ضمان معتمد" : "Official Guarantee"}
            </span>
            <h3 className="text-base font-bold text-white mb-1.5">
              {isArabic ? "ضمان سنتين على بوية الفرن" : "2-Year Oven Paint Warranty"}
            </h3>
            <p className="text-xs text-shop-muted leading-relaxed">
              {isArabic
                ? "نقدم ضماناً معتمداً لمدة سنتين ضد التقشير وتغير اللون وانطفاء اللمعة لراحة بالك التامة."
                : "Full 2-year warranty on oven-baked paint against peeling, color fading, and clear coat failure."}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 md:border-s md:border-white/10 md:ps-6">
          <div className="w-12 h-12 rounded-2xl bg-shop-gold/15 text-shop-gold flex items-center justify-center shrink-0">
            <Tag className="w-6 h-6 text-shop-gold" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-shop-gold uppercase tracking-wider block mb-1">
              {isArabic ? "وضوح وشفافية" : "Fair Pricing"}
            </span>
            <h3 className="text-base font-bold text-white mb-1.5">
              {isArabic ? "الأسعار تبدأ من 2,000 ريال" : "Starts from ~2,000 SAR"}
            </h3>
            <p className="text-xs text-shop-muted leading-relaxed">
              {isArabic
                ? "تبدأ أسعار السمكرة والبوية من 2,000 ريال، وتعتمد التكلفة الدقيقة على حالة ونظافة السيارة ونوعها وحجم وعمق الصدمة."
                : "Denting and oven paint starts from ~2,000 SAR; exact pricing depends on vehicle condition, car model, and damage depth."}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 md:border-s md:border-white/10 md:ps-6">
          <div className="w-12 h-12 rounded-2xl bg-shop-gold/15 text-shop-gold flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-shop-gold" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-shop-gold uppercase tracking-wider block mb-1">
              {isArabic ? "حرفية وإتقان" : "Master Craftsmen"}
            </span>
            <h3 className="text-base font-bold text-white mb-1.5">
              {isArabic ? "خبرة 3-4 سنوات بأشهر ورش جدة" : "3-4 Years in Top Jeddah Shops"}
            </h3>
            <p className="text-xs text-shop-muted leading-relaxed">
              {isArabic
                ? "فنيون متمرسون مارسوا سمكرة وبوية السيارات في أعرق ورش جدة مع أكثر من 5 سنوات خبرة شاملة."
                : "Master technicians with 3-4 years specialized expertise in Jeddah's top workshops, backed by 5+ years overall background."}
            </p>
          </div>
        </div>
      </div>

      {/* Services List (Alternating Layout) */}
      <div className="space-y-24">
        {siteConfig.services.map((svc, index) => {
          const title = isArabic ? svc.titleAr : svc.titleEn;
          const description = isArabic ? svc.descriptionAr : svc.descriptionEn;
          const steps = isArabic ? svc.stepsAr : svc.stepsEn;
          const badge = isArabic ? svc.badgeAr : svc.badgeEn;
          const media = serviceMediaMap[svc.id] || {
            type: "image",
            src: "/assets/images/frontimg.webp",
            alt: title,
          };

          const prefilledMsg = isArabic
            ? `السلام عليكم، أرغب في حجز والاستفسار عن خدمة: "${svc.titleAr}" في مركز جدة.`
            : `Hello Markaz Jeddah, I want to book and inquire about: "${svc.titleEn}".`;
          const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(prefilledMsg)}`;

          const isEven = index % 2 === 1;
          const assignedSpecialist = siteConfig.team?.find((m) => m.serviceId === svc.id);

          return (
            <section
              key={svc.id}
              id={svc.slug}
              className={`p-5 sm:p-10 rounded-3xl bg-shop-card border border-shop-border glossy-panel scroll-mt-28 flex flex-col ${
                isEven ? "lg:flex-row-reverse" : "lg:flex-row"
              } gap-8 lg:gap-14 items-center overflow-hidden`}
            >
              {/* Text side */}
              <div className="w-full lg:flex-1 min-w-0 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-shop-charcoal border border-shop-border flex items-center justify-center shrink-0">
                    {serviceIcons[svc.icon] || <Wrench className="w-7 h-7 text-shop-gold" />}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                      {title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {description}
                </p>

                {/* Process Steps */}
                <div className="pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-shop-gold mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{dict.servicesPage.stepsTitle}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {steps.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-xl bg-shop-charcoal/80 border border-white/5 text-xs text-slate-300 flex items-start gap-2"
                      >
                        <span className="w-5 h-5 rounded-full bg-shop-gold/15 text-shop-gold font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span className="leading-snug">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Badges for Pricing / Warranty / Experience if defined */}
                {((isArabic ? svc.priceNoteAr : svc.priceNoteEn) || (isArabic ? svc.warrantyBadgeAr : svc.warrantyBadgeEn) || (isArabic ? svc.experienceBadgeAr : svc.experienceBadgeEn)) && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {(isArabic ? svc.priceNoteAr : svc.priceNoteEn) && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-shop-gold/15 border border-shop-gold/30 text-shop-gold text-xs font-bold">
                        <Tag className="w-3.5 h-3.5 shrink-0" />
                        <span>{isArabic ? svc.priceNoteAr : svc.priceNoteEn}</span>
                      </span>
                    )}
                    {(isArabic ? svc.warrantyBadgeAr : svc.warrantyBadgeEn) && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{isArabic ? svc.warrantyBadgeAr : svc.warrantyBadgeEn}</span>
                      </span>
                    )}
                    {(isArabic ? svc.experienceBadgeAr : svc.experienceBadgeEn) && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-shop-charcoal border border-white/10 text-slate-300 text-xs font-bold">
                        <Award className="w-3.5 h-3.5 text-shop-gold shrink-0" />
                        <span>{isArabic ? svc.experienceBadgeAr : svc.experienceBadgeEn}</span>
                      </span>
                    )}
                  </div>
                )}

                {/* WhatsApp Request CTA */}
                <div className="pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-shop-gold hover:bg-shop-gold-hover text-neutral-950 font-bold text-sm transition-all shadow-lg shadow-shop-gold/20 active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>{dict.common.requestService}</span>
                  </a>
                </div>
              </div>

              {/* Media side */}
              <div className="w-full lg:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950 border border-shop-border relative shadow-xl shrink-0">
                {media.type === "video" ? (
                  <video
                    src={media.src}
                    poster={media.poster}
                    preload="none"
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute bottom-3 start-3">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-neutral-900/80 text-white border border-white/10 backdrop-blur-md">
                    {title}
                  </span>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Accident Repair Permit (إذن الإصلاح) 3-Step Guide */}
      <section className="mt-24 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-blue-950/40 via-shop-card to-neutral-900 border border-blue-500/30 shadow-2xl">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 inline-block mb-3">
            {isArabic ? "نظام إذن إصلاح المركبات الرسمي" : "Official Vehicle Repair Permit System"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            {isArabic ? "كيف تستقبل ورشتنا سيارات الحوادث بموجب إذن رسمي؟" : "How We Process Accident Repair Permits"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isArabic
              ? "نستقبل السيارات المتضررة من الحوادث وفق الإجراءات النظامية المعتمدة من المرور ونجم ومنصة ارتح لضمان حقوقك وسلامة إجراءات سيارتك."
              : "We accept collision vehicles following official procedures approved by Moroor, Najm, and Ertah to ensure full regulatory compliance."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="p-5 rounded-2xl bg-neutral-900/80 border border-white/10 space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 font-extrabold flex items-center justify-center text-sm border border-blue-500/30">
              1
            </span>
            <h3 className="text-base font-bold text-white">
              {isArabic ? "إصدار إذن الإصلاح إلكترونياً" : "Issue Permit Online"}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isArabic
                ? "يتم إصدار ورقة وإذن الإصلاح عبر تطبيق أبشر (للحوادث المسجلة لدى المرور) أو تطبيق نجم (للحوادث المباشرة من نجم) دون الحاجة لمراجعة أقسام المرور."
                : "Issue your repair permit online via the Absher app (for police-reported accidents) or Najm app without visiting traffic departments."}
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-5 rounded-2xl bg-neutral-900/80 border border-white/10 space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 font-extrabold flex items-center justify-center text-sm border border-blue-500/30">
              2
            </span>
            <h3 className="text-base font-bold text-white">
              {isArabic ? "إرسال رقم الإذن وصور الصدمة" : "Send Permit & Photos"}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isArabic
                ? "أرسل لنا رقم إذن الإصلاح مع صور زوايا الصدمة عبر واتساب مباشرة لمعاينة التلف وتنسيق موعد إدخال السيارة للورشة فوراً."
                : "Send your permit number alongside clear damage photos via WhatsApp to evaluate repairs and schedule vehicle entry."}
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-5 rounded-2xl bg-neutral-900/80 border border-white/10 space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 font-extrabold flex items-center justify-center text-sm border border-blue-500/30">
              3
            </span>
            <h3 className="text-base font-bold text-white">
              {isArabic ? "التوثيق والإصلاح المعتمد" : "Inspection & Handover"}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isArabic
                ? "نقوم بمطابقة رقم اللوحة، تسجيل قراءة العداد، التقاط 5 صور شاملة للمركبة، ثم البدء بالسمكرة وبوية الفرن وتسليمها بحالة الوكالة."
                : "We verify license plate, record mileage, document 5 vehicle inspection photos, execute precision body & oven painting, and deliver."}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{isArabic ? "معتمدون للتعامل مع منصات نجم والمرور وارتح" : "Accredited with Najm, Moroor & Ertah platforms"}</span>
          </div>
          <a
            href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
              isArabic
                ? "السلام عليكم، لدي إذن إصلاح رسمي وأرغب بالتنسيق معكم لإصلاح سيارتي في مركز جدة."
                : "Hello Markaz Jeddah, I have an official repair permit and would like to coordinate repairing my car."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-md shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{isArabic ? "استفسر بخصوص إذن الإصلاح" : "Inquire About Permit"}</span>
          </a>
        </div>
      </section>

      {/* Transparent Pricing & Turnaround Time Reference Table */}
      <section className="mt-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-shop-gold uppercase tracking-wider bg-shop-gold/10 px-3 py-1 rounded-full border border-shop-gold/20 inline-block">
            {isArabic ? "الشفافية والالتزام" : "Pricing & Turnaround Guide"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3 mb-2">
            {isArabic ? "دليل المدة والأسعار التقديرية للخدمات" : "Estimated Time & Cost Reference"}
          </h2>
          <p className="text-xs sm:text-sm text-shop-muted">
            {isArabic
              ? "مدد زمنية محددة وأسعار واضحة تعتمد على حجم الصدمة ونظافة وموديل السيارة."
              : "Clear timelines and transparent starting estimates based on vehicle condition and damage extent."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel space-y-4 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-shop-gold/15 text-shop-gold flex items-center justify-center font-bold mb-3">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {isArabic ? "تعديل صدمات خفيفة وشفط بارد" : "Minor Dent & PDR"}
              </h3>
              <p className="text-xs text-shop-muted leading-relaxed">
                {isArabic ? "سحب وتعديل الصدمات البسيطة دون إتلاف بوية الوكالة." : "Paintless dent removal and light dent pulling."}
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "المدة:" : "Time:"}</span>
                <span className="font-bold text-white">{isArabic ? "1 – 2 يوم عمل" : "1–2 Workdays"}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "السعر:" : "Price:"}</span>
                <span className="font-bold text-shop-gold">{isArabic ? "حسب حجم الصدمة" : "Based on damage"}</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel space-y-4 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-shop-gold/15 text-shop-gold flex items-center justify-center font-bold mb-3">
                <PaintBucket className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {isArabic ? "رش قطعة واحدة بوية فرن" : "Single Panel Paint"}
              </h3>
              <p className="text-xs text-shop-muted leading-relaxed">
                {isArabic ? "رش رفرف، باب، أو صدام مع مطابقة دقيقة للون وتجفيف بالفرن." : "Fender, door or bumper paint with oven baking."}
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "المدة:" : "Time:"}</span>
                <span className="font-bold text-white">{isArabic ? "1 – 2 يوم عمل" : "1–2 Workdays"}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "السعر:" : "Price:"}</span>
                <span className="font-bold text-shop-gold">{isArabic ? "سعر منافس بالقطعة" : "Fair per-panel quote"}</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-border glossy-panel space-y-4 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-shop-gold/15 text-shop-gold flex items-center justify-center font-bold mb-3">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {isArabic ? "سمكرة صدمات وتعديل شاسيه" : "Chassis & Collision Repair"}
              </h3>
              <p className="text-xs text-shop-muted leading-relaxed">
                {isArabic ? "إصلاح الصدمات القوية وتعديل خطوط الشاسيه والفواصل." : "Structural straightening and major dent restoration."}
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "المدة:" : "Time:"}</span>
                <span className="font-bold text-white">{isArabic ? "2 – 4 أيام عمل" : "2–4 Workdays"}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "السعر:" : "Price:"}</span>
                <span className="font-bold text-shop-gold">{isArabic ? "يبدأ من ~2,000 ريال" : "Starts ~2,000 SAR"}</span>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-3xl bg-shop-card border border-shop-gold/30 glossy-panel space-y-4 flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {isArabic ? "رش كامل السيارة بوية فرن" : "Full Car Oven Paint"}
              </h3>
              <p className="text-xs text-shop-muted leading-relaxed">
                {isArabic ? "تجديد كامل اللون مع روغن كريستالي فائق اللمعان وضمان سنتين." : "Complete respray with crystal Rogan & 2-year warranty."}
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-shop-gold" /> {isArabic ? "المدة:" : "Time:"}</span>
                <span className="font-bold text-white">{isArabic ? "4 – 6 أيام عمل" : "4–6 Workdays"}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {isArabic ? "الضمان:" : "Warranty:"}</span>
                <span className="font-bold text-emerald-400">{isArabic ? "ضمان سنتين معتمد" : "2-Year Warranty"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Inquiry & WhatsApp Estimator Form */}
      <div className="mt-20">
        <ServiceInquiryForm locale={locale} />
      </div>
    </div>
  );
}
