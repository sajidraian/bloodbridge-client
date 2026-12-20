import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import ThemeProvider from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import ToastProvider from "@/components/toast-provider";
import ConfirmProvider from "@/components/confirm-provider";
import ChatbotWidget from "@/components/chatbot/chatbot-widget";

export const metadata: Metadata = {
  title: {
    default: "BloodBridge | Every Drop Matters",
    template: "%s | BloodBridge",
  },
  description:
    "BloodBridge connects blood donors with people in need. Join our community and help save lives through blood donation.",
};

const themeBootstrap = `(function () {
  try {
    var savedTheme = localStorage.getItem("bloodbridge-theme");
    var isDark =
      savedTheme === "dark" ||
      ((savedTheme === "system" || savedTheme === null) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch (_) {
    // Fall back to the browser's default light appearance if storage is blocked.
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="bloodbridge-theme-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeBootstrap }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Navbar />
          <ToastProvider />
          <ConfirmProvider />
          {children}
          <ChatbotWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
