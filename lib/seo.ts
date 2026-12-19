import type { Metadata } from "next";

const BASE_URL = "https://www.markazjeddah.site";

export type SeoPageKey =
  | "home"
  | "services"
  | "gallery"
  | "about"
  | "contact"
  | "faq";

interface PageSeoEntry {
  path: string;
  ar: {
    title: string;
    description: string;
  };
  en: {
    title: string;
    description: string;
  };
}

const seoPages: Record<SeoPageKey, PageSeoEntry> = {
  home: {
    path: "",
    ar: {
      title: "مركز جدة | ورشة سمكرة وبوية فرن وصيانة سيارات بجدة",
      description:
        "ورشة مركز جدة لسمكرة وتعديل الصدمات ورش بوية فرن بضمان سنتين، وميكانيكا وكهرباء سيارات في حي الأمير عبدالمجيد قرب معارض الجوهرة والفحص الدوري بجدة.",
    },
    en: {
      title: "Markaz Jeddah | Auto Body, Dent Repair & Oven Paint Shop",
      description:
        "Markaz Jeddah offers precision dent repair, chassis straightening, oven-baked car painting with a 2-year warranty, mechanical and electrical repair in Prince Abdulmajeed, Jeddah.",
    },
  },
  services: {
    path: "/services",
    ar: {
      title: "خدمات السمكرة وبوية الفرن والأسعار | مركز جدة للسيارات",
      description:
        "تعرّف على خدمات مركز جدة: سمكرة وتعديل الصدمات، رش بوية فرن بضمان سنتين، ميكانيكا وتجهيز الفحص الدوري، كهرباء سيارات، ودليل إصلاح الحوادث بإذن نجم والمرور.",
    },
    en: {
      title: "Auto Body, Oven Paint Services & Pricing | Markaz Jeddah",
      description:
        "Explore dent repair, collision straightening, oven-baked spray painting (2-year warranty), mechanical inspection prep, electrical repair, and Najm/Moroor accident repair permits in Jeddah.",
    },
  },
  gallery: {
    path: "/gallery",
    ar: {
      title: "أعمالنا قبل وبعد السمكرة وبوية الفرن | مركز جدة",
      description:
        "شاهد صور وفيديوهات حقيقية قبل وبعد سمكرة وتعديل صدمات السيارات ورش بوية الفرن داخل كبينة معزولة في ورشة مركز جدة بجدة.",
    },
    en: {
      title: "Before & After Body Repair & Paint Gallery | Markaz Jeddah",
      description:
        "Browse real photos and videos of collision dent repair, chassis realignment, and dust-free oven-baked painting completed at Markaz Jeddah auto body shop.",
    },
  },
  about: {
    path: "/about",
    ar: {
      title: "عن مركز جدة وطاقم الفنيين المعتمدين | سمكرة وبوية جدة",
      description:
        "تعرف على خبرة ورشة مركز جدة وفنيي السمكرة وبوية الفرن والروغن المعتمدين، السجل التجاري 7040610946، وأشهر ماركات الدهانات العالمية التي نستخدمها.",
    },
    en: {
      title: "About Markaz Jeddah & Our Certified Craftsmen",
      description:
        "Meet the experienced auto body, dent repair, and oven-painting specialists at Markaz Jeddah (CR 7040610946), using world-renowned paint brands with a 2-year warranty.",
    },
  },
  contact: {
    path: "/contact",
    ar: {
      title: "تواصل معنا وموقع ورشة مركز جدة | حي الأمير عبدالمجيد",
      description:
        "موقع ورشة مركز جدة في حي الأمير عبدالمجيد قرب معارض الجوهرة والفحص الدوري بجدة. تواصل عبر واتساب أو اتصال 0509025410، وأرسل صور الصدمة للاستفسار السريع.",
    },
    en: {
      title: "Contact & Location | Markaz Jeddah, Prince Abdulmajeed",
      description:
        "Visit Markaz Jeddah in Johra Marat Siarat, Prince Abdulmajeed, Jeddah 22333. Call or WhatsApp +966 50 902 5410 for inquiries, directions, and working hours.",
    },
  },
  faq: {
    path: "/faq",
    ar: {
      title: "الأسئلة الشائعة عن السمكرة وبوية الفرن | مركز جدة",
      description:
        "إجابات واضحة عن أسعار السمكرة وبوية الفرن، ضمان السنتين، إصلاح الحوادث بإذن نجم والمرور، طرق الدفع (مدى/شبكة/كاش/Apple Pay)، ومواعيد العمل بجدة.",
    },
    en: {
      title: "FAQ — Dent Repair, Oven Paint & Permits | Markaz Jeddah",
      description:
        "Answers about dent repair pricing, 2-year oven paint warranty, Najm/Moroor accident repair permits, accepted payments, turnaround times, and shop hours in Jeddah.",
    },
  },
};

export function buildPageMetadata(locale: string, page: SeoPageKey): Metadata {
  const isArabic = locale !== "en";
  const langKey = isArabic ? "ar" : "en";
  const entry = seoPages[page];
  const copy = entry[langKey];

  const suffix = entry.path ? `${entry.path}/` : "/";
  const arUrl = `${BASE_URL}/ar${suffix}`;
  const enUrl = `${BASE_URL}/en${suffix}`;
  const canonicalUrl = isArabic ? arUrl : enUrl;

  return {
    title: {
      absolute: copy.title,
    },
    description: copy.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: arUrl,
        en: enUrl,
        "x-default": arUrl,
      },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonicalUrl,
      siteName: "مركز جدة - Markaz Jeddah",
      locale: isArabic ? "ar_SA" : "en_US",
      alternateLocale: isArabic ? ["en_US"] : ["ar_SA"],
      type: "website",
      images: [
        {
          url: "/og-image.jpg?v=2",
          width: 1200,
          height: 630,
          alt: isArabic
            ? "لوحة واجهة ورشة مركز جدة"
            : "Markaz Jeddah Workshop Signboard",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: ["/og-image.jpg?v=2"],
    },
  };
}
