import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
  metadataBase: new URL(
    "https://wdd430-portfolio-emerald067.vercel.app"
  ),

  title: {
    default: "Emerald Awoke | Software Development Portfolio",
    template: "%s | Emerald Awoke",
  },

  description:
    "Explore Emerald Awoke's software development portfolio, featuring web development projects, full-stack applications, and technical skills.",

  applicationName: "Emerald Awoke Portfolio",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Emerald Awoke Portfolio",
    title: "Emerald Awoke | Software Development Portfolio",
    description:
      "Explore my software development portfolio and discover projects built with modern web technologies.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Emerald Awoke Software Development Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Emerald Awoke | Software Development Portfolio",
    description:
      "Explore my software development portfolio and discover my web development projects.",
    images: ["/opengraph-image.png"],
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}