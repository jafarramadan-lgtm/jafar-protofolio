import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Hearder from "./header";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: "Jafar Ramadan | wrb Developer",
  description:
    "Protoflio of Jafar Ramadan - buildingmodern web apps using Next.js",
  openGraph: {
    title: "Jafar Ramadan",
    description: "My personal protfolio",
    url: "https://mydomain.com",
    siteName: "Jafar Protofolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jafar Ramadan",
    description: "Check out my protfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full justify-center items-center flex flex-col bg-white dark:bg-black">
        {" "}
        <Hearder />
        {children}
        <p className="dark:text-white ml-20 p-3 w-full">
          &copy; 2026 Jafar Ramadan. All rights reserved.
        </p>
      </body>
    </html>
  );
}
