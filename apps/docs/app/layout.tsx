import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, Header } from "../ui/shell";
import { SiteTheme } from "../ui/theme";
import "../../../registry/components/foundation.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://splashui.dev"),
  title: { default: "SplashUI: React components with one clear job", template: "%s | SplashUI" },
  description: "React components that each do one job, use colour only when it means something, and show you the rules they follow.",
};

// Runs before the first paint, so a saved dark theme never flashes white.
const theme = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}catch{}`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        <SiteTheme>
          <Header />
          {children}
          <Footer />
        </SiteTheme>
      </body>
    </html>
  );
}
