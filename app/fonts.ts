import { DM_Sans, DM_Serif_Display } from "next/font/google";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const fontVariables = `${dmSans.variable} ${dmSerif.variable}`;
