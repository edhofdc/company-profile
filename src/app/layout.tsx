import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NovaTech — Innovating the Future",
  description:
    "NovaTech is a cutting-edge technology startup specializing in web, mobile, AI, and cloud solutions.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "NovaTech — Innovating the Future",
    description:
      "NovaTech is a cutting-edge technology startup specializing in web, mobile, AI, and cloud solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
