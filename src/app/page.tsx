import { AboutAndCertificates } from "@/components/AboutAndCertificates";
import { AsciiHero } from "@/components/AsciiHero";
import { ContactSection, SiteFooter } from "@/components/ContactFooter";
import { ProcessTrack } from "@/components/ProcessTrack";
import { SiteHeader } from "@/components/SiteHeader";
import { ValuesAndWork } from "@/components/ValuesAndWork";
import { WorksShowcase } from "@/components/WorksShowcase";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#hero-name">
        Lewati ke konten utama
      </a>
      <SiteHeader />
      <main>
        <AsciiHero />
        <WorksShowcase />
        <ValuesAndWork />
        <ProcessTrack />
        <AboutAndCertificates />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
