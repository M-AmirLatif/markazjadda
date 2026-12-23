import "./globals.css";
import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0F1115",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.markazjeddah.site"),
  title: {
    template: "%s | مركز جدة - Markaz Jeddah",
    default: "مركز جدة | ورشة سمكرة وبوية فرن وصيانة سيارات بجدة",
  },
  description: "مركز جدة لصيانة وسمكرة السيارات ورش بوية فرن، وميكانيكا وكهرباء بإشراف فنيين متمرسين بجدة.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "مركز جدة | ورشة سمكرة وبوية فرن وصيانة سيارات",
    description: "سمكرة متقنة، بوية فرن، وميكانيكا وكهرباء سيارات بجدة.",
    url: "https://www.markazjeddah.site",
    siteName: "مركز جدة - Markaz Jeddah",
    images: [
      {
        url: "/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "لوحة واجهة ورشة مركز جدة",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "مركز جدة | ورشة سمكرة وبوية فرن وصيانة سيارات",
    description: "سمكرة متقنة، بوية فرن، وميكانيكا وكهرباء سيارات بجدة.",
    images: ["/og-image.jpg?v=2"],
  },
  keywords: [
    "مركز جدة",
    "سمكرة وبوية جدة",
    "ورشة سمكرة جدة",
    "بوية فرن جدة",
    "سمكرة وبوية حي الأمير عبدالمجيد",
    "ورشة سمكرة معارض الجوهرة",
    "سمكرة قرب حراج السيارات جدة",
    "ورشة إصلاح حوادث نجم جدة",
    "إذن إصلاح المرور جدة",
    "ورشة سمكرة جنوب جدة",
    "تجهيز السيارة للفحص الدوري جدة",
    "Markaz Jeddah",
    "car dent repair Jeddah",
    "auto body shop Jeddah",
    "oven paint Jeddah",
    "Prince Abdulmajeed auto body shop"
  ],
  authors: [{ name: "Markaz Jeddah" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/assets/posters/video_18.webp" fetchPriority="high" />
      </head>
      <body className="bg-shop-dark text-slate-100 antialiased selection:bg-shop-gold selection:text-neutral-950">
        <GoogleAnalytics />
        <AnalyticsEvents />
        {children}
      </body>
    </html>
  );
}
