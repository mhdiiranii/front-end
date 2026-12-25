import "./globals.css";
import Header from "./(component)/header";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import Footer from "./(component)/footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body className="flex flex-col">
        <Header />
        <div className="container mx-auto ">{children}</div>
        <div className="border-t border-p mt-14">
          <Footer/>
        </div>
      </body>
    </html>
  );
}
