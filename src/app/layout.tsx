import type { Metadata } from "next";
import "./globals.css";
import { BRAND } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: "Pizza City · Ghana's Favourite Fast Food",
    template: "%s · Pizza City",
  },
  description: BRAND.description,
  metadataBase: new URL(
    "https://pizzacity-freshlewinsky-1505s-projects.vercel.app"
  ),
  openGraph: {
    title: "Pizza City Ghana",
    description: BRAND.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
