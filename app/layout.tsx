import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samriddhi 2026 — Jesus Youth Coorg",
  description:
    "ನಂಬಿಕೆಯಲ್ಲಿ ಬೆಳೆಯಲು, ಸ್ನೇಹಿತರನ್ನು ಕಂಡುಕೊಳ್ಳಲು ಮತ್ತು ಹೊಸ ಹೆಜ್ಜೆ ಇಡಲು ಯುವಜನರ ಸಮಾಗಮ. ಸಮೃದ್ಧಿ 2026ಕ್ಕೆ ಸೇರಿ. A gathering for young people to grow in faith and community.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="kn">
      <body>{children}</body>
    </html>
  );
}
