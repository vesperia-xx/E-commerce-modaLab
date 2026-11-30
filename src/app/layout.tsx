import type { Metadata } from "next";
import { inter, titleFont } from "@/config/fonts";

import "./globals.css";
import { Providers } from "@/components";

export const metadata: Metadata = {
  metadataBase: new URL("https://modalab.vercel.app"),
  title: {
    template: "%s — ModaLab",
    default: "ModaLab — Modern essentials, engineered.",
  },
  description:
    "ModaLab is a considered wardrobe of modern essentials — cut from honest fabrics, produced in small batches, and built to be worn for years.",
  keywords: ["ModaLab", "minimal fashion", "essentials", "wardrobe", "sustainable clothing"],
  openGraph: {
    title: "ModaLab — Modern essentials, engineered.",
    description:
      "A considered wardrobe of modern essentials, produced in small batches.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${titleFont.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
