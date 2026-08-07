import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matricks — Digital Marketing Agency",
  description:
    "Matricks is a full-service digital marketing agency turning clicks into customers with SEO, paid media, social and brand strategy.",
  keywords: [
    "digital marketing agency",
    "SEO",
    "paid ads",
    "social media marketing",
    "brand strategy",
  ],
  openGraph: {
    title: "Matricks — Digital Marketing Agency",
    description:
      "Turning clicks into customers with data-driven digital marketing.",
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
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
