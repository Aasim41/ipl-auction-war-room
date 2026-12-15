import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./navbar-radio.css";
import "./auction-ui.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { Navbar } from "../components/Navbar";
import { AmbientBackground } from "../components/AmbientBackground";
import { CapacitorDeviceManager } from "../components/CapacitorDeviceManager";

export const metadata: Metadata = {
  title: "IPL Manager",
  applicationName: "IPL Manager",
  description: "Build your franchise in Trade & Auction, manage retentions, and play the full 74-match IPL Manager T20 championship.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "IPL Manager",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0b1120",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="w-full h-full">
      <body className="antialiased w-full h-full min-h-[100dvh] text-slate-100 overflow-x-hidden transition-colors duration-700 ease-out">
        <ThemeProvider>
          <CapacitorDeviceManager />
          <AmbientBackground />
          <Navbar />
          <main className="relative z-10 w-full min-h-[100dvh] flex flex-col">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
