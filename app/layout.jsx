import { Newsreader, Libre_Franklin, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const franklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "CK Bookkeeping Services, LLC | Clear Books, Personal Support",
  description:
    "CK Bookkeeping Services, LLC: Certified QuickBooks ProAdvisor Christine Kirk provides remote bookkeeping for small businesses and households with straightforward pricing, organized records, and direct support. Book a free consultation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${franklin.variable} ${splineMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
