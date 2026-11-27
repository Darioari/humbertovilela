import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckCircle2, FileSearch, HeartHandshake, Stethoscope } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingBanner } from "@/components/BookingBanner";
import {
  CONSULTATION_STEPS,
  HOME_FAQS,
  PATHOLOGIES,
  TECHNICAL_PROCEDURES,
} from "@/data/doctor";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Lesões e Tratamentos do Ombro",
  description:
    "Guia completo das principais patologias do ombro tratadas pelo Dr. Humberto Vilela em Ribeirão Preto: manguito rotador, luxação, Latarjet, prótese, tendinite e capsulite.",
  alternates: { canonical: "/lesoes/" },
};

const STEP_ICONS = [Calendar, Stethoscope, FileSearch, HeartHandshake];

export default function LesoesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* A. Hero Banner Escuro (Estilo Medora /services) */}
        <section className="relative bg-[#0b1d33] text-white pt-40 pb-20 sm:pb-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#0b1d33] via-[#132a47] to-[#0b1d33]"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                Lesões e Tratamentos
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.1] max-w-2xl">
                Cuidado especializado para cada necessidade do ombro.
              </h1>
            </Reveal>
          </div>
        </section>

        {/* B. Grid de Patologias (Estilo Medora /services: outer frame suave + imagem/ilustração + caixa branca + botão rounded-lg) */}
        <section className="py-20 sm:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-3">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    Patologias
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal">
                    Encontre o tratamento certo
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.2} className="lg:col-span-6">
                <p className="text-base text-slate-600 leading-relaxed">
                  Entenda os sintomas, as causas e quando priorizar a
                  reabilitação conservadora ou a cirurgia minimamente invasiva.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PATHOLOGIES.map((pathology, idx) => (
                <Reveal key={pathology.slug} delay={idx * 0.07}>
                  <article className="rounded-3xl bg-[#faf9f6] p-3 h-full flex flex-col ring-1 ring-[#0b1d33]/[0.05]">
                    <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-white mb-3 relative">
                      <img
                        src={assetPath("/images/ombro-anatomia-editorial.jpg")}
                        alt={pathology.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-[6px] bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-[#0b1d33]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white p-6 flex-1 flex flex-col justify-between text-center">
                      <div>
                        <h3 className="font-serif text-xl text-[#0b1d33] font-normal leading-snug">
                          {pathology.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {pathology.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex justify-center">
                        <Link
                          href={`/lesoes/${pathology.slug}/`}
                          className="inline-flex items-center gap-2.5 rounded-lg bg-[#0b1d33] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#132a47] transition-colors"
                        >
                          <span>Ver Detalhes</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Procedimentos Técnicos */}
            <Reveal delay={0.1}>
              <div className="rounded-2xl bg-[#0b1d33] text-white p-8 sm:p-10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                  Técnicas &amp; Procedimentos
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal mt-2 mb-6">
                  Abordagens cirúrgicas e conservadoras
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TECHNICAL_PROCEDURES.map((proc) => (
                    <div
                      key={proc}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#d7b686] shrink-0 mt-1"
                        strokeWidth={1.5}
                      />
                      <span>{proc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* C. Como Funciona (4 Passos) */}
        <section className="py-20 sm:py-24 bg-[#faf9f6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    Como Funciona
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal">
                    Sua consulta em quatro passos claros
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.2}>
                <p className="text-sm sm:text-base text-slate-500 max-w-xs">
                  Atendimento transparente para que você saiba exatamente o que
                  vem a seguir.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CONSULTATION_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <Reveal key={item.step} delay={idx * 0.1}>
                    <div className="rounded-2xl bg-white p-7 h-full ring-1 ring-[#0b1d33]/[0.05]">
                      <div className="w-11 h-11 rounded-[10px] bg-[#f4f6f9] flex items-center justify-center text-[#0b1d33] mb-6">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-serif text-xl text-[#0b1d33] font-normal">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* D. FAQ */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                  FAQ
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal">
                  Dúvidas antes da consulta
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Respostas diretas às perguntas mais comuns dos pacientes.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="lg:col-span-7">
              <FaqAccordion items={HOME_FAQS} />
            </Reveal>
          </div>
        </section>

        <BookingBanner />
      </main>

      <Footer />
    </>
  );
}
