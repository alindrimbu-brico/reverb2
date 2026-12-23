import type { Metadata } from "next";
import RelationshipsClient from "./RelationshipsClient";

export const metadata: Metadata = {
  title: "Inteligența Relațiilor — Dinamica Conexiunilor Mature",
  description:
    "Eseu și instrument de reflecție despre prietenie, încredere și intimitate în cuplu: relații care te ridică vs. relații care te consumă, solitudine și cele 4 fundamente.",
};

export default function RelationshipsPage() {
  return <RelationshipsClient />;
}
