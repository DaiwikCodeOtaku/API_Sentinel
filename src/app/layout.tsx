import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Sentinel",
  description: "Monitor API uptime and response times.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
