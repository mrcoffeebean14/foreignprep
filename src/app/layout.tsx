import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers/AppProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Isnora IELTS — IELTS, DHA & Prometric coaching",
  description:
    "IELTS, DHA and Prometric exam coaching with AI practice tests, SOP & LOR review and business communication training.",
  keywords: [
    "IELTS coaching",
    "DHA exam preparation",
    "Prometric exam coaching",
    "Business communication",
    "SOP and LOR review",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable}`}>
      <head>
        {/* Applies the saved theme before first paint to avoid a colour flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("fp-theme");if(t==="azure"){document.documentElement.setAttribute("data-theme","azure")}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-surface font-sans text-ink">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
