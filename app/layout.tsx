import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DHM Technologies – Building Intelligent Digital Solutions",
  description:
    "DHM Technologies helps startups and businesses grow with modern websites, applications and smart software solutions that drive real results.",
  keywords: [
    "web development",
    "mobile app development",
    "AI automation",
    "cloud solutions",
    "digital agency",
    "Hyderabad",
  ],
  authors: [{ name: "DHM Technologies" }],
  openGraph: {
    title: "DHM Technologies – Building Intelligent Digital Solutions",
    description:
      "We help startups and businesses grow with modern websites, applications and smart software solutions.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
