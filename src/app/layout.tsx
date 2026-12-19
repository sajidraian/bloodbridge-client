import type { Metadata } from "next";
import "./globals.css";

import ThemeProvider from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import ToastProvider from "@/components/toast-provider";
import ConfirmProvider from "@/components/confirm-provider";

export const metadata: Metadata = {
  title: {
    default: "BloodBridge | Every Drop Matters",
    template: "%s | BloodBridge",
  },
  description:
    "BloodBridge connects blood donors with people in need. Join our community and help save lives through blood donation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Navbar />
          <ToastProvider />
          <ConfirmProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}