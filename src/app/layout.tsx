import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Phelps, Jenkins, Gibson & Fowler, L.L.P. | West Alabama Law Firm",
  description: "One of West Alabama's largest and most experienced law firms. Full-service legal representation in healthcare, employment, real estate, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
