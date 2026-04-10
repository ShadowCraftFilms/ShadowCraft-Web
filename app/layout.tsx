import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { BackgroundAudio } from "./components/BackgroundAudio";
import { InteractiveAudio } from "./components/InteractiveAudio";

export const metadata: Metadata = {
  title: "Shadowcraft Films | Leading Production House",
  description: "Shadowcraft Films is a premier production house specializing in high-quality digital content, films, commercials, and brand storytelling.",
  keywords: "production house, film production, Shadowcraft Films, commercial videos, digital content creation",
  authors: [{ name: "Shadowcraft Films" }],
  icons: {
    icon: '/favicon-32.jpeg',
  },
  openGraph: {
    title: "Shadowcraft Films",
    description: "Leading production house for exceptional visual storytelling.",
    url: "https://shadowcraftfilms.com",
    siteName: "Shadowcraft Films",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        <BackgroundAudio />
        <InteractiveAudio />
        {children}
      </body>
    </html>
  );
}
