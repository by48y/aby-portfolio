import type { Metadata } from "next";
import { MainanExperience } from "@/components/MainanExperience";

export const metadata: Metadata = {
  title: "Mainan & Mini-Game",
  description:
    "Tiga mini-game interaktif oleh Aby Amanullah: CSIRT Packet Shield, Matrix Dot-Product Dash, dan ASCII Glyph Memory.",
};

export default function MainanPage() {
  return <MainanExperience />;
}
