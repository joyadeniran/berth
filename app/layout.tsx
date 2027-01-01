import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/Analytics";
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
const title = "Berth Tech Agency | Performance Marketing & Technology in Lagos";
const description =
  "Berth is a technology and performance marketing agency in Lagos, Nigeria. Explore app acquisition, media buying and digital product work across Africa.";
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
        <Analytics />
      </body>
    </html>
  );
}
