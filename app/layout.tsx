import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/app/components/ux/SmoothScroll";
import { ScrollProgressBar } from "@/app/components/ux/ScrollProgressBar";
import { CustomCursor } from "@/app/components/ux/CustomCursor";
import { PageTransition } from "@/app/components/ux/PageTransition";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bernardofkowe.dev"),
  title: {
    default:
      "Bernardo Frederick Kowe — Information System for Business Student",
    template: "%s · Bernardo Frederick Kowe",
  },
  description:
    "Information System for Business student specializing in Laravel, SwiftUI & MySQL. I build digital solutions that solve real business problems — bridging technology and business impact.",
  openGraph: {
    type: "website",
    title: "Bernardo Frederick Kowe — Information System for Business Student",
    description:
      "Technology‑Business Bridge portfolio: case studies, skills, experience, and achievements.",
    url: "https://bernardofkowe.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bernardo Frederick Kowe",
    description:
      "Information System for Business student. Full‑stack developer bridging technology and business impact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased bg-bg text-offwhite`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScroll />
        <ScrollProgressBar />
        <CustomCursor />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
