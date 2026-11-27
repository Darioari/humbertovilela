import { Reveal } from "@/components/Reveal";
import { DOCTOR_INFO } from "@/data/doctor";
import { assetPath } from "@/lib/assets";

export function BookingBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0b1d33] text-white py-24 sm:py-28">
      <img
        src={assetPath("/images/clinica-vivant-ribeirao.jpg")}
        alt="Clínica Vivant — Consultório em Ribeirão Preto"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1d33] via-[#0b1d33]/88 to-[#0b1d33]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-6">
          <Reveal delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
              Agende Sua Avaliação
            </span>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.1]">
              Dê o primeiro passo para recuperar o movimento sem dor.
            </h2>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Atendimento presencial na Clínica Vivant, Jardim Botânico —
              Ribeirão Preto. Agende diretamente com nossa equipe.
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={DOCTOR_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1d33] hover:bg-[#faf9f6] transition-all active:scale-[0.98]"
              >
                <span>Agendar Consulta</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0b1d33]" />
              </a>

              <a
                href={DOCTOR_INFO.phoneHref}
                className="inline-flex items-center gap-3 rounded-lg bg-white/10 ring-1 ring-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/15 transition-all"
              >
                <span>Ligar {DOCTOR_INFO.phoneDisplay}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
