import Link from "next/link";
import { DOCTOR_INFO, PATHOLOGIES } from "@/data/doctor";

export function Footer() {
  return (
    <footer className="bg-[#0b1d33] text-slate-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <p className="font-serif text-2xl text-white font-normal">
              {DOCTOR_INFO.shortName}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#d7b686]">
              {DOCTOR_INFO.specialty}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Ortopedia e Traumatologia com atendimento ético, diagnóstico
              criterioso e precisão cirúrgica internacional em Ribeirão Preto.{" "}
              {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3">
              Páginas
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/dr-humberto/" className="hover:text-white transition-colors">
                  Dr. Humberto &amp; Filosofia
                </Link>
              </li>
              <li>
                <Link href="/trajetoria/" className="hover:text-white transition-colors">
                  Trajetória Internacional
                </Link>
              </li>
              <li>
                <Link href="/lesoes/" className="hover:text-white transition-colors">
                  Lesões e Tratamentos
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-white transition-colors">
                  Blog / Jornal Clínico
                </Link>
              </li>
              <li>
                <Link href="/consulta/" className="hover:text-white transition-colors">
                  Como Funciona a Consulta
                </Link>
              </li>
              <li>
                <Link href="/contato/" className="hover:text-white transition-colors">
                  Contato e Localização
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3">
              Clínica Vivant — Ribeirão Preto
            </p>
            <p className="text-slate-300 leading-relaxed">
              {DOCTOR_INFO.addressStreet}
              <br />
              {DOCTOR_INFO.addressNeighborhood} • {DOCTOR_INFO.addressCep}
            </p>
            <p className="text-slate-300">
              Tel:{" "}
              <a href={DOCTOR_INFO.phoneHref} className="hover:text-white">
                {DOCTOR_INFO.phoneDisplay}
              </a>{" "}
              • WhatsApp:{" "}
              <a
                href={DOCTOR_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d7b686] hover:underline"
              >
                {DOCTOR_INFO.whatsappDisplay}
              </a>
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-slate-300">
              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#d7b686] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-4 h-4 text-[#d7b686]"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{DOCTOR_INFO.instagramHandle}</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href={DOCTOR_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#d7b686] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-4 h-4 text-[#d7b686]"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Compact SEO links row */}
        <div className="py-6 border-b border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
          {PATHOLOGIES.map((p) => (
            <Link
              key={p.slug}
              href={`/lesoes/${p.slug}/`}
              className="hover:text-white transition-colors"
            >
              {p.shortTitle}
            </Link>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {DOCTOR_INFO.name}. Todos os direitos
            reservados.
          </p>
          <p className="text-center sm:text-right">
            Conteúdo educacional — não substitui avaliação médica presencial.{" "}
            <span className="hidden sm:inline">•</span>{" "}
            <span className="block sm:inline mt-1 sm:mt-0">
              Site feito pela{" "}
              <a
                href="https://jobpublicidade.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d7b686] hover:text-white transition-colors underline underline-offset-4"
              >
                Job Publicidade
              </a>
            </span>
          </p>
        </div>
      </div>

      {/* Tactile Floating WhatsApp */}
      <a
        href={DOCTOR_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar consulta via WhatsApp"
        className="fixed bottom-5 right-5 z-30 group inline-flex items-center gap-2.5 rounded-full bg-[#0b1d33] text-white pl-4 pr-1.5 py-1.5 ring-1 ring-white/15 shadow-[0_12px_32px_-8px_rgba(11,29,51,0.45)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#132a47] active:scale-[0.98]"
      >
        <span className="text-xs font-medium tracking-wide">WhatsApp</span>
        <span className="w-8 h-8 rounded-full bg-[#0f766e] flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="w-4 h-4 text-white"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.312-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.313-.141.625.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.359 2.453 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
          </svg>
        </span>
      </a>
    </footer>
  );
}
