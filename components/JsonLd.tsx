import React from "react";
import { siteConfig } from "@/config/site";

interface JsonLdProps {
  locale: string;
}

export const JsonLd: React.FC<JsonLdProps> = ({ locale }) => {
  const isArabic = locale === "ar";
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    "name": isArabic ? siteConfig.name.ar : siteConfig.name.en,
    "alternateName": isArabic ? siteConfig.name.en : siteConfig.name.ar,
    "description": isArabic ? siteConfig.tagline.ar : siteConfig.tagline.en,
    "url": "https://www.markazjeddah.site",
    "hasMap": siteConfig.location.googleMapsUrl,
    "sameAs": [siteConfig.location.googleMapsUrl],
    "telephone": siteConfig.contact.phoneRaw,
    "priceRange": "$$",
    "paymentAccepted": "Cash, Mada, Credit Card, Apple Pay, Bank Transfer",
    "currenciesAccepted": "SAR",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday"
        ],
        "opens": "09:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Friday",
        "opens": "17:00",
        "closes": "22:00"
      }
    ],
    "image": [
      "https://www.markazjeddah.site/assets/images/frontimg.webp",
      "https://www.markazjeddah.site/assets/images/6ad67255-42f1-45ff-badb-6edb019e3035.webp"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Prince Abdulmajeed",
      "addressLocality": "Jeddah",
      "postalCode": siteConfig.location.postalCode,
      "addressCountry": "SA"
    },
    "areaServed": [
      { "@type": "City", "name": "Jeddah" },
      { "@type": "AdministrativeArea", "name": "Prince Abdulmajeed District" },
      { "@type": "AdministrativeArea", "name": "Al Jawharah District" },
      { "@type": "AdministrativeArea", "name": "Al Waziriyah District" },
      { "@type": "AdministrativeArea", "name": "South Jeddah" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": isArabic ? "خدمات ورشة مركز جدة" : "Markaz Jeddah Auto Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": isArabic ? "سمكرة وتعديل صدمات الهيكل والشاسيه" : "Auto Body Dent & Chassis Repair"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": isArabic ? "رش بوية فرن حراري مع ضمان سنتين" : "Oven-Baked Spray Painting with 2-Year Warranty"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": isArabic ? "إصلاح وصيانة ميكانيكية وتجهيز الفحص الدوري" : "Mechanical Repair & Periodic Inspection Preparation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": isArabic ? "كهرباء وإلكترونيات السيارات" : "Auto Electrical Diagnostics & Repair"
          }
        }
      ]
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 21.444668,
      "longitude": 39.268464
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": siteConfig.stats.ratingValue,
      "reviewCount": siteConfig.stats.ratingCount,
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
