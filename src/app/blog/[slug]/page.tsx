import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { BLOG_POSTS } from "@/data/blog";
import { DOCTOR_INFO } from "@/data/doctor";
import { getBlogPostJsonLd } from "@/lib/schema";
import { assetPath } from "@/lib/assets";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Artigo não encontrado" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}/`,
    },
    openGraph: {
      title: `${post.title} | ${DOCTOR_INFO.shortName}`,
      description: post.excerpt,
      url: `${DOCTOR_INFO.siteUrl}/blog/${post.slug}/`,
      type: "article",
      publishedTime: post.dateISO,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const jsonLd = getBlogPostJsonLd(post);
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1 bg-[#faf9f6] pt-36 pb-20">
        <article>
          {/* 1. ARTICLE HERO (CENTERED SINGLE COLUMN — ESTILO CLINQORA) */}
          <header className="max-w-[820px] mx-auto px-4 sm:px-6 text-center space-y-6">
            <Reveal delay={0.04}>
              <Link
                href="/blog/"
                className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#0b1d33] underline underline-offset-4 hover:text-[#a67c46] transition-colors"
              >
                Voltar ao Jornal Clínico
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center rounded-[6px] bg-[#f5efe4] px-3 py-1 font-semibold text-[#7a5a2b]">
                  {post.category}
                </span>
                <span>{post.dateDisplay}</span>
                <span>·</span>
                <span>{post.readTime} de leitura</span>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.2rem] leading-[1.1] text-[#0b1d33] font-normal">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                {post.excerpt}
              </p>
            </Reveal>
          </header>

          {/* 2. WIDE CENTERED COVER IMAGE (1120px) */}
          <Reveal delay={0.15}>
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
              <div className="rounded-2xl overflow-hidden aspect-[16/9] max-h-[540px] bg-white ring-1 ring-[#0b1d33]/[0.06]">
                <img
                  src={assetPath(post.image)}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* 3. SINGLE CENTERED ARTICLE BODY (760px — SEM SIDEBAR, ESTILO CLINQORA) */}
          <div className="max-w-[760px] mx-auto px-4 sm:px-6 mt-14 space-y-12">
            {post.sections.map((section, idx) => (
              <Reveal key={section.heading} delay={idx * 0.06}>
                <section className="space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#0b1d33] font-normal leading-snug">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base sm:text-[1.06rem] text-slate-600 leading-[1.75]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </article>

        {/* 4. RELATED POSTS ("MAIS LEITURAS ÚTEIS" — 3 COLUNAS) */}
        <section className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-16 border-t border-[#0b1d33]/10 space-y-8">
          <div className="space-y-2">
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#a67c46]" />
                Continue Lendo
              </span>
            </Reveal>
            <Reveal delay={0.12}>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0b1d33] font-normal">
                Mais Leituras Úteis
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rel, idx) => (
              <Reveal key={rel.slug} delay={idx * 0.08}>
                <article className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/[0.05] p-3 h-full flex flex-col justify-between hover:shadow-[0_18px_36px_-16px_rgba(11,29,51,0.1)] transition-shadow duration-500">
                  <div>
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-100">
                      <img
                        src={assetPath(rel.image)}
                        alt={rel.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-[6px] bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-[#0b1d33]">
                        {rel.category}
                      </span>
                    </div>
                    <div className="p-3 pt-4 space-y-2">
                      <p className="text-xs text-slate-400">
                        {rel.dateDisplay} · {rel.readTime}
                      </p>
                      <h3 className="font-serif text-xl text-[#0b1d33] font-normal leading-snug">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-3 pt-2">
                    <Link
                      href={`/blog/${rel.slug}/`}
                      className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1d33] hover:text-[#a67c46] transition-colors"
                    >
                      <span>Ler Artigo</span>
                      <span className="w-5 h-5 rounded-full bg-[#0b1d33] flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                      </span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. PRE-FOOTER CTA BANNER (ESTILO CLINQORA ARTIGO) */}
        <Reveal delay={0.1}>
          <section className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 mt-20">
            <div className="rounded-2xl bg-[#0b1d33] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                  Estamos Aqui Para Ajudar
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-tight">
                  Tem alguma dúvida sobre o seu ombro?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  Cada caso merece uma avaliação clínica individualizada.
                  Agende sua consulta presencial na Clínica Vivant, em Ribeirão
                  Preto.
                </p>
                <div className="pt-1 flex flex-wrap gap-3.5">
                  <a
                    href={DOCTOR_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1d33] hover:bg-[#faf9f6] transition-all"
                  >
                    <span>Agendar Consulta</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0b1d33]" />
                  </a>
                  <Link
                    href="/lesoes/"
                    className="inline-flex items-center gap-3 rounded-lg bg-white/10 ring-1 ring-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/15 transition-all"
                  >
                    <span>Explorar Tratamentos</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#132a47]">
                  <img
                    src={assetPath("/images/hero-ortopedia-ombro.jpg")}
                    alt="Atendimento médico — Dr. Humberto Vilela"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <Footer />
    </>
  );
}
