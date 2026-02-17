import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ANITCHEOU BEN | Développeur Full Stack & Mobile",
  description: "Portfolio de ANITCHEOU BEN - Développeur expert en React, Next.js, Laravel, Flutter et technologies web modernes",
  keywords: ["ANITCHEOU BEN", "Développeur", "React", "Next.js", "Laravel", "Flutter", "Full Stack", "Mobile"],
  authors: [{ name: "ANITCHEOU BEN" }],
  icons: {
    icon: "/profile.jpeg",
    shortcut: "/profile.jpeg",
    apple: "/profile.jpeg",
  },
  openGraph: {
    title: "ANITCHEOU BEN | Développeur Full Stack & Mobile",
    description: "Portfolio de ANITCHEOU BEN - Développeur expert en React, Next.js, Laravel, Flutter",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
