"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCTOR_INFO } from "@/data/doctor";

const NAV_LINKS = [
  { label: "Início", href: "/" },
  { label: "Dr. Humberto", href: "/dr-humberto/" },
  { label: "Trajetória", href: "/trajetoria/" },
  { label: "Lesões", href: "/lesoes/" },
  { label: "Blog", href: "/blog/" },
  { label: "Consulta", href: "/consulta/" },
  { label: "Contato", href: "/contato/" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between gap-4 px-5 sm:px-6 py-2.5 ${
            scrolled
              ? "bg-white/90 backdrop-blur-xl ring-1 ring-[#0b1d33]/10 shadow-[0_12px_36px_-12px_rgba(11,29,51,0.12)]"
              : "bg-white/75 backdrop-blur-md ring-1 ring-[#0b1d33]/[0.06]"
          }`}
        >
          <Link
            href="/"
            className="flex items-baseline gap-2.5 group focus:outline-none"
            aria-label="Dr. Humberto Vilela - Página Inicial"
          >
            <span className="font-serif text-lg sm:text-[1.18rem] font-medium tracking-tight text-[#0b1d33]">
              Dr. Humberto Vilela
            </span>
            <span className="hidden md:inline text-[11px] uppercase tracking-[0.16em] text-[#a67c46] font-medium">
              Ortopedia
            </span>
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    active
                      ? "bg-[#0b1d33] text-white"
                      : "text-slate-600 hover:text-[#0b1d33] hover:bg-[#0b1d33]/[0.04]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={DOCTOR_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2.5 rounded-lg bg-[#0b1d33] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#132a47] active:scale-[0.98]"
            >
              <span>Agendar</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
            </a>

            {/* Animated 2-line Hamburger Morph */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden relative w-10 h-10 rounded-lg flex items-center justify-center text-[#0b1d33] hover:bg-slate-100/80 transition-colors"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className={`absolute w-4 h-[1.5px] bg-[#0b1d33] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute w-4 h-[1.5px] bg-[#0b1d33] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden bg-[#faf9f6]/95 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col justify-center px-8 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col gap-4">
          {NAV_LINKS.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{ transitionDelay: mobileOpen ? `${idx * 45}ms` : "0ms" }}
              className={`font-serif text-3xl text-[#0b1d33] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-6 border-t border-slate-200 mt-4">
            <a
              href={DOCTOR_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              <span>Agendar Consulta</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
