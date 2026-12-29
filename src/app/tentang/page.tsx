import type { Metadata } from "next";
import { TentangExperience } from "@/components/TentangExperience";

export const metadata: Metadata = {
  title: "Tentang & Sertifikat",
  description:
    "Profil Aby Amanullah di Politeknik Caltex Riau (2025–2029), UKM CTS & CSIRT, riwayat SMKN 2 Pekanbaru dan PKL PTPN IV, serta sertifikat tercatat.",
};

export default function TentangPage() {
  return <TentangExperience />;
}
