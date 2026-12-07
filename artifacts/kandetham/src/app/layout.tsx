import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/config";
import "./globals.css";

const title = "Kandetham | AI-Powered Lost & Found";
const description = "An AI-powered community Lost & Found platform for Kerala. Report missing belongings, discover found items and help reconnect people with what matters.";
const siteUrl = getSiteUrl();
export const metadata: Metadata = {
  title, description,
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: "/" } } : {}),
  icons: { icon: "/brand/logo.png", apple: "/brand/logo.png" },
  openGraph: {
    title, description, type: "website", locale: "en_IN", siteName: "Kandetham",
    ...(siteUrl ? { url: siteUrl, images: [{ url: new URL("/brand/logo.png", siteUrl).href, alt: "Kandetham" }] } : {}),
  },
  twitter: { card: "summary", title, description },
};
export const viewport: Viewport = { themeColor: "#FACC15" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
