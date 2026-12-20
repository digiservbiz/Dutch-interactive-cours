import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nederlands Leren | Dutch Interactive Course",
  description: "Learn practical Dutch for everyday life in Flanders, step by step.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
