import type { Metadata } from "next";
import { DM_Sans, Libre_Bodoni } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import CustomCursor from "@/components/CustomCursor";

const libreBodoni = Libre_Bodoni({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-libre-bodoni",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DHM Solutions – Building Intelligent Digital Solutions",
  description:
    "DHM Solutions helps startups and businesses grow with modern websites, applications and smart software solutions that drive real results.",
  keywords: [
    "web development",
    "mobile app development",
    "AI automation",
    "cloud solutions",
    "digital agency",
    "Vizianagaram",
    "Andhra Pradesh",
    "India",
  ],
  authors: [{ name: "DHM Solutions" }],
  openGraph: {
    title: "DHM Solutions – Building Intelligent Digital Solutions",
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
    <html lang="en" className={`h-full ${libreBodoni.variable} ${dmSans.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <CustomCursor />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
