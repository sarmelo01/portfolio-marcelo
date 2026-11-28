import Image from "next/image"
import Link from "next/link"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

const featuredProjects = [
  {
    name: "Página de Venda — exemplo ao vivo",
    description:
      "Montei uma landing de venda do zero pra mostrar na prática: copy de conversão, oferta, prova e garantia, com produto fictício e testada no celular.",
    href: "/exemplo",
    status: "Ao vivo",
    detail: "Página de conversão · copy + oferta",
    cta: "Ver a página →",
  },
  {
    name: "3D Property Video Generator",
    description:
      "Um pipeline que eu construí e vendo: transforma fotos de imóvel em vídeos de marketing com parallax 3D — profundidade no próprio PC, render com Remotion, corte pro celular.",
    href: "/projetos",
    status: "Serviço no ar",
    detail: "Vídeo com IA · imagem de produto",
    cta: "Ver projetos →",
  },
]

const facts = ["Grupo P7", "Resposta direta", "Remoto", "Inglês (leitura/escrita)"]

const skills = [
  "Páginas de alta conversão",
  "Copy de resposta direta",
  "Criativo de produto (IA)",
  "Mobile-first",
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950" />

        <div className="container-page relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">

          {/* ESQUERDA */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-200 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Aberto a oportunidades
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Marcelo Fuhr
            </h1>

            <h2 className="mt-4 max-w-2xl text-xl font-medium leading-snug text-slate-200 sm:text-2xl lg:text-3xl">
              Eu construo páginas que convertem —{" "}
              <span className="text-indigo-300">e rodo o tráfego que prova isso</span>.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Gestor de tráfego de resposta direta no Grupo P7. Eu construo as
              landing pages e os advertoriais, escrevo cada palavra e faço os
              criativos de produto com IA — testando no celular, onde a venda
              acontece. 19 anos, Campo Grande/MS, remoto. Inglês avançado na
              leitura e escrita.
            </p>

            {/* fatos */}
            <div className="mt-6 flex flex-wrap gap-2">
              {facts.map((f) => (
                <span
                  key={f}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                >
                  {f}
                </span>
              ))}
            </div>

            {/* botões */}
            <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:gap-3">
              <Link
                href="/exemplo"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                Ver uma página minha
              </Link>
              <Link
                href="/curriculo"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Currículo
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
              >
                Falar comigo
              </Link>
            </div>
          </div>

          {/* DIREITA — foto */}
          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/marcelo-fuhr.jpg"
                  alt="Marcelo Fuhr"
                  fill
                  priority
                  sizes="(max-width: 1024px) 24rem, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-slate-400 sm:text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
              Projetos
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Feito e entregue.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              As páginas de conversão que eu faço no dia a dia são da empresa,
              então ficam privadas — por isso montei uma de exemplo, do zero, pra
              você ver na prática. Fora ela, as ferramentas e a automação por trás
              do tráfego e o pipeline de vídeo de produto que eu construí e vendo.
            </p>
          </div>

          <div className="grid gap-5">
            {featuredProjects.map((project) => (
              <Link
                key={project.name}
                href={project.href}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-indigo-300/30 hover:bg-white/[0.05]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mb-4 inline-flex rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                      {project.status}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-indigo-200">
                      {project.detail}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-indigo-200 transition group-hover:translate-x-1">
                    {project.cta}
                  </span>
                </div>
                <p className="mt-5 max-w-3xl leading-7 text-slate-400">
                  {project.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
