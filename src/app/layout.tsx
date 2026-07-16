import type { Metadata } from "next";
import "./globals.css";
// import { VisualEditsMessenger } from "orchids-visual-edits";
import Script from "next/script";

export const metadata: Metadata = {
  title: "UPSURGE 2K26 | Trace. Analyze. Solve.",
  description: "A crime-investigation themed experience for UPSURGE 2K26.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&family=Oswald:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body
        className="antialiased"
      >
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="adc612bc-29ab-4dfb-9767-f1bc2f496693"
        />
        {children}
        {/* <VisualEditsMessenger /> */}
      </body>
    </html>
  );
}
