"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Globe2,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { GALLERY_ITEMS, INTERNATIONAL_TIMELINE } from "@/data/doctor";
import { assetPath } from "@/lib/assets";

export function InternationalTimeline() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % GALLERY_ITEMS.length);
  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);

  const currentPhoto = GALLERY_ITEMS[activeSlide];

  return (
    <section
      id="trajetoria"
      className="py-20 lg:py-28 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b48a4e] mb-3">
            <Globe2 className="w-4 h-4" />
            <span>Formação e Trajetória Internacional</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#0b1d33] font-medium">
            Uma formação construída nos maiores centros do mundo — aplicada em
            Ribeirão Preto.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Sempre com o cuidado de não limitar sua prática a uma única escola, o
            Dr. Humberto buscou aperfeiçoamento contínuo no Brasil, nas Américas
            e na Europa, mantendo paralelamente seu consultório em Ribeirão
            Preto para adaptar o melhor da ciência mundial à realidade de seus
            pacientes.
          </p>
        </div>

        {/* Interactive Timeline + Gallery Split */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Chronological Timeline */}
          <div className="lg:col-span-7 relative">
            <div
              className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-[#b48a4e] via-slate-200 to-transparent"
              aria-hidden="true"
            />
            <ol className="space-y-7">
              {INTERNATIONAL_TIMELINE.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="relative pl-14 group"
                >
                  <span className="absolute left-0 top-1 w-10 h-10 rounded-full bg-[#f7f8fa] border border-slate-200 group-hover:border-[#b48a4e] group-hover:bg-[#0b1d33] group-hover:text-white transition-colors flex items-center justify-center text-[11px] font-bold tracking-tight text-[#0b1d33]">
                    {item.countryCode.split(" ")[0]}
                  </span>

                  <div className="rounded-2xl border border-slate-200/90 bg-[#f7f8fa]/60 p-5 sm:p-6 hover:bg-white hover:shadow-[0_12px_32px_-12px_rgba(11,29,51,0.1)] transition-all">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                      <span className="px-2.5 py-1 rounded-full bg-[#0b1d33] text-white">
                        {item.period}
                      </span>
                      <span className="text-[#b48a4e] uppercase tracking-wider">
                        {item.country}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl text-[#0b1d33] font-medium">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {item.institution}
                    </p>
                    {item.mentor && (
                      <p className="mt-1 text-xs text-[#0f766e] font-medium">
                        Referência: {item.mentor}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                    {item.highlight && (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#f5efe4] px-3 py-1.5 text-xs font-semibold text-[#7a5a2b]">
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.highlight}</span>
                      </div>
                    )}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Right Column: Curated Photo Carousel + Teaching Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-[#0b1d33] text-white overflow-hidden shadow-xl">
              <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-white/10">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#b48a4e] font-semibold">
                    Acervo Histórico & Acadêmico
                  </span>
                  <h3 className="font-serif text-xl mt-0.5">
                    Galeria Internacional
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Foto anterior"
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Próxima foto"
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[4/3] bg-[#132a47] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPhoto.id}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                  >
                    {!brokenImages[currentPhoto.id] ? (
                      <img
                        src={assetPath(currentPhoto.image)}
                        alt={`${currentPhoto.title} — ${currentPhoto.location}`}
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [currentPhoto.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0b1d33] via-[#132a47] to-[#1a365d]">
                        <div className="w-14 h-14 rounded-full border border-[#b48a4e]/50 flex items-center justify-center mb-4">
                          <MapPin className="w-6 h-6 text-[#b48a4e]" />
                        </div>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#b48a4e] font-semibold">
                          {currentPhoto.location} • {currentPhoto.year}
                        </span>
                        <p className="font-serif text-xl text-white mt-2">
                          {currentPhoto.title}
                        </p>
                        <p className="text-xs text-slate-300 mt-3 max-w-xs">
                          Acervo fotográfico institucional ({currentPhoto.image})
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0b1d33]/85 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white border border-white/15">
                  <MapPin className="w-3 h-3 text-[#b48a4e]" />
                  <span>
                    {currentPhoto.location} • {currentPhoto.year}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h4 className="font-serif text-lg text-white">
                  {currentPhoto.title}
                </h4>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {currentPhoto.caption}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  {GALLERY_ITEMS.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Ver foto ${index + 1}: ${item.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        index === activeSlide
                          ? "w-7 bg-[#b48a4e]"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Teaching & Scientific Exchange Box */}
            <div className="rounded-2xl border border-[#b48a4e]/30 bg-[#f5efe4]/55 p-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0b1d33] text-[#b48a4e] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#7a5a2b]">
                    Ensino e Troca Científica
                  </span>
                  <h3 className="font-serif text-xl text-[#0b1d33] mt-0.5">
                    Formação de Novos Especialistas
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    Além da prática clínica, o Dr. Humberto coordena programa de{" "}
                    <strong>observership</strong> recebendo cirurgiões já
                    formados do Brasil e do exterior, e atua ativamente no apoio
                    à formação de residentes de ortopedia da região de Ribeirão
                    Preto.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b1d33]">
                    <GraduationCap className="w-4 h-4 text-[#b48a4e]" />
                    <span>Compromisso contínuo com a ciência médica</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
