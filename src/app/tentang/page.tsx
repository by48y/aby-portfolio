import type { Metadata } from "next";
import { TentangExperience } from "@/components/TentangExperience";
import { getOptionalPublicAssets } from "@/lib/assetCheck";

export const metadata: Metadata = {
  title: "Tentang & Sertifikat",
  description:
    "Cerita perjalanan dan profil Aby Amanullah di Politeknik Caltex Riau (2025–2029), UKM CTS & CSIRT, riwayat SMKN 2 Pekanbaru, PKL PTPN IV & Telkom, kepanitiaan, serta sertifikat tercatat.",
};

export default function TentangPage() {
  const { hasRainScenery, hasBridgeScenery } = getOptionalPublicAssets();

  return (
    <TentangExperience
      hasBridgeScenery={hasBridgeScenery}
      hasRainScenery={hasRainScenery}
    />
  );
}
