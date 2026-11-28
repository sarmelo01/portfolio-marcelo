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
  title: "Marcelo Fuhr | Tráfego & Páginas de Conversão",
  description:
    "Marcelo Fuhr — gestor de tráfego de resposta direta. Construo páginas de alta conversão, escrevo a copy e faço os criativos de produto com IA.",
  keywords: [
    "Marcelo Fuhr",
    "gestor de tráfego",
    "páginas de conversão",
    "landing pages",
    "copywriting",
    "criativos com IA",
    "e-commerce",
    "Shopify",
  ],
  authors: [{ name: "Marcelo Fuhr" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <div className="tech-grid" aria-hidden="true" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
