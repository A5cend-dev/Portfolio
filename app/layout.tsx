import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Godwin Abiri | Frontend Developer & Web3 Enthusiast",
  description:
    "Godwin Abiri - Frontend Developer & Web3 Enthusiast specializing in React, JavaScript, and decentralized applications",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
