import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/lang";
import { RouteTransitionProvider } from "@/lib/transition";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* Body face. Raleway carries Cyrillic, so it also stands in for Satoshi on
   Mongolian headings — see the --font-heading stack in globals.css. */
const raleway = Raleway({
  variable: "--font-raleway",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ОЛЬХОН — Зочид буудал, Чойбалсан",
  description:
    "Дорнод аймагт 2005 оноос. 24 өрөө, өглөөний цай багтсан, дулаан граж, 24 цагийн ресторан ба супермаркет нэг барилгад.",
};

export const viewport: Viewport = {
  themeColor: "#3db329",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn" className={`${raleway.variable} h-full antialiased`}>
      <head>
        {/* Satoshi is not on Google Fonts. Fontshare serves it free for
            commercial use; preconnect keeps the extra hop cheap. Swap for
            next/font/local if you would rather self-host the woff2. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f%5B%5D=satoshi@400,500,700,900&display=swap"
        />
      </head>
      <body className="min-h-full bg-paper text-ink">
        <LanguageProvider>
          {/* Shared across routes so the curve wipe can cover the outgoing
              page and stay mounted, unbroken, while the new one loads
              underneath it. Header lives here too now that there's more
              than one page for it to sit above. */}
          <RouteTransitionProvider>
            <Header />
            {children}
            <Footer />
          </RouteTransitionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
