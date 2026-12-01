"use client";

import { useState } from "react";
import { DOCTOR_INFO } from "@/data/doctor";
import { assetPath } from "@/lib/assets";

export function DoctorPortraitCard() {
  const [useFallback, setUseFallback] = useState(false);

  return (
    <div className="rounded-[2rem] bg-[#0b1d33]/[0.04] ring-1 ring-[#0b1d33]/[0.07] p-2">
      <div className="relative rounded-[calc(2rem-0.5rem)] overflow-hidden bg-[#0b1d33] aspect-[4/4.8] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
        <img
          src={assetPath(
            useFallback
              ? "/images/clinica-vivant-ribeirao.jpg"
              : "/images/dr-humberto-consultorio.webp"
          )}
          alt={`${DOCTOR_INFO.name} — ${DOCTOR_INFO.specialty}`}
          onError={() => {
            if (!useFallback) setUseFallback(true);
          }}
          className="w-full h-full object-cover object-top"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1d33]/92 via-[#0b1d33]/50 to-transparent p-6 sm:p-7 pt-20 text-white">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-medium">
            {DOCTOR_INFO.societies}
          </p>
          <p className="font-serif text-xl sm:text-2xl font-normal mt-1">
            {DOCTOR_INFO.name}
          </p>
          <p className="text-xs text-slate-300 mt-1">
            {DOCTOR_INFO.crm} • {DOCTOR_INFO.rqe}
          </p>
        </div>
      </div>
    </div>
  );
}
