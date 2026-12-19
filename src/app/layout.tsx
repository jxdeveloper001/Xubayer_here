import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Xubayer.Here — Xubayer Ahmed",
  description: site.description,
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Xubayer.Here — Xubayer Ahmed",
    description: site.description,
    url: site.url,
    siteName: "Xubayer.Here",
    type: "website",
    images: [{ url: site.portrait, alt: site.portraitAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Xubayer.Here — Xubayer Ahmed",
    description: site.description,
    images: [site.portrait],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
