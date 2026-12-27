import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dicestribution",
  description: "Find the probability distribution of dice rolls!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
