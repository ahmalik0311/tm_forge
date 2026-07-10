import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Trademark Forge",
    template: "%s | Trademark Forge",
  },
  description:
    "Reliable trademark registration and intellectual property protection services.",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [
      { url: "/assets/images/favicon/fav.webp", type: "image/webp" },
      {
        url: "/assets/images/favicon/favicon-96x96.webp",
        sizes: "96x96",
        type: "image/webp",
      },
      { url: "/assets/images/favicon/favicon.webp", type: "image/webp" },
    ],
    shortcut: "/assets/images/favicon/fav.webp",
    apple: {
      url: "/assets/images/favicon/apple-touch-icon.webp",
      sizes: "180x180",
    },
  },
  manifest: "/assets/images/favicon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
