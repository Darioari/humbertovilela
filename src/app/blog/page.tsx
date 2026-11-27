import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogExplorer } from "@/components/BlogExplorer";
import { BLOG_POSTS } from "@/data/blog";
import { DOCTOR_INFO } from "@/data/doctor";
import { getBlogIndexJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog — Jornal Clínico do Ombro",
  description:
    "Artigos educativos do Dr. Humberto Vilela sobre reabilitação pós-operatória, tendinite calcária, síndrome do impacto, artrose e capsulite adesiva em Ribeirão Preto.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: `Blog — Jornal Clínico | ${DOCTOR_INFO.shortName}`,
    description:
      "Orientações claras sobre doenças do ombro, reabilitação e conduta ortopédica.",
    url: `${DOCTOR_INFO.siteUrl}/blog/`,
    type: "website",
  },
};

export default function BlogPage() {
  const jsonLd = getBlogIndexJsonLd(BLOG_POSTS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1 bg-[#faf9f6]">
        <BlogExplorer />
      </main>

      <Footer />
    </>
  );
}
