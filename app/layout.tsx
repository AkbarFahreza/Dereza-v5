import type { Metadata } from "next";
import "./globals.css";

import { roboto, bebas } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Dereza",
  description: "Dereza Portfolio page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${bebas.variable}  antialiased relative`}
      >
        {children}
      </body>
    </html>
  );
}
