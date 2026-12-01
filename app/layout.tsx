import "./globals.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://help.recordful.app"),
  title: {
    default: "Recordful Help",
    template: "%s | Recordful Help",
  },
  description:
    "How to record, screenshot, edit and share with Recordful's Chrome extension, desktop app, editor and AI agents.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
