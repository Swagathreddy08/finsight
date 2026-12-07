import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FinSight",
    template: "%s | FinSight",
  },
  description: "Understand your spending, organize budgets, and keep an eye on recurring costs.",
  applicationName: "FinSight",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
