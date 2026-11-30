import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "EduMind AI — Learn Smarter", template: "%s | EduMind AI" },
  description: "A personal adaptive learning companion that helps students understand concepts, find learning gaps, and build a smarter study path.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
