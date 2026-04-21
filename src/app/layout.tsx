import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Draft Gurus | Predict the Pick",
  description:
    "Predict every first-round pick in the 2026 NFL Draft. Compete with friends and score points for accuracy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
