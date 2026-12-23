import type { Metadata } from "next";
import TrueManClient from "./components/TrueManClient";

export const metadata: Metadata = {
  title: "The True Man — Stoic, Rogue & Conscious",
  description:
    "Portal filozofic dedicat bărbatului matur: conștiența lui Osho, reziliența stoică a lui Marcus Aurelius și Seneca, arhetipul Rogue și afirmațiile clarității interioare.",
};

export default function TheTrueManPage() {
  return <TrueManClient />;
}
