import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  FileSearch,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingBanner } from "@/components/BookingBanner";
import { AnimatedOrthoPillars } from "@/components/AnimatedOrthoIcons";
import {
  AUTHORITY_PILLARS,
  CONSULTATION_STEPS,
  DOCTOR_INFO,
  HOME_FAQS,
  PATHOLOGIES,
} from "@/data/doctor";
import { getHomeJsonLd } from "@/lib/schema";
import { assetPath } from "@/lib/assets";

const STEP_ICONS = [Calendar, Stethoscope, FileSearch, HeartHandshake];

export default function HomePage() {
  const jsonLd = getHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. HERO FULL-BLEED COM IMAGEM GRANDE DE ORTOPEDIA */}
        <section className="relative min-h-[92dvh] flex items-end pb-14 pt-32 lg:pb-20 overflow-hidden bg-[#faf9f6]">
          <div className="absolute inset-0">
            <img
              src={assetPath("/images/hero-ortopedia-ombro.jpg")}
              alt="Atendimento ortopédico especializado em cirurgia do ombro — Dr. Humberto Vilela"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#faf9f6] via-[#faf9f6]/88 to-[#faf9f6]/15 lg:to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#faf9f6] via-[#faf9f6]/60 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7 space-y-6">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/90 backdrop-blur-md ring-1 ring-[#0b1d33]/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a67c46]" />
                    Ortopedia e Traumatologia • Ribeirão Preto
                  </span>
                </Reveal>

                <Reveal delay={0.15}>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.06] tracking-tight text-[#0b1d33] font-normal">
                    Precisão cirúrgica internacional e critério médico em
                    Ortopedia.
                  </h1>
                </Reveal>

                <Reveal delay={0.25}>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[54ch]">
                    Especialista em Ortopedia e Traumatologia com atuação em
                    Cirurgia do Ombro e Cotovelo, formação nos principais centros
                    da Europa e EUA, mestrado pela USP e mais de duas décadas de
                    experiência.
                  </p>
                </Reveal>

                <Reveal delay={0.35}>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={DOCTOR_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_32px_-10px_rgba(11,29,51,0.4)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#132a47] active:scale-[0.98]"
                    >
                      <span>Agendar Consulta</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                    </a>

                    <Link
                      href="/trajetoria/"
                      className="inline-flex items-center gap-2 rounded-lg bg-white/85 backdrop-blur-md ring-1 ring-[#0b1d33]/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1d33] hover:bg-white transition-all"
                    >
                      <span>Trajetória Internacional</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <Reveal delay={0.3} className="w-full max-w-sm">
                  <div className="rounded-2xl bg-white/92 backdrop-blur-xl p-6 shadow-[0_24px_50px_-16px_rgba(11,29,51,0.14)] ring-1 ring-[#0b1d33]/[0.06]">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#a67c46]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                        {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        SBOT • SBCOC
                      </span>
                    </div>

                    <p className="mt-3 font-serif text-base text-[#0b1d33] leading-relaxed italic">
                      “Saber quando operar, como operar e, principalmente,
                      quando não operar faz parte da verdadeira excelência
                      médica.”
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-[#0b1d33]">
                          {DOCTOR_INFO.shortName}
                        </p>
                        <p className="text-xs text-slate-500">
                          Clínica Vivant • Ribeirão Preto
                        </p>
                      </div>
                      <Link
                        href="/dr-humberto/"
                        className="w-8 h-8 rounded-lg bg-[#faf9f6] flex items-center justify-center text-[#0b1d33] hover:bg-[#0b1d33] hover:text-white transition-colors"
                        aria-label="Conhecer Dr. Humberto"
                      >
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FILOSOFIA & NÚMEROS */}
        <section className="py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-6 space-y-3">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    Nossa Filosofia
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-[#0b1d33] font-normal">
                    Uma boa cirurgia começa muito antes do centro cirúrgico.
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.2} className="lg:col-span-6">
                <p className="text-base text-slate-600 leading-relaxed">
                  Nem todo paciente com uma alteração na ressonância magnética
                  precisa operar. Nosso compromisso é evitar tratamentos
                  desnecessários e construir, junto com você, a conduta mais
                  segura e eficaz — priorizando a reabilitação sempre que
                  possível.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#0b1d33] group">
                  <img
                    src={assetPath("/images/clinica-vivant-ribeirao.jpg")}
                    alt="Consultório Clínica Vivant em Ribeirão Preto"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d33]/85 via-[#0b1d33]/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-7 sm:p-8 text-white">
                    <p className="font-serif text-2xl sm:text-3xl font-normal">
                      Diagnóstico preciso, conduta serena
                    </p>
                    <p className="mt-2 text-sm text-slate-200 max-w-md">
                      Exame físico minucioso aliado à leitura cuidadosa das suas
                      imagens — tratando o paciente, não apenas o laudo.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="lg:col-span-5">
                <div className="rounded-2xl bg-white p-7 sm:p-8 h-full flex flex-col justify-between ring-1 ring-[#0b1d33]/[0.05]">
                  <div className="rounded-xl overflow-hidden aspect-[16/9] bg-[#faf9f6] mb-6">
                    <img
                      src={assetPath("/images/ombro-anatomia-editorial.jpg")}
                      alt="Ilustração anatômica da articulação do ombro"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <dl className="grid grid-cols-2 gap-6 pt-2">
                    {AUTHORITY_PILLARS.map((pillar) => (
                      <div key={pillar.metric}>
                        <dt className="font-serif text-2xl text-[#0b1d33] font-normal">
                          {pillar.metric}
                        </dt>
                        <dd className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {pillar.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. SUA CONSULTA EM 4 PASSOS CLAROS */}
        <section className="py-24 sm:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl space-y-3">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    Jornada do Paciente
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-[#0b1d33] font-normal">
                    Sua consulta em quatro passos claros
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.2}>
                <p className="text-sm sm:text-base text-slate-500 max-w-xs">
                  Atendimento transparente e sem pressa para que você saiba
                  exatamente o próximo passo.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CONSULTATION_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <Reveal key={item.step} delay={idx * 0.1}>
                    <div className="rounded-2xl bg-white p-7 h-full ring-1 ring-[#0b1d33]/[0.05] shadow-[0_10px_30px_-15px_rgba(11,29,51,0.06)] hover:shadow-[0_20px_40px_-15px_rgba(11,29,51,0.1)] transition-shadow duration-500">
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

        {/* 4. ESPECIALIDADES DO OMBRO (FAIXA AZUL-MARINHO) */}
        <section className="py-24 sm:py-32 bg-[#0b1d33] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl space-y-3">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                    Ortopedia Especializada
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] font-normal">
                    Diagnóstico e tratamento das principais lesões ortopédicas
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.2}>
                <Link
                  href="/lesoes/"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#d7b686] hover:text-white transition-colors"
                >
                  <span>Ver todas as 7 patologias e técnicas</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>

            <AnimatedOrthoPillars />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PATHOLOGIES.slice(0, 6).map((pathology, idx) => (
                <Reveal key={pathology.slug} delay={idx * 0.08}>
                  <Link
                    href={`/lesoes/${pathology.slug}/`}
                    className="group rounded-2xl bg-[#faf9f6] text-[#0b1d33] p-7 h-full flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#a67c46] font-semibold mb-4">
                        <span>0{idx + 1}</span>
                        {pathology.icd10 && (
                          <span className="text-slate-400 font-normal">
                            CID {pathology.icd10}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug">
                        {pathology.title}
                      </h3>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {pathology.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2.5 rounded-lg bg-[#0b1d33] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white group-hover:bg-[#132a47] transition-colors">
                        <span>Ver detalhes</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TRAJETÓRIA INTERNACIONAL & FAQ */}
        <section className="py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
            <Reveal>
              <div className="rounded-2xl bg-white p-8 sm:p-12 ring-1 ring-[#0b1d33]/[0.05] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    7 Países • 2003 – 2025
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal leading-tight">
                    Formação nos maiores centros do mundo — aplicada em Ribeirão
                    Preto.
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                    Fellowships em Lyon (França) com o Dr. Gilles Walch,
                    Califórnia e Alabama (EUA), Alemanha e Áustria (Bolsa DVSE),
                    Chile, Portugal e Espanha.
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link
                    href="/trajetoria/"
                    className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#132a47] transition-all"
                  >
                    <span>Explorar Trajetória</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                    FAQ
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal leading-tight">
                    Dúvidas frequentes dos pacientes
                  </h2>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Esclarecimentos essenciais antes da sua consulta presencial
                    na Clínica Vivant.
                  </p>
                </Reveal>
                <Reveal delay={0.25}>
                  <div className="pt-2">
                    <Link
                      href="/contato/"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#0b1d33] hover:text-[#a67c46] transition-colors"
                    >
                      <span>Ver endereço e horários</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.15} className="lg:col-span-7">
                <FaqAccordion items={HOME_FAQS} />
              </Reveal>
            </div>
          </div>
        </section>

        <BookingBanner />
      </main>

      <Footer />
    </>
  );
}
