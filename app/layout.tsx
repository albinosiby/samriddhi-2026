import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samriddhi 2026 — Jesus Youth Coorg",
  description:
    "A gathering for young people to grow in faith, find community, and step into what’s next. Join Jesus Youth Coorg for Samriddhi 2026.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
