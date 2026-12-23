import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from '../components/LanguageProvider'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KEVIN Annop Soraya, ingénieur en informatique",
  description:
    "Portfolio professionnel de Kevin Annop Soraya, ingénieur en informatique et développeur full-stack orienté infrastructure et déploiement (Docker, Linux/VPS, Nginx). Plus de 9 projets menés de la conception à la production.",
  keywords: [
    "Kevin Annop Soraya",
    "ingénieur en informatique",
    "développeur full-stack",
    "Docker",
    "Nginx",
    "DevOps",
    "Laravel",
    "Next.js",
    "Madagascar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
