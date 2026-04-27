import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mostapha Rahmani | Portfolio",
  description: "Persona 3 Themed Portfolio of Mostapha Rahmani",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Anton&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#04060f] text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
