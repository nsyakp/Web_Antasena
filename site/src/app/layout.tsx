import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PT Antasena", template: "%s | PT Antasena" },
  description: "Integrated engineering and trenchless construction for critical infrastructure.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
