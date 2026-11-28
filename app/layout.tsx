import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Marcelo Fuhr | Conversion & AI Builder",
  description:
    "Marcelo Fuhr — I build high-converting landing pages and AI-driven product creatives: conversion copy, product imagery, and the automation around it.",
  keywords: [
    "Marcelo Fuhr",
    "conversion pages",
    "landing pages",
    "AI creatives",
    "copywriting",
    "Shopify",
    "e-commerce",
    "growth",
  ],
  authors: [{ name: "Marcelo Fuhr" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <div className="tech-grid" aria-hidden="true" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
