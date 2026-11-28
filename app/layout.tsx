import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import CustomCursor from "@/components/CustomCursor";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DHM Solutions – Building Intelligent Digital Experiences",
  description:
    "DHM Solutions designs AI-powered software, websites, automation systems, and digital products that help ambitious businesses move faster.",
  keywords: [
    "AI software",
    "automation",
    "digital products",
    "web development",
    "custom software solutions",
    "Vizianagaram",
    "Andhra Pradesh",
    "India",
  ],
  authors: [{ name: "DHM Solutions" }],
  openGraph: {
    title: "DHM Solutions – Building Intelligent Digital Experiences",
    description:
      "We design AI-powered software, websites and digital solutions that help ambitious businesses move faster.",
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
    <html lang="en" className={`h-full ${dmSans.variable}`}>
      <body className="min-h-full flex flex-col antialiased bg-[#050606] text-[#F5F5F0]">
        <CustomCursor />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
