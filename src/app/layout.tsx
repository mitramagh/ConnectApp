import { AppProvider } from "@/components/app-provider";
import { SiteNav } from "@/components/site-nav";
import type { Metadata } from "next";
import { Newsreader, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "ConnectApp",
  description:
    "A dignified community app for single immigrant adults to meet, share, and belong without shame.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${newsreader.variable}`}>
        <AppProvider>
          <SiteNav />
          <div className="layout-frame">{children}</div>
        </AppProvider>
      </body>
    </html>
  );
}