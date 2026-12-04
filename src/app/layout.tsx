import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. Saare Fonts Initialize karein
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. Metadata Update (Vishal Green Resort ke anusar)
export const metadata: Metadata = {
  title: "Vishal Green Resort | Photo & Video Gallery",
  description:
    "Relax, Rejoice, Celebrate at Vishal Green Resort, Khedamara, Bhilai, Dist. Durg (C.G.).",
};

// 3. Layout Render (Saare CSS font variables ke sath)
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      className={`${playfair.variable} ${jakarta.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#FFFAF0] text-[#1D2620] font-sans antialiased selection:bg-[#D8AD45]/30">
        {children}
      </body>
    </html>
  );
}
