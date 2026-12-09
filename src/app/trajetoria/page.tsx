import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InternationalTimeline } from "@/components/InternationalTimeline";

export const metadata: Metadata = {
  title: "Trajetória Internacional em 5 Países",
  description:
    "Conheça os fellowships e pesquisas internacionais do Dr. Humberto Vilela nos EUA, França, Alemanha, Áustria, Chile, Portugal e Espanha.",
  alternates: { canonical: "/trajetoria/" },
};

export default function TrajetoriaPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        <InternationalTimeline />
      </main>

      <Footer />
    </>
  );
}
