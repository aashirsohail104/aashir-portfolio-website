import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://aashir-siddiqui-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aashir Siddiqui — Agentic AI Engineer & Full Stack Developer",
    template: "%s — Aashir Siddiqui",
  },
  description:
    "Aashir Siddiqui is an Agentic AI Engineer and Full Stack Developer building AI-powered applications, modern web experiences, and automation systems.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Aashir Siddiqui — Agentic AI Engineer",
    description:
      "AI-powered applications, modern web experiences, and automation systems.",
    siteName: "Aashir Siddiqui",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aashir Siddiqui — Agentic AI Engineer",
    description:
      "AI-powered applications, modern web experiences, and automation systems.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
