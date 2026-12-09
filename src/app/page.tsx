import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  FileSearch,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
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
        {/* 1. HERO FULL-BLEED — AZUL, DOURADO E BRANCO */}
        <section className="relative min-h-[94dvh] flex items-center pt-24 pb-10 lg:pt-28 lg:pb-12 overflow-hidden bg-[#0b1d33] text-white">
          <div className="absolute inset-0">
            <img
              src={assetPath("/images/bg-dr-humberto.webp")}
              alt="Recepção da Clínica Vivant em Ribeirão Preto — Dr. Humberto Vilela"
              className="w-full h-full object-cover object-center opacity-35"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(105deg,rgba(11,29,51,0.97)_0%,rgba(11,29,51,0.90)_40%,rgba(11,29,51,0.52)_72%,rgba(11,29,51,0.22)_100%)]"
              aria-hidden="true"
            />
            <div
              className="absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-[#d7b686]/12 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b1d33] via-[#0b1d33]/65 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Coluna Esquerda: Autoridade, Título, CTAs e Números */}
              <div className="lg:col-span-7 relative z-20 space-y-6">
                <Reveal delay={0.05}>
                  <span className="inline-flex items-center gap-2.5 rounded-full bg-[#d7b686]/12 border border-[#d7b686]/30 px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#d7b686] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686] animate-pulse" />
                    Referência em Ombro &amp; Cotovelo • Ribeirão Preto
                  </span>
                </Reveal>

                <Reveal delay={0.12}>
                  <h1 className="font-serif tracking-tight">
                    <span className="block font-sans text-base sm:text-lg font-medium text-slate-300/80 mb-1.5">
                      Dr.
                    </span>
                    <span className="block text-[2.45rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.95rem] leading-[1.02] whitespace-nowrap">
                      <span className="font-normal text-white">Humberto </span>
                      <span className="font-bold bg-gradient-to-r from-white via-[#d7b686] to-[#a67c46] bg-clip-text text-transparent">
                        Vilela
                      </span>
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={0.18}>
                  <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-slate-300 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span>Ortopedia</span>
                    <span className="text-[#d7b686]">•</span>
                    <span>Traumatologia</span>
                    <span className="text-[#d7b686]">•</span>
                    <span>Especialista em Cirurgia do Ombro e Cotovelo</span>
                  </p>
                </Reveal>

                <Reveal delay={0.24}>
                  <p className="text-sm sm:text-base text-slate-200/85 leading-relaxed max-w-[52ch]">
                    Especialista em Ortopedia e Traumatologia e em Cirurgia do
                    Ombro e Cotovelo, com Especialização pela Escola Paulista de
                    Medicina (EPM/UNIFESP), Mestrado pela USP, fellowships e
                    pesquisa na Europa e EUA e mais de duas décadas de
                    experiência.
                  </p>
                </Reveal>

                <Reveal delay={0.28}>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400 font-semibold">
                    {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe} •{" "}
                    {DOCTOR_INFO.sbcocCommission}
                  </p>
                </Reveal>

                <Reveal delay={0.32}>
                  <div className="pt-1 flex flex-wrap items-center gap-4">
                    <a
                      href={DOCTOR_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-[#d7b686] hover:bg-[#c8a36e] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#0b1d33] shadow-[0_16px_36px_-10px_rgba(215,182,134,0.5)] transition-all duration-300 active:scale-[0.98]"
                    >
                      <span>Agende sua Consulta</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0b1d33]" />
                    </a>

                    <Link
                      href="/trajetoria/"
                      className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] hover:bg-white/[0.15] backdrop-blur-md border border-white/20 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300"
                    >
                      <span>Saiba mais</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                </Reveal>

                <Reveal delay={0.38}>
                  <div className="mt-4 pt-6 border-t border-white/10 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-start gap-x-5 lg:gap-x-6 gap-y-5 max-w-2xl">
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl xl:text-4xl font-normal text-[#d7b686] leading-none">
                        <CountUp target={20} prefix="+" durationMs={1500} />
                      </p>
                      <p className="mt-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300/80">
                        Anos de Exp.
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-[#d7b686]/25 sm:pl-5 lg:pl-6">
                      <p className="font-serif text-2xl sm:text-3xl xl:text-4xl font-normal text-[#d7b686] leading-none">
                        <CountUp target={5} durationMs={1100} />
                      </p>
                      <p className="mt-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300/80">
                        Países de Formação
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-[#d7b686]/25 sm:pl-5 lg:pl-6">
                      <p className="font-serif text-2xl sm:text-3xl xl:text-4xl font-normal text-[#d7b686] leading-none">
                        USP
                      </p>
                      <p className="mt-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300/80">
                        Mestrado
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-[#d7b686]/25 sm:pl-5 lg:pl-6">
                      <p className="font-serif text-2xl sm:text-3xl xl:text-4xl font-normal text-[#d7b686] leading-none whitespace-nowrap">
                        EPM – UNIFESP
                      </p>
                      <p className="mt-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300/80 max-w-[20ch]">
                        Especialização em Cirurgia do Ombro e Cotovelo
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Coluna Direita (Mobile/Tablet): Retrato grande empilhado com mesmas informações */}
              <div className="lg:hidden relative flex flex-col items-center justify-end">
                <Reveal delay={0.2} className="relative w-full flex justify-center">
                  <div className="relative w-80 sm:w-[400px] pointer-events-none select-none">
                    <div
                      className="absolute inset-x-8 top-10 bottom-4 rounded-full bg-[#d7b686]/15 blur-3xl"
                      aria-hidden="true"
                    />
                    <img
                      src={assetPath("/images/dr-humberto-cutout.webp")}
                      alt={`${DOCTOR_INFO.name} — ${DOCTOR_INFO.specialty}`}
                      className="relative z-10 w-full h-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)] animate-float-portrait"
                    />

                    {/* Card flutuante superior (Mobile) */}
                    <div className="flex items-center gap-2.5 absolute left-0 sm:-left-4 top-[50%] z-20 rounded-xl bg-[#0b1d33]/80 backdrop-blur-xl border border-white/15 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] animate-float-card">
                      <span className="w-7 h-7 rounded-lg bg-[#d7b686]/15 border border-[#d7b686]/30 flex items-center justify-center text-[#d7b686] shrink-0">
                        <Globe2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <p className="text-[9px] text-slate-300 leading-tight">
                          Formação
                        </p>
                        <p className="text-[11px] font-semibold text-white leading-tight mt-0.5">
                          EUA &amp; Europa
                        </p>
                      </div>
                    </div>

                    {/* Card flutuante inferior (Mobile) */}
                    <div className="flex items-center gap-2.5 absolute right-0 sm:-right-4 top-[66%] z-20 rounded-xl bg-[#0b1d33]/80 backdrop-blur-xl border border-white/15 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] animate-float-card-delayed">
                      <span className="w-7 h-7 rounded-lg bg-[#d7b686]/15 border border-[#d7b686]/30 flex items-center justify-center text-[#d7b686] shrink-0">
                        <Award className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <p className="text-[9px] text-slate-300 leading-tight">
                          Prêmio SLAHOC
                        </p>
                        <p className="text-[11px] font-semibold text-white leading-tight mt-0.5">
                          Pesquisa Internacional
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-3 inset-x-0 z-20 flex justify-center px-2 animate-float-pill">
                    <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full bg-[#061222]/90 backdrop-blur-md border border-white/15 px-3.5 py-2 shadow-lg text-center">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#d7b686] shrink-0"
                        strokeWidth={1.7}
                      />
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#d7b686]">
                        {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe}
                      </span>
                      <span className="text-[10px] text-slate-300">
                        {DOCTOR_INFO.societies}
                      </span>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          {/* Retrato Desktop em escala máxima ocupando toda a altura da dobra */}
          <div className="hidden lg:flex pointer-events-none select-none absolute bottom-0 right-0 xl:right-[3%] z-10 h-[84dvh] xl:h-[88dvh] items-end justify-end">
            <div className="relative h-full flex items-end">
              <div
                className="absolute inset-x-12 top-16 bottom-6 rounded-full bg-[#d7b686]/15 blur-3xl"
                aria-hidden="true"
              />
              <img
                src={assetPath("/images/dr-humberto-cutout.webp")}
                alt={`${DOCTOR_INFO.name} — ${DOCTOR_INFO.specialty}`}
                className="relative z-10 h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_54px_rgba(0,0,0,0.55)] animate-float-portrait"
              />

              {/* Card flutuante superior */}
              <div className="flex items-center gap-3 absolute left-[4%] xl:left-[2%] top-[48%] z-20 rounded-xl bg-[#0b1d33]/75 backdrop-blur-xl border border-white/15 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] animate-float-card">
                <span className="w-8 h-8 rounded-lg bg-[#d7b686]/15 border border-[#d7b686]/30 flex items-center justify-center text-[#d7b686]">
                  <Globe2 className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] text-slate-300 leading-tight">
                    Formação
                  </p>
                  <p className="text-xs font-semibold text-white leading-tight mt-0.5">
                    EUA &amp; Europa
                  </p>
                </div>
              </div>

              {/* Card flutuante inferior */}
              <div className="flex items-center gap-3 absolute right-6 xl:right-8 top-[64%] z-20 rounded-xl bg-[#0b1d33]/75 backdrop-blur-xl border border-white/15 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] animate-float-card-delayed">
                <span className="w-8 h-8 rounded-lg bg-[#d7b686]/15 border border-[#d7b686]/30 flex items-center justify-center text-[#d7b686]">
                  <Award className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] text-slate-300 leading-tight">
                    Prêmio SLAHOC
                  </p>
                  <p className="text-xs font-semibold text-white leading-tight mt-0.5">
                    Pesquisa Internacional
                  </p>
                </div>
              </div>

              {/* Pill inferior de CRM e Sociedades */}
              <div className="absolute bottom-6 right-6 xl:right-8 z-20 animate-float-pill">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-[#061222]/88 backdrop-blur-md border border-white/15 px-4 py-2 shadow-lg">
                  <ShieldCheck
                    className="w-3.5 h-3.5 text-[#d7b686] shrink-0"
                    strokeWidth={1.7}
                  />
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#d7b686]">
                    {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe}
                  </span>
                  <span className="text-[10px] text-slate-300">
                    {DOCTOR_INFO.societies}
                  </span>
                </div>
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
                <div className="rounded-2xl overflow-hidden bg-[#0b1d33] h-full flex flex-col justify-between ring-1 ring-[#0b1d33]/10">
                  <div className="relative aspect-video w-full bg-black">
                    <video
                      src={assetPath("/videos/dr-humberto-ortopedista.mp4")}
                      poster={assetPath("/images/video-capa-dr-humberto.jpg")}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    >
                      Seu navegador não suporta a reprodução de vídeo.
                    </video>
                  </div>
                  <div className="p-7 sm:p-8 text-white">
                    <p className="font-serif text-2xl sm:text-3xl font-normal">
                      Diagnóstico preciso, conduta serena
                    </p>
                    <p className="mt-2 text-sm text-slate-300 max-w-xl leading-relaxed">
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
                    5 Países • 2003 – 2025
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal leading-tight">
                    Formação nos maiores centros do mundo — aplicada em Ribeirão
                    Preto.
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                    Chile (Hospital del Trabajador), Califórnia (fellowship no
                    Tri-City Hospital com o Dr. James Esch e imersão
                    artroscópica em observership no SCOI — Southern California
                    Orthopedic Institute), New Jersey (Princeton University —
                    EUA), fellowship em Lyon (França) com o Dr. Gilles Walch,
                    Alemanha e Áustria (Bolsa DVSE) e atuação profissional em
                    Portugal.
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
