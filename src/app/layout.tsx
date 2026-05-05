import type { Metadata, Viewport } from "next";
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
  title: {
    default: "Teja Rupak Chimakurthi — Full Stack · AI · Cloud",
    template: "%s | Teja Rupak Chimakurthi",
  },
  description:
    "Full Stack Developer and AI engineer building scalable, cloud-native products. JavaScript, React, Node, GCP, Flutter.",
  keywords: [
    "Teja Rupak Chimakurthi",
    "Full Stack Developer",
    "AI Engineer",
    "GCP",
    "React",
    "Next.js",
    "Flutter",
    "Portfolio",
  ],
  authors: [{ name: "Teja Rupak Chimakurthi" }],
  openGraph: {
    title: "Teja Rupak Chimakurthi — Full Stack · AI · Cloud",
    description:
      "Premium portfolio — full-stack, AI-powered systems, and cloud-native engineering.",
    siteName: "Teja Rupak Chimakurthi",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teja Rupak Chimakurthi — Full Stack · AI · Cloud",
    description:
      "Full Stack Developer | AI Engineer | Cloud Enthusiast — Eluru, India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: Grammarly and similar extensions inject attributes on <body> before hydration */}
      <body className="font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
