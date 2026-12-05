import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Navbar } from "@/components/Navigation/Navbar";
import { Footer3D } from "@/components/Navigation/Footer3D";
import { TabProvider } from "@/context/TabContext";
import { SmoothScrollProvider } from "@/components/UI/SmoothScrollProvider";
import { DevAutoRefresh } from "@/components/DevAutoRefresh";

export const metadata: Metadata = {
  title: "MIRCHI CHAATS — Hot, Tangy & Crunchy | Best Chaat Shop in Coimbatore",
  description:
    "Mirchi Chaats at 29-525, Vysial Street, Town Hall, Coimbatore (641001). Freshly prepared, tasty and affordable street food — Masala Puri, Masala-style Bhel Puri (no chutney), Dahi Puri, Cheese Pav Bhaji & Franchise opportunities. Rated 4.3/5 across 502+ Google reviews.",
  keywords: [
    "Mirchi Chaats",
    "Best Chaat Shop in Coimbatore",
    "Vysial Street Town Hall Chaats",
    "Masala Puri Coimbatore",
    "Bhel Puri Coimbatore",
    "Dahi Puri Coimbatore",
    "Cheese Pav Bhaji Coimbatore",
    "Mirchi Chaats Franchise",
    "Coimbatore Street Food",
  ],
  authors: [{ name: "Mirchi Chaats Coimbatore" }],
  creator: "Mirchi Chaats",
  openGraph: {
    title: "MIRCHI CHAATS — Hot, Tangy & Crunchy | Coimbatore",
    description:
      "Freshly prepared, tasty and affordable Indian street food in Town Hall, Coimbatore. Direct ordering & franchise partnerships.",
    siteName: "Mirchi Chaats",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#DC2626",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-[#1E0B0E] antialiased min-h-screen">
        <DevAutoRefresh />
        <SmoothScrollProvider>
          <TabProvider>
            <Navbar />
            <main className="relative min-h-[calc(100vh-80px)]">{children}</main>
            <Footer3D />
          </TabProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

