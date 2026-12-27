import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProgressiveBlur } from "@/components/ProgressiveBlur";
import { MotionProvider } from "@/components/MotionProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomScrollbar } from "@/components/CustomScrollbar";
import { Agentation } from "agentation";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-schibsted",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Military Car Service — Clear Diagnostics & Honest Repairs",
  description:
    "Maintenance, brake service, and ECU diagnostics in plain English for military and private drivers in Germany.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <SmoothScroll>
            <Navbar />
            <main id="main-content" className="page-gradient">{children}</main>
            <Footer />
            <ProgressiveBlur />
            <CustomScrollbar />
          </SmoothScroll>
        </MotionProvider>
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
