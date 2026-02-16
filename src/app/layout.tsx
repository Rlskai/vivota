import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import SkipNavLink from "@/components/SkipNavLink";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Vivota Education | JC Tuition by Medical Students in Singapore",
  description:
    "Founded by NUS Medical Students, Vivota Education provides JC tuition for Physics, Chemistry, Biology, Math, and General Paper. 95% A/B rate. 3 minutes from Bishan MRT.",
  openGraph: {
    title: "Vivota Education | JC Tuition by Medical Students in Singapore",
    description:
      "Founded by NUS Medical Students, Vivota Education provides JC tuition for Physics, Chemistry, Biology, Math, and General Paper. 95% A/B rate.",
    url: "https://vivotaedu.com",
    siteName: "Vivota Education",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Vivota Education",
  url: "https://vivotaedu.com",
  description:
    "JC tuition centre in Singapore founded by NUS medical students.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "505B Bishan St 11, #01-422",
    addressLocality: "Singapore",
    addressCountry: "SG",
  },
  telephone: "+6580357523",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${dmSerif.variable} font-sans antialiased`}>
        <SkipNavLink />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFAB />
        <GoogleTagManager gtmId="GTM-KC8L24VS" />
      </body>
    </html>
  );
}
