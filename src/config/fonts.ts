import { Geist } from "next/font/google";

/**
 * A single geometric sans across the whole storefront.
 * The old `inter` / `titleFont` exports are kept as aliases so no component
 * import has to change, but everything now resolves to the same typeface.
 */
export const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const inter = geist;
export const titleFont = geist;
