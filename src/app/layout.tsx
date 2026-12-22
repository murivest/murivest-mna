import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import Reveal from "../components/reveal";
import { JsonLd } from "../components/jsonld";
import { ORG } from "../lib/seo";
import { LEGAL_NAME } from "../lib/site";

const instrument = localFont({
  src: "./fonts/instrument-serif-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-instrument",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-var.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://murivest.com"),
  title: {
    default: "Murivest M&A Co. Ltd — Transactions, Run Properly",
    template: "%s",
  },
  description:
    "Murivest M&A Co. Ltd runs sell-side and buy-side M&A, buy-outs, divestitures and spin-offs, joint ventures and public-private partnerships for boards that need the process held. Senior-led, NDA-first, conflict-free, cross-border. Publisher of the Capital Threshold Monitor and Market Intelligence tracker.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${instrument.variable} ${inter.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Reveal />
        <JsonLd data={ORG} />
        <meta name="theme-color" content="#0B1F3A" />
        <meta property="og:site_name" content={LEGAL_NAME} />
      </body>
    </html>
  );
}
