import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { MissionProvider } from "@/lib/mission-state";

export const metadata: Metadata = {
  title: "Financial Tracker",
  description: "A local-first, three-agent financial intelligence workspace.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><MissionProvider>{children}</MissionProvider></body>
    </html>
  );
}
