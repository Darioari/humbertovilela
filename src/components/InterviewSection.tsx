"use client";

import { useState } from "react";
import { Expand, MapPin, MessageSquareQuote, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  INTERVIEW_GALLERY,
  INTERVIEW_QA,
  type InterviewPhoto,
} from "@/data/interview";
import { assetPath } from "@/lib/assets";

export function InterviewSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<InterviewPhoto | null>(
    null
  );

  return (
    <section id="entrevista" className="py-20 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <Reveal delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold mb-3">
              <MessageSquareQuote className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Entrevista Especial</span>
            </span>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal leading-[1.15]">
              Entrevista: Trajetória e Visão Médica
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Em conversa detalhada sobre sua formação no Brasil, nas Américas
              e na Europa, o Dr. Humberto Vilela relembra os principais marcos de
              sua carreira na cirurgia do ombro, acompanhados de registros
              históricos.
            </p>
          </Reveal>
        </div>

        {/* 7 Q&A Editorial Blocks */}
        <div className="space-y-6">
          {INTERVIEW_QA.map((item, idx) => (
            <Reveal key={item.number} delay={Math.min(idx * 0.05, 0.25)}>
              <article className="rounded-2xl bg-[#faf9f6] p-7 sm:p-9 ring-1 ring-[#0b1d33]/[0.06]">
                <div className="flex items-baseline gap-3.5">
                  <span className="font-serif text-base sm:text-lg text-[#a67c46] shrink-0">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#0b1d33] font-normal leading-snug">
                    {item.question}
                  </h3>
                </div>
                <div className="mt-4 sm:pl-8 space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Photographic Archive */}
        <div className="mt-20 pt-16 border-t border-slate-200/80">
          <div className="max-w-2xl mb-10">
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#faf9f6] ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold mb-3">
                Arquivo Fotográfico
              </span>
            </Reveal>
            <Reveal delay={0.12}>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0b1d33] font-normal">
                Registros da trajetória internacional
              </h3>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Clique em qualquer imagem para ampliar e ler a legenda completa.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERVIEW_GALLERY.map((photo, idx) => (
              <Reveal key={photo.id} delay={Math.min(idx * 0.04, 0.24)}>
                <figure className="group h-full rounded-2xl bg-[#faf9f6] p-3 ring-1 ring-[#0b1d33]/[0.06] flex flex-col justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    className="relative w-full overflow-hidden rounded-xl aspect-[4/3] bg-slate-200 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c46]"
                    aria-label={`Ampliar foto: ${photo.alt}`}
                  >
                    <img
                      src={assetPath(photo.src)}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0b1d33]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </span>
                  </button>

                  <figcaption className="px-1.5 pt-3.5 pb-1 flex-1 flex flex-col">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a67c46] mb-1.5">
                      <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                      <span>{photo.location}</span>
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#0b1d33]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Fechar imagem"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#0b1d33]/85 text-white flex items-center justify-center hover:bg-[#0b1d33] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#0b1d33] flex items-center justify-center max-h-[70vh]">
              <img
                src={assetPath(selectedPhoto.src)}
                alt={selectedPhoto.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#a67c46]">
                {selectedPhoto.location}
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
