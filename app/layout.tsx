import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Marcellus } from "next/font/google";
import "./globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-sans-arabic",
  display: "swap",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

export const metadata: Metadata = {
  // Set SITE_URL in production (e.g. https://example.com).
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "ARC | تصميم داخلي وتشطيبات فاخرة — السادات والشيخ زايد",
  description:
    "ARC — تصميم داخلي وتشطيبات فاخرة في مدينة السادات والشيخ زايد. من المخطط للتسليم. احجز معاينة.",
  openGraph: {
    title: "ARC | تصميم داخلي وتشطيبات فاخرة",
    description:
      "تصميم داخلي وتشطيبات فاخرة في السادات والشيخ زايد — من المخطط للتسليم.",
    type: "website",
    images: [{ url: "/images/arc-logo.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexSansArabic.variable} ${marcellus.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}