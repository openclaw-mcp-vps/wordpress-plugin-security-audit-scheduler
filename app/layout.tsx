import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WP Plugin Security Audit Scheduler",
  description: "Automatically audit WordPress plugins for security issues. Schedule scans, track vulnerabilities, and get alerted on risky plugins."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e0b1ab7f-1ab8-4b07-9323-0b8ebcadf482"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
