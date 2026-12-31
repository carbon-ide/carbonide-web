import type { Metadata } from "next";
import { Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carbonide",
  description: "See every change on a live map of your code, and decide what stays.",
  twitter: { creator: "@Lejio1" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={mono.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
