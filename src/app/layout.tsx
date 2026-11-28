import type { Metadata } from "next";
import {
  Inter,
  Fraunces,
  Hind,
  Roboto,
  Roboto_Slab,
  Open_Sans,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const hind = Hind({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://mantraassist.com"),
  title: "AI Receptionist for Healthcare Practices | MantraAssist",
  description:
    "Automate patient calls, scheduling, and follow-ups 24/7 with MantraAssist AI Healthcare Automation.",
  icons: {
    icon: [
      { url: "/favicon-150x150.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-300x300.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/favicon-300x300.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      className={`${inter.variable} ${fraunces.variable} ${hind.variable} ${roboto.variable} ${robotoSlab.variable} ${openSans.variable}`}
    >
      <head>
        {/* Persist header CSS across route transitions so the header never flashes */}
        <link rel="stylesheet" href="/assets/css/post-134.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
