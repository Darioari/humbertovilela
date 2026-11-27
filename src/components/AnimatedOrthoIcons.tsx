"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const PILLARS = [
  {
    number: "01",
    title: "Diagnóstico Criterioso",
    description:
      "Exame físico minucioso aliado à análise detalhada de radiografias e ressonância magnética.",
    type: "diagnosis" as const,
  },
  {
    number: "02",
    title: "Artroscopia por Vídeo",
    description:
      "Cirurgia minimamente invasiva através de microincisões para reparo preciso de tendões e ligamentos.",
    type: "arthroscopy" as const,
  },
  {
    number: "03",
    title: "Reconstrução e Âncoras",
    description:
      "Técnicas avançadas de fixação bicortical, cirurgia de Latarjet e artroplastias anatômicas e reversas.",
    type: "anchor" as const,
  },
  {
    number: "04",
    title: "Biomecânica & Reabilitação",
    description:
      "Protocolos integrados com fisioterapia para recuperar amplitude, força e retorno seguro às atividades.",
    type: "biomechanics" as const,
  },
];

function OrthoSvgIcon({ type }: { type: (typeof PILLARS)[number]["type"] }) {
  if (type === "diagnosis") {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
        <motion.circle
          cx="32"
          cy="32"
          r="22"
          stroke="rgba(215,182,134,0.22)"
          strokeWidth="1"
          strokeDasharray="4 4"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ originX: "32px", originY: "32px" }}
        />
        <motion.circle
          cx="32"
          cy="28"
          r="9"
          stroke="#d7b686"
          strokeWidth="1.75"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "32px", originY: "28px" }}
        />
        <motion.path
          d="M21 25 C25 14, 39 14, 42 24"
          stroke="#d7b686"
          strokeWidth="1.75"
          strokeLinecap="round"
          initial={{ pathLength: 0.2, opacity: 0.5 }}
          animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <line
          x1="32"
          y1="37"
          x2="32"
          y2="52"
          stroke="#d7b686"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <motion.circle
          cx="43"
          cy="20"
          r="2.2"
          fill="#d7b686"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "43px", originY: "20px" }}
        />
      </svg>
    );
  }

  if (type === "arthroscopy") {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
        <motion.path
          d="M12 22 Q32 16 52 22"
          stroke="#d7b686"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M14 29 Q32 24 50 29"
          stroke="rgba(215,182,134,0.45)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <motion.line
          x1="32"
          y1="14"
          x2="32"
          y2="42"
          stroke="#d7b686"
          strokeWidth="1.75"
          strokeLinecap="round"
          animate={{ y: [0, 2.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="32"
          cy="45"
          r="7"
          stroke="rgba(215,182,134,0.4)"
          strokeWidth="1.25"
          animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "32px", originY: "45px" }}
        />
        <motion.circle
          cx="26"
          cy="36"
          r="2"
          fill="#d7b686"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }

  if (type === "anchor") {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M18 32 L24 24 L46 46"
            stroke="#d7b686"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M29 29 L33 25 M33 33 L37 29 M37 37 L41 33 M41 41 L45 37"
            stroke="#d7b686"
            strokeWidth="1.75"
            strokeLinecap="round"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="24" cy="24" r="2.2" fill="#0b1d33" stroke="#d7b686" strokeWidth="1.5" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
      {/* Monitor frame */}
      <rect
        x="14"
        y="14"
        width="18"
        height="12"
        rx="2.5"
        stroke="rgba(215,182,134,0.55)"
        strokeWidth="1.25"
      />
      <motion.path
        d="M17 22 L20 18 L23 21 L27 17 L29 20"
        stroke="#d7b686"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Kinematic joint arm */}
      <path
        d="M26 48 L38 48 M32 48 L32 39 L45 27"
        stroke="#d7b686"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.circle
        cx="32"
        cy="39"
        r="3.2"
        stroke="#d7b686"
        strokeWidth="1.75"
        fill="#0b1d33"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "32px", originY: "39px" }}
      />
      <motion.circle
        cx="46"
        cy="26"
        r="2.5"
        stroke="#d7b686"
        strokeWidth="1.5"
        fill="#0b1d33"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function AnimatedOrthoPillars() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
      {PILLARS.map((item, idx) => (
        <Reveal key={item.number} delay={idx * 0.08}>
          <div className="group rounded-2xl bg-[#071424] ring-1 ring-white/10 p-7 h-full flex flex-col items-center text-center transition-all duration-500 hover:ring-[#d7b686]/40 hover:-translate-y-1">
            <div className="w-full flex justify-end mb-2">
              <span className="font-serif text-xs tracking-widest text-[#d7b686]/70">
                {item.number}
              </span>
            </div>

            <div className="w-20 h-20 rounded-full ring-1 ring-white/10 bg-white/[0.03] flex items-center justify-center mb-6 group-hover:ring-[#d7b686]/35 transition-colors">
              <OrthoSvgIcon type={item.type} />
            </div>

            <h3 className="font-serif text-lg text-white font-normal">
              {item.title}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
              {item.description}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
