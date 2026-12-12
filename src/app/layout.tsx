import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/* Fonts are self-hosted from src/fonts (Google Fonts, latin / arabic subsets)
   so builds never depend on reaching fonts.gstatic.com. */
const display = localFont({
  src: "../fonts/dela-gothic-one-latin.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});
const sans = localFont({
  src: "../fonts/archivo-latin.woff2",
  weight: "500 700",
  variable: "--font-sans",
  display: "swap",
});
const arabic = localFont({
  src: "../fonts/cairo-arabic.woff2",
  weight: "600 700",
  variable: "--font-ar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nova Café — Menu | 10th of Ramadan",
  description:
    "Nova Café in 10th of Ramadan City: hot & iced coffee, matcha, milkshakes, fresh juice, desserts and sandwiches. Call 01014009981.",
  applicationName: "Nova Café",
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    title: "Nova Café — Menu",
    description: "Coffee, matcha, shakes, desserts & sandwiches in 10th of Ramadan City.",
    locale: "en_EG",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FBF6F0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
