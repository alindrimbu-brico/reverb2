import { pageMeta } from "@/lib/seo";
import DemoScope from "@/components/DemoScope";

// Pagina este "use client", deci metadata ei (titlu, descriere, canonical) stă în acest layout.
export const metadata = pageMeta({
  title: "Xiaolong Packaging: showcase B2B pentru un producător de carton",
  description: "Prezentare demonstrativă Reverb pentru un producător asiatic de carton și ambalaje: catalog industrial, prețuri cu adaos dinamic și structură B2B.",
  path: "/xiaolong",
  languages: { ro: "/xiaolong", en: "/en/xiaolong", "x-default": "/xiaolong" },
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  // Macheta își păstrează forma (capsule, fără ridicarea butoanelor): vezi components/DemoScope.tsx.
  return <DemoScope fixed>{children}</DemoScope>;
}
