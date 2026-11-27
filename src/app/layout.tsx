import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { DOCTOR_INFO } from "@/data/doctor";
import { SmoothScroll } from "@/components/SmoothScroll";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(DOCTOR_INFO.siteUrl),
  title: {
    default: `${DOCTOR_INFO.shortName} | Ortopedia e Traumatologia em Ribeirão Preto`,
    template: `%s | ${DOCTOR_INFO.shortName} — Ortopedia`,
  },
  description:
    "Dr. Humberto Vilela de Castro e Silva (CRM-SP 92937 • RQE 56611). Médico especialista em Ortopedia e Traumatologia em Ribeirão Preto, com subespecialidade em Cirurgia do Ombro e Cotovelo, formação internacional em 7 países e Mestrado pela USP.",
  keywords: [
    "ortopedista especialista em ombro Ribeirão Preto",
    "cirurgia do ombro Ribeirão Preto",
    "Dr Humberto Vilela",
    "manguito rotador Ribeirão Preto",
    "cirurgia de Latarjet",
    "prótese de ombro artroplastia",
    "capsulite adesiva ombro congelado",
    "artroscopia do ombro",
  ],
  authors: [{ name: DOCTOR_INFO.name, url: DOCTOR_INFO.siteUrl }],
  creator: DOCTOR_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: DOCTOR_INFO.siteUrl,
    siteName: `${DOCTOR_INFO.shortName} — Ortopedia e Cirurgia do Ombro`,
    title: `${DOCTOR_INFO.shortName} | Precisão Cirúrgica Internacional para o Seu Ombro`,
    description:
      "Formação nos principais centros da Europa e Estados Unidos, mestrado pela USP e mais de duas décadas dedicadas ao diagnóstico preciso e ao tratamento individualizado.",
    images: [
      {
        url: "/images/clinica-vivant-ribeirao.jpg",
        width: 1200,
        height: 630,
        alt: "Consultório Dr. Humberto Vilela — Clínica Vivant, Ribeirão Preto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DOCTOR_INFO.shortName} | Ortopedia e Cirurgia do Ombro`,
    description:
      "Diagnóstico criterioso e tratamento individualizado do ombro em Ribeirão Preto, SP.",
    images: ["/images/clinica-vivant-ribeirao.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf9f6] text-[#1a2433] selection:bg-[#0b1d33] selection:text-white">
        <SmoothScroll />
        <div className="editorial-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
