import type { Metadata } from "next";
import "./globals.css";
import Header from "./(component)/header";
import Footer from "./(component)/footer";
import { getTopics } from "./modules/topics";
import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  title: {
    default: "Roam Iran — Where Places Tell Stories",
    template: "%s | Roam Iran",
  },
  description:
    "A travel magazine exploring Iran through its places, people and stories.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const topics = await getTopics();

  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-screen flex-col bg-background text-head">
        <Header />
        <div className="container mx-auto flex-1">{children}</div>
        <div className="mt-14 border-t border-stone">
          <Footer topics={topics} />
        </div>
      </body>
    </html>
  );
}
