import type { Metadata } from "next";
import { Calendar, FileSearch, HeartHandshake, Stethoscope } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { BookingBanner } from "@/components/BookingBanner";
import { CONSULTATION_STEPS, DOCTOR_INFO, HOME_FAQS } from "@/data/doctor";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Como Funciona Sua Consulta e Perguntas Frequentes",
  description:
    "Saiba como funciona a avaliação ortopédica do ombro com o Dr. Humberto Vilela em Ribeirão Preto, o que levar na consulta e respostas às dúvidas mais comuns.",
  alternates: { canonical: "/consulta/" },
};

const STEP_ICONS = [Calendar, Stethoscope, FileSearch, HeartHandshake];

export default function ConsultaPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero Escuro */}
        <section className="bg-[#0b1d33] text-white pt-40 pb-20 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                Jornada do Paciente
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.1] max-w-2xl">
                Como funciona sua consulta
              </h1>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Um atendimento estruturado, sem pressa e transparente, para que
                você compreenda seu diagnóstico e participe de cada decisão.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 4 Passos em Cards Suaves */}
        <section className="py-20 sm:py-24 bg-[#faf9f6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CONSULTATION_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <Reveal key={item.step} delay={idx * 0.1}>
                    <div className="rounded-2xl bg-white p-7 h-full ring-1 ring-[#0b1d33]/[0.05]">
                      <div className="w-11 h-11 rounded-[10px] bg-[#f4f6f9] flex items-center justify-center text-[#0b1d33] mb-6">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <h2 className="font-serif text-xl text-[#0b1d33] font-normal">
                        {item.title}
                      </h2>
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

        {/* Ambiente de Atendimento — Fotos Reais da Clínica Vivant */}
        <section className="py-16 sm:py-20 bg-[#faf9f6] border-t border-[#0b1d33]/[0.06]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                Clínica Vivant • 19º Andar
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#0b1d33] font-normal">
                Ambiente acolhedor e reservado para sua consulta
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  src: "/images/bg-dr-humberto.webp",
                  alt: "Recepção da Clínica Vivant em Ribeirão Preto",
                  caption: "Recepção Clínica Vivant",
                },
                {
                  src: "/images/clinica-sala-espera.webp",
                  alt: "Sala de espera confortável para pacientes",
                  caption: "Sala de Espera",
                },
                {
                  src: "/images/clinica-lounge.webp",
                  alt: "Lounge de atendimento da Clínica Vivant",
                  caption: "Lounge de Atendimento",
                },
              ].map((photo, idx) => (
                <Reveal key={photo.src} delay={idx * 0.08}>
                  <figure className="group rounded-2xl bg-white p-2 ring-1 ring-[#0b1d33]/[0.06] overflow-hidden">
                    <div className="overflow-hidden rounded-xl aspect-[4/3]">
                      <img
                        src={assetPath(photo.src)}
                        alt={photo.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="px-2 py-2.5 text-xs font-medium text-slate-600">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                  Tira-Dúvidas
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal">
                  Perguntas Frequentes
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Esclarecimentos essenciais antes da sua primeira consulta.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="pt-2">
                  <a
                    href={DOCTOR_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#132a47] transition-all"
                  >
                    <span>Agendar Consulta</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                  </a>
                </div>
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
