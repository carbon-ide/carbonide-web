import type { Metadata } from "next";
import { Spline_Sans_Mono } from "next/font/google";
import { tagline } from "@/lib/copy";
import { restoreMode } from "@/lib/page";
import "./globals.css";

const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carbonide",
  description: tagline,
  twitter: { creator: "@Lejio1" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={mono.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreMode }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
