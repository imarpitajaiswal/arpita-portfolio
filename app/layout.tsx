import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  display: "swap",
});
const title = "Arpita Jaiswal | Generative AI & AI/ML Engineer";
const description =
  "Explore Arpita Jaiswal’s Agentic AI, LLM orchestration, RAG and machine learning projects with LangGraph, FastAPI and Python. Open to remote engineering roles.";
const url = "https://arpita-portfolio-puce.vercel.app";
const images = [{ url: "/share.png", width: 1200, height: 630, alt: title }];
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: "Arpita Jaiswal" }],
  alternates: { canonical: url },
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: true },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images,
    siteName: "Arpita Jaiswal",
  },
  twitter: { card: "summary_large_image", title, description, images },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
