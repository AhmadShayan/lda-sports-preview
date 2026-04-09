import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://lda-sports-preview.vercel.app"),
  title: "LDA Sports · Sabzazar",
  description: "LDA Sports Complex in Sabzazar, Lahore — rated 4.6★ by 87 members.",
  openGraph: {
    title: "LDA Sports · Sabzazar",
    description: "Sabzazar, Lahore's top-rated fitness destination. 87 members strong.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}