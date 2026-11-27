"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";
import { DOCTOR_INFO } from "@/data/doctor";
import { Reveal } from "@/components/Reveal";
import { assetPath } from "@/lib/assets";

export function BlogExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos os Artigos");
  const [query, setQuery] = useState("");

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "Todos os Artigos" ||
        post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 space-y-14">
      {/* 1. HERO SPLIT (ESTILO CLINQORA /blog COM NOSSA PALETA) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <Reveal delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-[6px] bg-white ring-1 ring-[#0b1d33]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#a67c46] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a67c46]" />
              Jornal Clínico • Dr. Humberto Vilela
            </span>
          </Reveal>

          <Reveal delay={0.15}>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] text-[#0b1d33] font-normal">
              Informações claras para a saúde do seu ombro
            </h1>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
              Artigos educativos sobre reabilitação, doenças do ombro e
              orientações práticas baseadas em mais de 20 anos de experiência
              clínica.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="pt-1">
              <a
                href="#artigos"
                className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#132a47] transition-all"
              >
                <span>Explorar Artigos</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-white ring-1 ring-[#0b1d33]/[0.06]">
            <img
              src={assetPath("/images/clinica-vivant-ribeirao.jpg")}
              alt="Consultório Dr. Humberto Vilela — Jornal Clínico"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-lg ring-1 ring-[#0b1d33]/10">
              <span className="w-7 h-7 rounded-lg bg-[#f5efe4] flex items-center justify-center text-[#a67c46]">
                <Heart className="w-4 h-4" strokeWidth={1.5} />
              </span>
              <span className="text-xs font-semibold text-[#0b1d33]">
                Cuidado que coloca você em primeiro lugar
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. FEATURED POST CARD (HORIZONTAL 2-COLUMN SPLIT) */}
      <Reveal delay={0.1}>
        <article className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/[0.06] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_14px_40px_-18px_rgba(11,29,51,0.08)]">
          <div className="lg:col-span-6 p-3 sm:p-4">
            <div className="rounded-xl overflow-hidden h-full min-h-[260px] lg:min-h-[360px] bg-slate-100">
              <img
                src={assetPath(featuredPost.image)}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center rounded-[6px] bg-[#f5efe4] px-3 py-1 font-semibold text-[#7a5a2b]">
                  {featuredPost.category}
                </span>
                <span className="text-slate-500">{featuredPost.readTime} de leitura</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#0b1d33] font-normal leading-snug">
                {featuredPost.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
                {featuredPost.excerpt}
              </p>
            </div>

            <div>
              <Link
                href={`/blog/${featuredPost.slug}/`}
                className="inline-flex items-center gap-3 rounded-lg bg-[#0b1d33] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#132a47] transition-all"
              >
                <span>Ler Artigo</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
              </Link>
            </div>
          </div>
        </article>
      </Reveal>

      {/* 3. CATEGORY FILTER BAR + SEARCH INPUT */}
      <section id="artigos" className="space-y-8 pt-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#0b1d33] text-white"
                      : "bg-white text-slate-600 ring-1 ring-[#0b1d33]/10 hover:text-[#0b1d33]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar artigos..."
              aria-label="Buscar artigos"
              className="w-full rounded-lg bg-white ring-1 ring-[#0b1d33]/10 pl-10 pr-4 py-2 text-sm text-[#0b1d33] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0b1d33]/30"
            />
          </div>
        </div>

        {/* 4. 3-COLUMN ARTICLE GRID */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.06}>
                <article className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/[0.05] p-3 h-full flex flex-col justify-between hover:shadow-[0_18px_36px_-16px_rgba(11,29,51,0.1)] transition-shadow duration-500">
                  <div>
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-100">
                      <img
                        src={assetPath(post.image)}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-[6px] bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-[#0b1d33]">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-3 pt-4 space-y-2.5">
                      <p className="text-xs text-slate-400">
                        {post.dateDisplay} · {post.readTime}
                      </p>
                      <h3 className="font-serif text-xl text-[#0b1d33] font-normal leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-3 pt-2">
                    <Link
                      href={`/blog/${post.slug}/`}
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
        ) : (
          <div className="rounded-2xl bg-white ring-1 ring-[#0b1d33]/10 p-12 text-center">
            <p className="font-serif text-xl text-[#0b1d33]">
              Nenhum artigo encontrado para “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("Todos os Artigos");
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0b1d33] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </section>

      {/* 5. DARK NAVY PRE-FOOTER BANNER (ESTILO CLINQORA) */}
      <Reveal delay={0.1}>
        <section className="rounded-2xl bg-[#0b1d33] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 ring-1 ring-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#d7b686] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d7b686]" />
              Orientação Médica
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal leading-tight">
              Tem dúvidas sobre dor no ombro ou pós-operatório?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              Agende uma avaliação presencial na Clínica Vivant, em Ribeirão
              Preto, para diagnóstico preciso e plano individualizado.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <a
              href={DOCTOR_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1d33] hover:bg-[#faf9f6] transition-all"
            >
              <span>Agendar Consulta</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0b1d33]" />
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
