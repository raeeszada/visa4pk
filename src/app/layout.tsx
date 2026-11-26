import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";
import ChatButton from "@/components/ChatButton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Sarabun({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-display" });

export const metadata: Metadata = { title: "Visa Portal - Apply for your visa online", description: "Check requirements, fees and processing time, then apply online." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatButton />
      </body>
    </html>
  );
}
