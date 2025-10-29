import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "CampusReads - Smart Library Management",
  description: "Simplifying book tracking and reminders for students and staff",
  icons: {
    icon: "/favicon.png", // ✅ updated for PNG
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ optional: fallback link for browsers that need it */}
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="antialiased">
        <ErrorReporter />

        {/* ✅ Supabase script */}
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "CampusReads", "version": "1.0.0", "greeting": "hi"}'
        />

        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
