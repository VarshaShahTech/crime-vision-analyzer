import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrimeVision AI — Scene Threat Analyzer",
  description:
    "AI-powered forensic scene analysis for crime identification and threat assessment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
