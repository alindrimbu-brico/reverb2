import type { Metadata } from "next";
import VirtusClient from "./VirtusClient";

export const metadata: Metadata = {
  title: "Virtus Protocol — Disciplină, Forță & Misiune",
  description:
    "Protocol brutalist dedicat disciplinei masculine: antrenament fizic, claritate mentală, frăție loială, misiune și angajamente zilnice măsurabile.",
};

export default function VirtusPage() {
  return <VirtusClient />;
}
