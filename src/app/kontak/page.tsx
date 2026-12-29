import type { Metadata } from "next";
import { KontakExperience } from "@/components/KontakExperience";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Aby Amanullah untuk peluang magang, diskusi akademik, atau kolaborasi komunitas melalui email, GitHub, LinkedIn, dan Instagram.",
};

export default function KontakPage() {
  return <KontakExperience />;
}
