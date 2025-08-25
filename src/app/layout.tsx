import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";
import {ReactLenis} from "lenis/react";

const manrope = Manrope({
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Save Space - Your Modern Savings Solution",
  description:
    "Revolutionize your savings with Save Space. Save easily, participate in thrifts with your loved ones, and secure your financial future.",
  keywords: [
    "savings",
    "thrift",
    "finance",
    "Cameroon",
    "investment",
    "ajo",
    "esusu",
    "adashe",
  ],
  authors: [{ name: "Save Space Team" }],
  viewport: "width=device-width, initial-scale=1",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className={cn("antialiased font-sans min-h-screen")}>
          <div className="flex flex-col min-h-screen">
        <ReactLenis root />
            <Header />
            <main className="flex-1 container mx-auto px-4">{children}</main>
            <Footer />
          </div>
      </body>
    </html>
  );
}
