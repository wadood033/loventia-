// ✅ app/layout.tsx (NO `use client` here)
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata = {
  title: "Loventia AI – AI Interview Simulator",
  description: "Create, schedule, and rehearse human-like mock interviews powered by AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={cn("bg-[#0e0e26] text-white antialiased", inter.className)}>
        {children}
      </body>
    </html>
  );
}
