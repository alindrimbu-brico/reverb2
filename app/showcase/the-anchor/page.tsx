import type { Metadata } from "next";
import AnchorClient from "./AnchorClient";

export const metadata: Metadata = {
  title: "The Anchor — Masculinitate Matură în Haos",
  description:
    "Eseu filozofic vizual despre bărbatul adevărat ca ancoră: prezență calmă când ies umbrele la suprafață, granițe cu demnitate și cele trei legi ale iubirii mature.",
};

export default function TheAnchorPage() {
  return <AnchorClient />;
}
