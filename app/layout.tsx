import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bernardo Frederick Kowe — Full-Stack Developer & Business Technologist",
  description:
    "Information System for Business student specializing in Laravel, SwiftUI & MySQL. Building digital solutions that solve real business problems.",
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
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
