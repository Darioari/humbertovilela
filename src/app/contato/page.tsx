import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { DOCTOR_INFO } from "@/data/doctor";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Contato e Localização em Ribeirão Preto",
  description:
    "Consultório do Dr. Humberto Vilela na Clínica Vivant (Edifício Le Monde Avenue), Jardim Botânico, Ribeirão Preto - SP. Agendamento via WhatsApp (16) 99742-1502.",
  alternates: { canonical: "/contato/" },
};

export default function ContatoPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#0b1d33] text-white pt-40 pb-20 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                Contato &amp; Localização
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.1] max-w-2xl">
                Consultório em Ribeirão Preto
              </h1>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Agende sua avaliação presencial com nossa equipe pelo WhatsApp
                ou telefone.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-20 sm:py-24 bg-[#faf9f6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/[0.05] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                  <div className="space-y-6 text-sm sm:text-base">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-[10px] bg-[#f4f6f9] flex items-center justify-center text-[#a67c46] shrink-0">
                        <MapPin className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-serif text-xl text-[#0b1d33]">
                          {DOCTOR_INFO.clinicName}
                        </p>
                        <p className="text-slate-600 mt-1 leading-relaxed">
                          {DOCTOR_INFO.addressStreet}
                          <br />
                          {DOCTOR_INFO.addressNeighborhood} •{" "}
                          {DOCTOR_INFO.addressCep}
                        </p>
                        <a
                          href={DOCTOR_INFO.mapsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f766e] hover:underline mt-2"
                        >
                          <span>Abrir no Google Maps</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                      <div className="w-10 h-10 rounded-[10px] bg-[#f4f6f9] flex items-center justify-center text-[#a67c46] shrink-0">
                        <Clock className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-medium text-[#0b1d33]">
                          Horário de Atendimento
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          {DOCTOR_INFO.hours}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                      <div className="w-10 h-10 rounded-[10px] bg-[#f4f6f9] flex items-center justify-center text-[#a67c46] shrink-0">
                        <Phone className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-medium text-[#0b1d33]">
                          Telefone &amp; WhatsApp
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          Fixo:{" "}
                          <a
                            href={DOCTOR_INFO.phoneHref}
                            className="hover:underline"
                          >
                            {DOCTOR_INFO.phoneDisplay}
                          </a>
                          <br />
                          WhatsApp:{" "}
                          <a
                            href={DOCTOR_INFO.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0f766e] font-medium hover:underline"
                          >
                            {DOCTOR_INFO.whatsappDisplay}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                      <div className="w-10 h-10 rounded-[10px] bg-[#f4f6f9] flex items-center justify-center text-[#a67c46] shrink-0">
                        <ExternalLink className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-medium text-[#0b1d33]">
                          Redes Sociais
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm">
                          <a
                            href={DOCTOR_INFO.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1.5 text-xs font-medium text-[#0b1d33] hover:bg-[#0b1d33] hover:text-white transition-colors"
                          >
                            <span>Instagram ({DOCTOR_INFO.instagramHandle})</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={DOCTOR_INFO.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1.5 text-xs font-medium text-[#0b1d33] hover:bg-[#0b1d33] hover:text-white transition-colors"
                          >
                            <span>Facebook</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <a
                      href={DOCTOR_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#132a47] transition-all"
                    >
                      <span>Agendar via WhatsApp</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 min-h-[380px] bg-slate-100">
                  <iframe
                    title="Localização do Consultório Dr. Humberto Vilela"
                    src={DOCTOR_INFO.mapsEmbedUrl}
                    className="w-full h-full min-h-[380px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal delay={0.1}>
                <figure className="rounded-2xl bg-white p-2.5 ring-1 ring-[#0b1d33]/[0.05] overflow-hidden">
                  <div className="overflow-hidden rounded-xl aspect-[16/10]">
                    <img
                      src={assetPath("/images/clinica-fachada-lemonde.webp")}
                      alt="Fachada do Edifício Le Monde Avenue em Ribeirão Preto"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="px-2 pt-3 pb-1 text-xs text-slate-600">
                    <strong className="text-[#0b1d33]">
                      Edifício Le Monde Avenue
                    </strong>{" "}
                    — Rua Paschoal Bardaro, 1075, Jardim Botânico
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.18}>
                <figure className="rounded-2xl bg-white p-2.5 ring-1 ring-[#0b1d33]/[0.05] overflow-hidden">
                  <div className="overflow-hidden rounded-xl aspect-[16/10]">
                    <img
                      src={assetPath("/images/clinica-sala-espera.webp")}
                      alt="Sala de espera da Clínica Vivant no 19º andar"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="px-2 pt-3 pb-1 text-xs text-slate-600">
                    <strong className="text-[#0b1d33]">
                      Clínica Vivant (19º andar)
                    </strong>{" "}
                    — Recepção e sala de espera reservada
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
