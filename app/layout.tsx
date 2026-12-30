import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { CampaignModalProvider } from "@/components/CampaignModal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { origin } from "@/lib/studio";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 900",
  variable: "--sans",
});
const italic = localFont({
  src: "./fonts/playfair-display.woff2",
  weight: "400 900",
  style: "italic",
  variable: "--display",
});
const mono = localFont({
  src: "./fonts/dm-mono.woff2",
  weight: "400",
  variable: "--mono",
});
const title =
  "Berth Tech Agency | Technology & Performance Marketing in Africa";
const description =
  "Berth brings strategy, creative, technology and media together. Explore our work building brands, digital products and campaigns across Africa.";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: title, template: "%s | Berth Tech Agency" },
  description,
  openGraph: {
    title,
    description,
    url: origin,
    type: "website",
    siteName: "Berth Tech Agency",
    images: [
      {
        url: "/studio/share.jpg",
        width: 1200,
        height: 630,
        alt: "Berth — Ideas in motion.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={[sans.variable, italic.variable, mono.variable].join(" ")}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <CampaignModalProvider>
          <Header />
          {children}
          <Footer />
        </CampaignModalProvider>
      </body>
      <GoogleAnalytics gaId="G-5V2CG74RWK" />
    </html>
  );
}
