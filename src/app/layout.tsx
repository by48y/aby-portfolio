import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://by48y-p3r-portfolio.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Aby Amanullah — Web Developer, UI Designer, Motion Builder",
  description:
    "Portofolio Aby Amanullah, mahasiswa Teknik Informatika Politeknik Caltex Riau, Pekanbaru. Menampilkan karya website, dashboard data, UI/UX, dan video motion.",
  authors: [{ name: "Aby Amanullah", url: "https://github.com/by48y" }],
  openGraph: {
    title: "Aby Amanullah — Web Developer, UI Designer, Motion Builder",
    description:
      "Studio digital satu orang di Pekanbaru: karya nyata website, dashboard data, UI/UX, dan video motion.",
    url: SITE_URL,
    siteName: "Aby Amanullah",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portofolio Aby Amanullah dengan ilustrasi 3D ASCII",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aby Amanullah — Web Developer, UI Designer, Motion Builder",
    description:
      "Portofolio Aby Amanullah, mahasiswa Teknik Informatika Politeknik Caltex Riau, Pekanbaru.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#EDF1F5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      lang="id"
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
