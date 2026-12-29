import type { Metadata } from "next";
import { CaraKerjaExperience } from "@/components/CaraKerjaExperience";

export const metadata: Metadata = {
  title: "Cara Kerja & Nilai",
  description:
    "Empat bidang yang ditekuni (Website, Dashboard Data, UI/UX, Video Motion), lima prinsip nilai, dan proses berkarya 3D Blueprint Assembly.",
};

export default function CaraKerjaPage() {
  return <CaraKerjaExperience />;
}
