import React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shadowcraft Films | Award Winning Film Studio",
  description: "We don't shoot videos, we create cinema. Shadowcraft Films is an award-winning film production studio specializing in cinematic black and white cinematography.",
  keywords: ["cinematic", "film production", "black and white", "cinematography", "video production", "award winning studio", "film studio"],
  authors: [{ name: "Shadowcraft Films" }],
  icons: {
    icon: [{ url: "/favicon-32.jpeg", type: "image/jpeg", sizes: "32x32" }],
  },
  openGraph: {
    title: "Shadowcraft Films | Award Winning Film Studio",
    description: "We don't shoot videos, we create cinema. Shadowcraft Films is an award-winning film production studio.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shadowcraft Films",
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
