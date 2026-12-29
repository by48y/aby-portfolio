import type { Metadata } from "next";
import { KaryaExperience } from "@/components/KaryaExperience";

export const metadata: Metadata = {
  title: "Karya Pilihan",
  description:
    "Studi kasus nyata BiteSavr, Proyeksi Sistem Rekomendasi Film, dan Dashboard Data Warehouse beserta artefak 3D interaktif.",
};

export default function KaryaPage() {
  return <KaryaExperience />;
}
