import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://syedtaha22.github.io"),
  authors: [{ name: "Syed Taha" }],
  verification: { google: "ETAhrqh-Lyn-KfOylncRrOs4x1V8XBdTXB2CVI76ByQ" },
  icons: {
    icon: [
      { url: "/favicons/favicon-32x32.webp", sizes: "32x32", type: "image/png" },
      { url: "/favicons/favicon-16x16.webp", sizes: "16x16", type: "image/png" },
    ],
    apple: "/favicons/apple-touch-icon.webp",
  },
};

// Runs before first paint so there is no flash of the wrong theme. The key is shared with the
// blog, and the system setting is the default.
const THEME_SCRIPT = `(function () {
  var setting = "system";
  try {
    setting = localStorage.getItem("theme") || "system";
  } catch (e) {}
  var dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.themeSetting = setting;
  document.documentElement.dataset.theme =
    setting === "system" ? (dark ? "dark" : "light") : setting;
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
