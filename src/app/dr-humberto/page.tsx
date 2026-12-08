import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, GraduationCap, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DoctorPortraitCard } from "@/components/DoctorPortraitCard";
import { Reveal } from "@/components/Reveal";
import { BookingBanner } from "@/components/BookingBanner";
import { assetPath } from "@/lib/assets";
import {
  DOCTOR_INFO,
  PHILOSOPHY_PILLARS,
  SCIENTIFIC_PUBLICATIONS,
} from "@/data/doctor";

export const metadata: Metadata = {
  title: "Dr. Humberto Vilela — Formação e Filosofia Médica",
  description:
    "Conheça a formação acadêmica (FAMERP, UFTM, EPM/UNIFESP, USP Ribeirão Preto) e a filosofia conservadora e criteriosa do Dr. Humberto Vilela de Castro e Silva.",
  alternates: { canonical: "/dr-humberto/" },
};

const BRAZIL_TRAINING = [
  {
    stage: "Graduação em Medicina",
    institution: "FAMERP — Faculdade de Medicina de São José do Rio Preto",
  },
  {
    stage: "Residência em Ortopedia e Traumatologia",
    institution: "UFTM — Universidade Federal do Triângulo Mineiro (Uberaba)",
  },
  {
    stage: "Especialização em Cirurgia do Ombro e Cotovelo",
    institution:
      "Escola Paulista de Medicina (EPM/UNIFESP, ano 2000) — Drs. Eduardo Carrera e Marcelo Matsumoto",
  },
  {
    stage: "Complementação em Cirurgia do Ombro",
    institution: "Hospital Ortopédico (Belo Horizonte) — Dr. Glaydson Godinho",
  },
  {
    stage: "Mestrado Acadêmico",
    institution: "USP — Universidade de São Paulo (Campus Ribeirão Preto)",
  },
];

export default function DrHumbertoPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Hero Escuro */}
        <section className="relative bg-[#0b1d33] text-white pt-40 pb-20 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                Perfil Médico &amp; Conduta
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.1] max-w-3xl">
                {DOCTOR_INFO.name}
              </h1>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe} • {DOCTOR_INFO.societies}{" "}
                • {DOCTOR_INFO.sbcocCommission}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Perfil & Portrait */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                  Experiência Clínica
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal leading-[1.15]">
                  Mais de duas décadas dedicadas à Ortopedia em Ribeirão Preto.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Especialista em Ortopedia e Traumatologia e em Cirurgia do
                  Ombro e Cotovelo, sua prática une o rigor acadêmico da Escola
                  Paulista de Medicina (EPM/UNIFESP) e do Mestrado pela USP à
                  atuação assistencial e científica na Europa (Portugal,
                  Espanha, França, Alemanha e Áustria) e a fellowships,
                  observerships e pesquisa nos Estados Unidos e Chile.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#0b1d33]">
                  <ShieldCheck className="w-4 h-4 text-[#a67c46]" strokeWidth={1.5} />
                  <span>{DOCTOR_INFO.crm}</span>
                  <span className="text-slate-300">•</span>
                  <span>{DOCTOR_INFO.rqe}</span>
                  <span className="text-slate-300">•</span>
                  <span>{DOCTOR_INFO.societies}</span>
                  <span className="text-slate-300">•</span>
                  <span>{DOCTOR_INFO.sbcocCommission}</span>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={DOCTOR_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#132a47] transition-all"
                  >
                    <span>Agendar Consulta</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                  </a>
                  <Link
                    href="/trajetoria/"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1d33] hover:bg-white transition-all"
                  >
                    <span>Trajetória Internacional</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:col-span-5">
              <DoctorPortraitCard />
            </Reveal>
          </div>
        </section>

        {/* Filosofia */}
        <section className="py-20 sm:py-24 bg-[#faf9f6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                  Posicionamento Ético
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal leading-[1.15]">
                  Uma boa cirurgia começa muito antes do centro cirúrgico.
                </h2>
              </Reveal>
              <Reveal delay={0.25}>
                <blockquote className="font-serif text-lg text-slate-700 leading-relaxed italic pt-2">
                  “Com o amadurecimento profissional, compreendemos que nem todo
                  paciente com uma alteração na ressonância magnética precisa
                  operar. A técnica cirúrgica é fundamental, mas saber quando
                  operar, como operar e, principalmente, quando não operar faz
                  parte da verdadeira excelência médica.”
                </blockquote>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {PHILOSOPHY_PILLARS.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 0.1}>
                  <div className="rounded-2xl bg-white p-7 ring-1 ring-[#0b1d33]/[0.05]">
                    <span className="font-serif text-sm text-[#a67c46]">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-xl text-[#0b1d33] mt-1">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Formação Base no Brasil + Ensino */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold mb-3">
                  Base Acadêmica no Brasil
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-serif text-3xl text-[#0b1d33] font-normal mb-8">
                  Formação em instituições de referência nacional
                </h2>
              </Reveal>
              <dl className="divide-y divide-[#0b1d33]/10 border-t border-b border-[#0b1d33]/10">
                {BRAZIL_TRAINING.map((item, idx) => (
                  <Reveal key={item.stage} delay={idx * 0.06}>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 text-xs uppercase tracking-wider font-semibold text-[#a67c46] pt-0.5">
                        {item.stage}
                      </dt>
                      <dd className="sm:col-span-7 text-sm sm:text-base text-[#0b1d33]">
                        {item.institution}
                      </dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>

            <Reveal delay={0.15} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#faf9f6] p-8 h-full flex flex-col justify-between ring-1 ring-[#0b1d33]/[0.05]">
                <div>
                  <div className="w-11 h-11 rounded-[10px] bg-white flex items-center justify-center text-[#a67c46] mb-5">
                    <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    Ensino e Troca Científica
                  </p>
                  <h3 className="font-serif text-2xl text-[#0b1d33] mt-2">
                    Observership &amp; Residência Médica
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    O Dr. Humberto coordena programa de{" "}
                    <strong>observership</strong> recebendo cirurgiões já
                    formados do Brasil e do exterior, além de apoiar a formação
                    de residentes de ortopedia da região.
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-200/80">
                  <Link
                    href="/trajetoria/"
                    className="inline-flex items-center gap-2.5 rounded-lg bg-[#0b1d33] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#132a47] transition-colors"
                  >
                    <span>Ver Fellowships</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Publicações Científicas */}
        <section id="publicacoes" className="py-20 sm:py-24 bg-[#faf9f6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold mb-3">
                  Produção Acadêmica
                </span>
              </Reveal>
              <Reveal delay={0.12}>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal">
                  Publicações Científicas
                </h2>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Artigos publicados em periódicos internacionais de ortopedia e
                  cirurgia do ombro, disponíveis na íntegra em PDF.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SCIENTIFIC_PUBLICATIONS.map((pub, idx) => (
                <Reveal key={pub.id} delay={idx * 0.08}>
                  <article className="h-full rounded-2xl bg-white p-7 ring-1 ring-[#0b1d33]/[0.06] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#a67c46]">
                        <FileText className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                        <span>{pub.year}</span>
                        <span className="text-slate-300">•</span>
                        <span className="truncate">{pub.journal}</span>
                      </div>
                      <h3 className="font-serif text-xl text-[#0b1d33] mt-3 leading-snug">
                        {pub.title}
                      </h3>
                      <p className="mt-2.5 text-xs font-medium text-slate-500">
                        {pub.authors}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {pub.affiliation}
                      </p>
                      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                        {pub.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <a
                        href={assetPath(pub.pdfPath)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0b1d33] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#132a47] transition-colors"
                      >
                        <span>Ler Artigo Completo (PDF)</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <BookingBanner />
      </main>

      <Footer />
    </>
  );
}
