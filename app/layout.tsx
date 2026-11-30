import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samriddhi 2026 — Jesus Youth Coorg",
  description:
    "Join Samriddhi 2026 in Coorg for four days of faith, friendship, and renewal. ನಂಬಿಕೆ, ಸ್ನೇಹ ಮತ್ತು ಹೊಸ ಚೈತನ್ಯದ ನಾಲ್ಕು ದಿನಗಳ ಯುವಜನರ ಸಮಾಗಮ.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
