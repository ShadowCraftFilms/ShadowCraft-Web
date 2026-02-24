import React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cinematic Black and White Website | Award Winning Film Studio",
  description: "We don't shoot videos, we create cinema. Award-winning film production studio specializing in cinematic black and white cinematography. Explore our portfolio of Film, Art, and Legacy.",
  keywords: ["cinematic", "film production", "black and white", "cinematography", "video production", "award winning studio", "film studio"],
  authors: [{ name: "Cinematic Studio" }],
  openGraph: {
    title: "Cinematic Black and White Website | Award Winning Film Studio",
    description: "We don't shoot videos, we create cinema. Award-winning film production studio.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cinematic Black and White Website",
    description: "We don't shoot videos, we create cinema.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
