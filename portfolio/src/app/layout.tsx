import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nakul Sharma | API Developer & AI Engineer",
  description: "Portfolio of Nakul Sharma – API Developer, Python specialist and aspiring AI/ML Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#050816] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
