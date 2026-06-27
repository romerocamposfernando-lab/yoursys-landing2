import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YourSys — Sistema de pedidos QR para restaurantes en Chile",
  description:
  "Simplifica costos y operación de tu restaurante con menú digital QR, pedidos desde mesa, cocina integrada y pagos con Webpay y Apple Pay. 14 días gratis, sin tarjeta de crédito.",
  keywords: [
    "sistema pedidos restaurante",
    "menú digital QR",
    "pedidos desde mesa",
    "software restaurante Chile",
    "Webpay restaurante",
    "panel administración restaurante",
  ],
  openGraph: {
    title: "YourSys — Sistema de pedidos QR para restaurantes en Chile",
    description:
  "Simplifica costos y operación con menú QR, pedidos desde mesa y pagos con Webpay. Empieza gratis hoy.",
    url: "https://yoursys-landing.vercel.app",
    siteName: "YourSys",
    locale: "es_CL",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png?v=10", sizes: "32x32", type: "image/png" },
      { url: "/icon.png?v=10", sizes: "192x192", type: "image/png" },
      { url: "/icon.png?v=10", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon.png?v=10",
    apple: "/icon.png?v=10",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}