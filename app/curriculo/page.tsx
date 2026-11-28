import Link from "next/link"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

const coreSkills = [
  "Landing pages e advertoriais de alta conversão",
  "Copy de resposta direta (com apoio de IA)",
  "Imagem e vídeo de produto com IA",
  "Mobile-first, mentalidade de CRO / teste A/B",
  "Tráfego pago em redes nativas",
  "Tracking e atribuição (RedTrack)",
  "React, Next.js, TypeScript, Tailwind",
  "Inglês — leitura/escrita avançadas, conversação intermediária",
]

const experiencia = [
  {
    role: "Gestor de Tráfego — Grupo P7",
    period: "2026 – Presente",
    note: "Tráfego pago e as páginas de alta conversão por trás dele; copy e criativos de produto com IA.",
  },
  {
    role: "Supervisor de Customer Success / Suporte B2B — Track Land",
    period: "Mai 2025 – Mar 2026",
    note: "Suporte e sucesso de clientes B2B: SLAs, KPIs e melhoria de processos.",
  },
  {
    role: "Analista de Suporte Técnico B2B — Hiper Simples",
    period: "Dez 2024 – Mar 2025",
    note: "Suporte técnico em software de gestão pra clientes empresariais.",
  },
]

export default function CurriculoPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <section className="mx-auto max-w-6xl w-full flex-1 px-6 py-20 sm:py-28">

        {/* Cabeçalho */}
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300 mb-3">
            Currículo
          </p>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
            Marcelo Fuhr
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-400 max-w-2xl">
            Eu construo páginas de alta conversão — landing pages e advertoriais
            — escrevo a copy e faço os criativos de produto com IA. E rodo o
            tráfego pago por trás, então eu provo a página contra tráfego real
            (resposta direta, Grupo P7). 19 anos, Campo Grande/MS. Remoto. Inglês
            avançado na leitura e escrita.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">

          {/* ESQUERDA */}
          <div className="flex flex-col gap-6">

            {/* Skills */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                Principais competências
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {coreSkills.map((skill) => (
                  <div key={skill} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                    <p className="text-sm leading-6 text-slate-300">{skill}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experiência */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                Experiência em destaque
              </p>
              <div className="flex flex-col gap-4">
                {experiencia.map((item) => (
                  <div key={item.role}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-white">{item.role}</p>
                      <p className="text-xs text-slate-500">{item.period}</p>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{item.note}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/experiencia"
                className="mt-5 inline-flex text-sm font-medium text-indigo-300 transition hover:text-indigo-200"
              >
                Experiência completa →
              </Link>
            </div>

            {/* Formação */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                Formação
              </p>
              <p className="text-sm font-semibold text-white">Ciência da Computação — 2º ano</p>
              <p className="mt-1 text-sm text-slate-400">Em andamento · Campo Grande/MS</p>
            </div>

          </div>

          {/* DIREITA — contato */}
          <div className="flex flex-col gap-3">

            {/* WhatsApp */}
            <Link
              href="https://wa.me/5567991369906"
              target="_blank"
              className="flex items-center justify-between rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-6 py-5 transition hover:bg-emerald-500/25 hover:border-emerald-400/60 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-1">
                  Resposta mais rápida
                </p>
                <p className="text-lg font-semibold text-white">WhatsApp</p>
                <p className="text-sm text-slate-400 mt-0.5">+55 67 99136-9906</p>
              </div>
              <span className="text-emerald-300 text-xl transition group-hover:translate-x-1 duration-200">→</span>
            </Link>

            {/* GitHub */}
            <Link
              href="https://github.com/sarmelo01"
              target="_blank"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 transition hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
            >
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">GitHub</p>
                <p className="text-sm font-medium text-indigo-300">github.com/sarmelo01</p>
              </div>
              <span className="text-slate-500 text-sm transition group-hover:translate-x-1 group-hover:text-indigo-300 duration-200">→</span>
            </Link>

            {/* E-mail */}
            <Link
              href="mailto:marcelofuhr.2023@gmail.com"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 transition hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
            >
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">E-mail</p>
                <p className="text-sm font-medium text-indigo-300 break-all">marcelofuhr.2023@gmail.com</p>
              </div>
              <span className="text-slate-500 text-sm transition group-hover:translate-x-1 group-hover:text-indigo-300 duration-200">→</span>
            </Link>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
