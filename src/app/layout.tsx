import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TIS Labs — Enterprise IT Infrastructure, HPC & AI",
  description:
    "TIS Labs Pvt. Ltd. is a specialized enterprise IT infrastructure company headquartered in Kolkata with a PAN India presence. Backed by 135+ certified engineers, we deliver Linux, HPC, AI/GenAI, Cloud, Cybersecurity, and 24x7 Managed Services — built on our promise to Consult, Create, Commit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#334155] font-sans">
        {children}
      </body>
    </html>
  );
}
