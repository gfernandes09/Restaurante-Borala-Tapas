import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Serif_Display, Work_Sans } from "next/font/google";
import ScrollResetOnReload from "@/components/ScrollResetOnReload";
import "./globals.css";

const bodoni = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const tenor = Work_Sans({
  subsets: ["latin"],
  variable: "--font-tenor",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif-display",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Restaurante Parce Que",
  description:
    "Parce Que Restaurant, in Lisbon. Portuguese cuisine with French touches, warm atmosphere, and online reservations.",
  keywords: [
    "restaurant Lisbon",
    "Parce Que",
    "Portuguese cuisine",
    "French touch restaurant",
    "restaurant reservations Lisbon",
    "Portuguese gastronomy",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT" className={`${bodoni.variable} ${tenor.variable} ${dmSerifDisplay.variable}`}>
      <body>
        <ScrollResetOnReload />
        {children}
      </body>
    </html>
  );
}

