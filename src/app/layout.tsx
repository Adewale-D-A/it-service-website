import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Mindwalks",
    default: "Mindwalks",
  },
  description:
    "We are dedicated in providing state-of-the-art IT solutions with a focus on innovation, reliability and performance. With deep industry expertise and a commitment to excellence, we transform your vision into reality, ensuring precision and superior outcomes every step of the way.",
  applicationName: "Mindwalks",
  referrer: "origin-when-cross-origin",
  keywords: [
    "engineering",
    "team",
    "build",
    "dev station",
    "technology",
    "deployment",
    "frontend",
    "backend",
    "server maintenance",
    "tech",
    "fullstack",
  ],
  manifest: "https://mindwalks-website.vercel.app/manifest.json",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>{children}</body>
    </html>
  );
}
