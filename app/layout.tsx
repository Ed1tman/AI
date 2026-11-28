import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImaginAI — AI Image Generator",
  description: "Create original images with OpenAI",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
