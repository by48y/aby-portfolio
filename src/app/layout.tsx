import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AssetAvailabilityProvider } from "@/components/BrandLogo";
import { OpeningLoader } from "@/components/OpeningLoader";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { getOptionalPublicAssets } from "@/lib/assetCheck";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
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
  title: {
    default: "Aby Amanullah — Web Developer, UI Designer, Motion Builder",
    template: "%s · Aby Amanullah",
  },
  description:
    "Portofolio Aby Amanullah, mahasiswa Teknik Informatika Politeknik Caltex Riau, Pekanbaru. Karya nyata website, dashboard data, UI/UX, dan motion dengan Next.js, TypeScript, Laravel, Python, dan SQL.",
  authors: [{ name: "Aby Amanullah", url: "https://github.com/by48y" }],
  openGraph: {
    title: "Aby Amanullah — Web Developer, UI Designer, Motion Builder",
    description:
      "Karya nyata, bahasa pemrograman, keahlian Web/UI/Data/Motion, dan profil Aby Amanullah — Politeknik Caltex Riau, Pekanbaru.",
    url: SITE_URL,
    siteName: "Aby Amanullah",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portofolio Aby Amanullah — Tokyo Sakura ASCII & Potret 3D ASCII",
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
  themeColor: "#EBE7E2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const optionalAssets = getOptionalPublicAssets();

  return (
    <html
      className={`${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      lang="id"
    >
      <body>
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <AssetAvailabilityProvider assets={optionalAssets}>
          <OpeningLoader hasLogoPng={optionalAssets.hasLogoPng} />
          <SmoothScrollProvider>
            <SiteHeader hasLogoPng={optionalAssets.hasLogoPng} />
            <PageTransitionShell>{children}</PageTransitionShell>
            <SiteFooter hasLogoPng={optionalAssets.hasLogoPng} />
          </SmoothScrollProvider>
        </AssetAvailabilityProvider>
      </body>
    </html>
  );
}
