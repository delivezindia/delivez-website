import type { ReactNode } from "react";
import type { Viewport } from "next";

// Matches the <meta name="viewport"> every original page carries (Next.js emits this tag itself).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
