import type { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexandra Brigita Shandy | Data Science & Analytics Portfolio",
  description:
    "Bilingual Data Science & Data Analyst portfolio of Alexandra Brigita Shandy — Cakrawala University Data Science student, SGA Intern, and Laboratory & Environmental Staff.",
  icons: {
    icon: [{ url: "/images/quadrifoglio-logo.png", type: "image/png" }],
    apple: [{ url: "/images/quadrifoglio-logo.png", type: "image/png" }],
  },
};

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
        <html lang="id" className="h-full antialiased">
          <body className="min-h-full flex flex-col bg-[#f6fbf8] text-slate-900 selection:bg-emerald-200 selection:text-emerald-950">
            <LanguageProvider>{children}</LanguageProvider>
          </body>
        </html>
        );
}
