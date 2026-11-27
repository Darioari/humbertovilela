import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { BookingBanner } from "@/components/BookingBanner";
import { DOCTOR_INFO, PATHOLOGIES } from "@/data/doctor";
import { getPathologyJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return PATHOLOGIES.map((pathology) => ({
    slug: pathology.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pathology = PATHOLOGIES.find((p) => p.slug === slug);

  if (!pathology) {
    return { title: "Patologia não encontrada" };
  }

  return {
    title: `${pathology.title} em Ribeirão Preto`,
    description: `${pathology.summary} Diagnóstico criterioso e tratamento individualizado com ${DOCTOR_INFO.shortName} (${DOCTOR_INFO.crm}).`,
    alternates: {
      canonical: `/lesoes/${pathology.slug}/`,
    },
    openGraph: {
      title: `${pathology.title} | ${DOCTOR_INFO.shortName}`,
      description: pathology.summary,
      url: `${DOCTOR_INFO.siteUrl}/lesoes/${pathology.slug}/`,
      type: "article",
    },
  };
}

export default async function PathologyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pathology = PATHOLOGIES.find((p) => p.slug === slug);

  if (!pathology) {
    notFound();
  }

  const jsonLd = getPathologyJsonLd(pathology);
  const otherPathologies = PATHOLOGIES.filter((p) => p.slug !== pathology.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero Escuro */}
        <section className="bg-[#0b1d33] text-white pt-36 pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Início
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link
                    href="/lesoes/"
                    className="hover:text-white transition-colors"
                  >
                    Lesões
                  </Link>
                </li>
                <li>/</li>
                <li className="text-[#d7b686]">{pathology.shortTitle}</li>
              </ol>
            </nav>

            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                Patologia do Ombro{" "}
                {pathology.icd10 ? `• CID-10 ${pathology.icd10}` : ""}
              </span>
            </Reveal>

            <Reveal delay={0.15}>
              <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.12]">
                {pathology.title}
              </h1>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                {pathology.summary}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#d7b686]" strokeWidth={1.5} />
                  <span>
                    Revisão clínica: <strong className="text-white">{DOCTOR_INFO.name}</strong> ({DOCTOR_INFO.crm})
                  </span>
                </div>

                <a
                  href={DOCTOR_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1d33] hover:bg-[#faf9f6] transition-all"
                >
                  <span>Agendar Avaliação</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1d33]" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Sintomas e Causas */}
        <section className="py-16 sm:py-20 bg-[#faf9f6]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal delay={0.05}>
                <section className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/[0.05] p-7 h-full">
                  <h2 className="font-serif text-2xl text-[#0b1d33] font-normal mb-4">
                    Sintomas Mais Frequentes
                  </h2>
                  <ul className="space-y-3">
                    {pathology.symptoms.map((symptom) => (
                      <li
                        key={symptom}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#a67c46] shrink-0 mt-1"
                          strokeWidth={1.5}
                        />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={0.15}>
                <section className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/[0.05] p-7 h-full">
                  <h2 className="font-serif text-2xl text-[#0b1d33] font-normal mb-4">
                    Principais Causas
                  </h2>
                  <ul className="space-y-3">
                    {pathology.causes.map((cause) => (
                      <li
                        key={cause}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0f766e] shrink-0 mt-1"
                          strokeWidth={1.5}
                        />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </div>

            {/* Tratamento Conservador vs Cirúrgico */}
            <Reveal delay={0.1}>
              <section className="rounded-2xl bg-[#0b1d33] text-white p-8 sm:p-10 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                    Abordagem Terapêutica
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal mt-3">
                    Tratamento Conservador vs. Cirúrgico
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-6">
                    <h3 className="font-serif text-xl text-[#d7b686] font-normal mb-2">
                      Conduta Conservadora (Sem Cirurgia)
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {pathology.conservativeTreatment}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-6">
                    <h3 className="font-serif text-xl text-[#d7b686] font-normal mb-2">
                      Quando a Cirurgia é Indicada
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {pathology.surgicalTreatment}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-300 border-t border-white/10 pt-5">
                  <strong className="text-white">Recuperação:</strong>{" "}
                  {pathology.recoveryHighlight}
                </p>
              </section>
            </Reveal>

            {pathology.faqs.length > 0 && (
              <Reveal delay={0.1}>
                <section className="space-y-6">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#0b1d33] font-normal">
                    Dúvidas Frequentes sobre {pathology.shortTitle}
                  </h2>
                  <FaqAccordion items={pathology.faqs} />
                </section>
              </Reveal>
            )}

            <Reveal delay={0.1}>
              <section className="pt-8 border-t border-slate-200">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-serif text-2xl text-[#0b1d33] font-normal">
                    Outras Patologias do Ombro
                  </h2>
                  <Link
                    href="/lesoes/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0b1d33] hover:text-[#a67c46] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                    <span>Ver todas</span>
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {otherPathologies.slice(0, 3).map((item) => (
                    <Link
                      key={item.slug}
                      href={`/lesoes/${item.slug}/`}
                      className="rounded-xl bg-white ring-1 ring-[#0b1d33]/[0.05] p-5 hover:ring-[#a67c46]/40 transition-all flex items-center justify-between gap-3"
                    >
                      <span className="font-serif text-base text-[#0b1d33] font-normal">
                        {item.shortTitle}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#a67c46] shrink-0" strokeWidth={1.5} />
                    </Link>
                  ))}
                </div>
              </section>
            </Reveal>
          </div>
        </section>

        <BookingBanner />
      </main>

      <Footer />
    </>
  );
}
