import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Meeting Cost Meter – Real-Time Meeting Cost Tracker",
  description: "Show real-time meeting costs in Slack. Track how much each meeting costs based on attendee salaries and stop wasting money on unnecessary calls."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="98717af4-208a-472b-b2f3-14efe7d93a18"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
