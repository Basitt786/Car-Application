import type { Metadata } from "next";
import { DM_Sans, Oswald } from "next/font/google";
import "./globals.css";
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import dynamic from "next/dynamic"; 
import CursorWrapper from "@/components/CursorWrapper";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});



export const metadata: Metadata = {
  title: "Bimmer Garage", 
  description: "Performance Division Masterpieces",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-white font-sans">
        
        <CursorWrapper />

        <Header />
        
        <main className="flex-grow w-full">
          {children}
        </main>

        <Footer />  
      </body>
    </html>
  );
}
