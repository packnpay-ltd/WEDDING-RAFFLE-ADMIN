import type { Metadata } from "next";

import {
  Cormorant_Garamond,
  Italianno,
  Libre_Franklin,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--display",
});
const script = Italianno({
  subsets: ["latin"],
  weight: "400",
  variable: "--script",
});
const sans = Libre_Franklin({ subsets: ["latin"], variable: "--body-font" });

export const metadata: Metadata = {
  title: "Ashley & Ifuneya | Wedding administration",
  description: "A special celebration, with a little help from Osusu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${script.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
