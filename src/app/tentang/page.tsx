import type { Metadata } from "next";
import { TentangExperience } from "@/components/TentangExperience";
import { getOptionalPublicAssets } from "@/lib/assetCheck";

export const metadata: Metadata = {
  title: "Tentang & Sertifikat",
  description:
    "Scroll-story perjalanan Aby Amanullah di Politeknik Caltex Riau (2025–2029), UKM CTS & CSIRT, riwayat SMKN 2 Pekanbaru, PKL PTPN IV & Telkom, kepanitiaan, serta 10 sertifikat tercatat.",
};

export default function TentangPage() {
  const assets = getOptionalPublicAssets();

  return (
    <TentangExperience
      hasBridgeScenery={assets.hasBridgeScenery}
      hasCampusScenery={assets.hasCampusScenery}
      hasRainScenery={assets.hasRainScenery}
      hasServerScenery={assets.hasServerScenery}
    />
  );
}
