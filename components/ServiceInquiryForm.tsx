"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  Wrench,
  PaintBucket,
  FileCheck2,
  Cog,
  Zap,
  Search,
  Car,
  Clock,
  Send,
  Camera,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

interface ServiceInquiryFormProps {
  locale: string;
  defaultService?: string;
}

interface ServiceOption {
  id: string;
  labelAr: string;
  labelEn: string;
  icon: React.ReactNode;
}

const AVAILABLE_SERVICES: ServiceOption[] = [
  {
    id: "dent_repair",
    labelAr: "سمكرة وتعديل صدمات الهيكل",
    labelEn: "Dent & Body Collision Repair",
    icon: <Wrench className="w-4 h-4 text-shop-gold" />,
  },
  {
    id: "oven_paint",
    labelAr: "رش بوية فرن وروغن كريستالي (ضمان سنتين)",
    labelEn: "Oven Paint & Rogan Gloss (2-Yr Warranty)",
    icon: <PaintBucket className="w-4 h-4 text-shop-gold" />,
  },
  {
    id: "accident_permit",
    labelAr: "إصلاح بموجب إذن رسمي (نجم / المرور / ارتح)",
    labelEn: "Accident Repair via Official Permit (Najm/Moroor)",
    icon: <FileCheck2 className="w-4 h-4 text-shop-gold" />,
  },
  {
    id: "mechanical",
    labelAr: "إصلاحات ميكانيكية وشاسيه وعفشة",
    labelEn: "Mechanical, Suspension & Chassis Alignment",
    icon: <Cog className="w-4 h-4 text-shop-gold" />,
  },
  {
    id: "electrical",
    labelAr: "كهرباء، ضفائر، وأنوار وإضاءات",
    labelEn: "Auto Electrical, Wiring & Lighting",
    icon: <Zap className="w-4 h-4 text-shop-gold" />,
  },
  {
    id: "inspection",
    labelAr: "فحص وتثمين الصدمة ومطابقة اللون",
    labelEn: "Collision Assessment & Paint Inspection",
    icon: <Search className="w-4 h-4 text-shop-gold" />,
  },
];

export const ServiceInquiryForm: React.FC<ServiceInquiryFormProps> = ({
  locale,
  defaultService,
}) => {
  const isArabic = locale === "ar";

  const [selectedServices, setSelectedServices] = useState<string[]>(
    defaultService ? [defaultService] : ["dent_repair", "oven_paint"]
  );
  const [carMakeModel, setCarMakeModel] = useState("");
  const [carYear, setCarYear] = useState("");
  const [damageArea, setDamageArea] = useState("");
  const [hasOfficialPermit, setHasOfficialPermit] = useState<"yes" | "no" | "not_sure">("yes");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>("asap");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (selectedServices.length === 0) {
      setError(
        isArabic
          ? "يرجى تحديد خدمة واحدة على الأقل من القائمة."
          : "Please select at least one service from the list."
      );
      return;
    }

    if (!carMakeModel.trim()) {
      setError(
        isArabic
          ? "يرجى كتابة نوع وموديل السيارة."
          : "Please specify your car make and model."
      );
      return;
    }

    if (!customerPhone.trim() || customerPhone.replace(/\D/g, "").length < 8) {
      setError(
        isArabic
          ? "يرجى إدخال رقم جوال صحيح للتواصل."
          : "Please enter a valid phone number."
      );
      return;
    }

    // Map selected services to readable text
    const servicesText = selectedServices
      .map((id) => {
        const found = AVAILABLE_SERVICES.find((s) => s.id === id);
        return found ? (isArabic ? found.labelAr : found.labelEn) : id;
      })
      .map((label, idx) => `  ${idx + 1}. ${label}`)
      .join("\n");

    const permitStatusText =
      hasOfficialPermit === "yes"
        ? isArabic
          ? "نعم، يوجد إذن إصلاح رسمي (نجم / المرور / ارتح)"
          : "Yes, official vehicle repair permit available (Najm/Moroor)"
        : hasOfficialPermit === "no"
        ? isArabic
          ? "لا، إصلاح خاص بدون تأمين"
          : "No, private repair without insurance"
        : isArabic
        ? "استفسار عن طريقة إصدار إذن الإصلاح"
        : "Inquiring about obtaining a repair permit";

    const preferredTimeText =
      preferredTime === "asap"
        ? isArabic
          ? "في أقرب وقت ممكن"
          : "As soon as possible"
        : preferredTime === "morning"
        ? isArabic
          ? "الفترة الصباحية (9:00 ص – 1:00 م)"
          : "Morning shift (9:00 AM – 1:00 PM)"
        : isArabic
        ? "الفترة المسائية (5:00 م – 10:00 م)"
        : "Evening shift (5:00 PM – 10:00 PM)";

    // Build the formatted WhatsApp message
    const formattedMessage = isArabic
      ? `🌟 *طلب خدمة واستفسار صيانة - مركز جدة* 🌟\n` +
        `-----------------------------------------\n` +
        `👤 *اسم العميل:* ${customerName.trim() || "عميل كريم"}\n` +
        `📱 *رقم الجوال:* ${customerPhone.trim()}\n\n` +
        `🚗 *بيانات المركبة:*\n` +
        `• نوع وموديل السيارة: ${carMakeModel.trim()}\n` +
        (carYear.trim() ? `• سنة الصنع / الموديل: ${carYear.trim()}\n` : "") +
        (damageArea.trim() ? `• مكان الضرر / الصدمة: ${damageArea.trim()}\n\n` : `\n`) +
        `🛠️ *الخدمات المطلوبة:*\n` +
        `${servicesText}\n\n` +
        `📋 *حالة إذن الإصلاح الحكومي:*\n` +
        `• ${permitStatusText}\n\n` +
        `⏰ *الوقت المفضل للحضور:*\n` +
        `• ${preferredTimeText}\n\n` +
        (notes.trim()
          ? `📝 *ملاحظات إضافية:*\n• ${notes.trim()}\n\n`
          : "") +
        `📸 *(ملاحظة: سأقوم بإرفاق صور مكان الصدمة في المحادثة لتقدير التكلفة ومناقشة تفاصيل الإصلاح فوراً)*\n` +
        `-----------------------------------------\n` +
        `*مركز جدة لصيانة وسمكرة وبوية فرن السيارات*\n` +
        `حي الجوهرة / الوزيرية، جدة · س.ت: 7040610946`
      : `🌟 *Service Inquiry & Repair Request - Markaz Jadda* 🌟\n` +
        `-----------------------------------------\n` +
        `👤 *Client Name:* ${customerName.trim() || "Customer"}\n` +
        `📱 *Phone:* ${customerPhone.trim()}\n\n` +
        `🚗 *Vehicle Information:*\n` +
        `• Make & Model: ${carMakeModel.trim()}\n` +
        (carYear.trim() ? `• Year: ${carYear.trim()}\n` : "") +
        (damageArea.trim() ? `• Damage Area: ${damageArea.trim()}\n\n` : `\n`) +
        `🛠️ *Requested Services:*\n` +
        `${servicesText}\n\n` +
        `📋 *Official Repair Permit:*\n` +
        `• ${permitStatusText}\n\n` +
        `⏰ *Preferred Time:* ${preferredTimeText}\n\n` +
        (notes.trim()
          ? `📝 *Additional Notes:*\n• ${notes.trim()}\n\n`
          : "") +
        `📸 *(Note: I will attach photos of the car damage directly in this chat for assessment)*\n` +
        `-----------------------------------------\n` +
        `*Markaz Jadda Auto Body, Dent Repair & Oven Paint*\n` +
        `Al Jawharah / Al Waziriyah, Jeddah · CR: 7040610946`;

    const waUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setIsSubmitted(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full rounded-3xl bg-shop-card border border-shop-gold/30 p-6 sm:p-10 shadow-2xl glossy-panel">
      {/* Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-white/5">
        <div>
          <span className="text-xs font-bold text-shop-gold uppercase tracking-wider bg-shop-gold/10 px-3 py-1 rounded-full border border-shop-gold/25 inline-block mb-2">
            {isArabic ? "طلب خدمة وتسعير مباشر" : "Direct Service Inquiry"}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            {isArabic
              ? "اختر الخدمات المطلوبة وتواصل عبر واتساب فوراً"
              : "Select Your Required Services & Send via WhatsApp"}
          </h3>
          <p className="text-xs sm:text-sm text-shop-muted mt-1">
            {isArabic
              ? "حدد الخدمات ونوع سيارتك وسيتم تجهيز رسالة منسقة وفتح محادثة واتساب مع الفني مباشرة."
              : "Select your services and vehicle details for an instant, structured WhatsApp consultation with our master technician."}
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>{isArabic ? "س.ت: 7040610946" : "CR: 7040610946"}</span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Select Services (Multi-Select Chips) */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-white mb-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-shop-gold text-neutral-950 font-extrabold text-xs flex items-center justify-center">
                1
              </span>
              <span>{isArabic ? "حدد الخدمات التي تحتاجها لسيارتك:" : "Select the services you need:"}</span>
              <span className="text-shop-gold">*</span>
            </span>
            <span className="text-[11px] text-shop-muted font-normal">
              {isArabic ? "(يمكنك اختيار أكثر من خدمة)" : "(Multiple selection enabled)"}
            </span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {AVAILABLE_SERVICES.map((svc) => {
              const isChecked = selectedServices.includes(svc.id);
              const label = isArabic ? svc.labelAr : svc.labelEn;

              return (
                <button
                  type="button"
                  key={svc.id}
                  onClick={() => toggleService(svc.id)}
                  className={`p-3 sm:p-3.5 rounded-2xl border text-start flex items-center justify-between gap-3 transition-all ${
                    isChecked
                      ? "bg-shop-gold/15 border-shop-gold text-white shadow-md shadow-shop-gold/10 scale-[1.01]"
                      : "bg-shop-charcoal/70 border-white/5 text-slate-300 hover:border-shop-gold/40 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                        isChecked ? "bg-shop-gold text-neutral-950" : "bg-neutral-900 text-shop-gold"
                      }`}
                    >
                      {svc.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-bold leading-tight">
                      {label}
                    </span>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isChecked
                        ? "bg-shop-gold border-shop-gold text-neutral-950"
                        : "border-white/20 bg-neutral-900"
                    }`}
                  >
                    {isChecked && <CheckCircle2 className="w-4 h-4 fill-current text-neutral-950" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Vehicle Details */}
        <div className="pt-2 border-t border-white/5">
          <label className="block text-xs sm:text-sm font-bold text-white mb-2.5 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-shop-gold text-neutral-950 font-extrabold text-xs flex items-center justify-center">
              2
            </span>
            <span>{isArabic ? "بيانات السيارة ومكان الصدمة:" : "Vehicle Details & Damaged Area:"}</span>
            <span className="text-shop-gold">*</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Make & Model */}
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Car className="w-3.5 h-3.5 text-shop-gold" />
                <span>{isArabic ? "نوع وموديل السيارة:" : "Car Make & Model:"}</span>
                <span className="text-shop-gold">*</span>
              </label>
              <input
                type="text"
                required
                value={carMakeModel}
                onChange={(e) => setCarMakeModel(e.target.value)}
                placeholder={isArabic ? "مثال: تويوتا كامري / هيونداي سوناتا / فورد" : "e.g. Toyota Camry / Hyundai Sonata / Ford"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm placeholder:text-slate-500 focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors"
              />
            </div>

            {/* Model Year */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {isArabic ? "سنة الموديل:" : "Model Year:"}
              </label>
              <input
                type="text"
                value={carYear}
                onChange={(e) => setCarYear(e.target.value)}
                placeholder={isArabic ? "مثال: 2022" : "e.g. 2022"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm placeholder:text-slate-500 focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors"
              />
            </div>

            {/* Damage Area */}
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {isArabic ? "مكان الضرر أو القطع المراد إصلاحها:" : "Damaged Panels / Parts to Repair:"}
              </label>
              <input
                type="text"
                value={damageArea}
                onChange={(e) => setDamageArea(e.target.value)}
                placeholder={isArabic ? "مثال: الصدام الأمامي، الرفرف الأيمن، باب السائق، رش كامل..." : "e.g. Front bumper, right fender, driver door, full repaint..."}
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm placeholder:text-slate-500 focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Government Permit Status */}
        <div className="pt-2 border-t border-white/5">
          <label className="block text-xs sm:text-sm font-bold text-white mb-2 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-shop-gold text-neutral-950 font-extrabold text-xs flex items-center justify-center">
              3
            </span>
            <span>{isArabic ? "هل يوجد إذن إصلاح رسمي من المرور أو نجم؟" : "Do you have an official vehicle repair permit?"}</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                id: "yes",
                labelAr: "نعم، يوجد إذن إصلاح جاهز",
                labelEn: "Yes, permit ready (Najm/Moroor)",
              },
              {
                id: "no",
                labelAr: "لا، إصلاح خاص بدون تأمين",
                labelEn: "No, private repair",
              },
              {
                id: "not_sure",
                labelAr: "أود الاستفسار عن طريقة إصداره",
                labelEn: "Need help issuing permit",
              },
            ].map((p) => (
              <label
                key={p.id}
                className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-all text-xs sm:text-sm font-semibold ${
                  hasOfficialPermit === p.id
                    ? "bg-blue-500/15 border-blue-500 text-white"
                    : "bg-shop-charcoal/70 border-white/5 text-slate-300 hover:border-white/20"
                }`}
              >
                <input
                  type="radio"
                  name="permit"
                  value={p.id}
                  checked={hasOfficialPermit === p.id}
                  onChange={() => setHasOfficialPermit(p.id as any)}
                  className="accent-shop-gold"
                />
                <span>{isArabic ? p.labelAr : p.labelEn}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Step 4: Contact Info & Preferred Timing */}
        <div className="pt-2 border-t border-white/5">
          <label className="block text-xs sm:text-sm font-bold text-white mb-2.5 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-shop-gold text-neutral-950 font-extrabold text-xs flex items-center justify-center">
              4
            </span>
            <span>{isArabic ? "معلومات التواصل والوقت المفضل:" : "Your Contact Info & Preferred Time:"}</span>
            <span className="text-shop-gold">*</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Customer Name */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {isArabic ? "الاسم الكريم:" : "Your Name:"}
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={isArabic ? "مثال: عبد الله" : "e.g. Abdullah"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm placeholder:text-slate-500 focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors"
              />
            </div>

            {/* Customer Phone */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {isArabic ? "رقم الجوال:" : "Mobile Phone:"}
                <span className="text-shop-gold">*</span>
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="050XXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm placeholder:text-slate-500 focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors text-start"
              />
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-shop-gold" />
                <span>{isArabic ? "الوقت المفضل للحضور:" : "Preferred Time:"}</span>
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors"
              >
                <option value="asap">{isArabic ? "في أقرب وقت ممكن" : "As soon as possible"}</option>
                <option value="morning">{isArabic ? "صباحاً (9:00 ص – 1:00 م)" : "Morning (9 AM – 1 PM)"}</option>
                <option value="evening">{isArabic ? "مساءً (5:00 م – 10:00 م)" : "Evening (5 PM – 10 PM)"}</option>
              </select>
            </div>

            {/* Notes */}
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {isArabic ? "ملاحظات إضافية أو تفاصيل خاصة (اختياري):" : "Additional Notes or Specific Requests (Optional):"}
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={isArabic ? "اكتب أي تفاصيل إضافية عن الصدمة أو القطع التي ترغب في استبدالها..." : "Any extra details about the damage or parts..."}
                className="w-full px-3.5 py-2.5 rounded-xl bg-shop-charcoal border border-shop-border text-white text-xs sm:text-sm placeholder:text-slate-500 focus:border-shop-gold focus:ring-1 focus:ring-shop-gold transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Notice about Photo Attachment */}
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-shop-gold/30 text-amber-200 flex items-start gap-3">
          <Camera className="w-5 h-5 text-shop-gold shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <strong className="block text-shop-gold font-bold mb-0.5">
              {isArabic ? "إرفاق صور الصدمة لتقدير التكلفة:" : "Attach Photos on WhatsApp for Quick Quote:"}
            </strong>
            <span>
              {isArabic
                ? "بمجرد الضغط على الزر أدناه، ستفتح محادثة واتساب بالرسالة المنسقة كاملة، وسيمكنك إرسال صور الصدمة بالفيديو أو الصور للبدء فوراً."
                : "Clicking the button will open WhatsApp with your formatted inquiry. You can then attach photos or short videos for immediate estimate."}
            </span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base transition-all shadow-xl shadow-emerald-950/60 flex items-center justify-center gap-2.5 active:scale-98"
        >
          <Send className="w-5 h-5 rtl:rotate-180" />
          <span>
            {isArabic
              ? "إرسال الطلب والاستفسار عبر واتساب مباشرة 📲"
              : "Submit Inquiry via WhatsApp Directly 📲"}
          </span>
        </button>

        {isSubmitted && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {isArabic
                ? "تم تجهيز الرسالة وفتح واتساب! يرجى إرفاق صور الصدمة في المحادثة الآن."
                : "Inquiry formatted and WhatsApp opened! Please attach damage photos in chat."}
            </span>
          </div>
        )}
      </form>
    </div>
  );
};
