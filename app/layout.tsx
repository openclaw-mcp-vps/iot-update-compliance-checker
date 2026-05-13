import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IoT Update Compliance Checker — Security Scanner for IoT Devices",
  description: "Scan IoT devices on your network and report which ones lack proper security update mechanisms. Stay compliant and secure."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b8580c4a-f346-4c6c-80da-56367381c9d6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
