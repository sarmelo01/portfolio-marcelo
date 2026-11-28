import Link from "next/link"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

const coreSkills = [
  "High-converting landing pages",
  "Direct-response copywriting (AI-assisted)",
  "Product imagery & video with AI",
  "Mobile-first, CRO / A-B mindset",
  "React, Next.js, TypeScript, Tailwind",
  "Automation & tooling (Node, serverless)",
]

const experience = [
  {
    role: "Conversion Pages & AI Creative — Independent",
    period: "Current",
    note: "High-converting pages, AI copy & creatives, and the automation around them.",
  },
  {
    role: "Customer Success Supervisor / B2B Support — Track Land",
    period: "May 2025 – Mar 2026",
    note: "B2B support & success: SLAs, KPIs, process improvement.",
  },
  {
    role: "B2B Technical Support Analyst — Hiper Simples",
    period: "Dec 2024 – Mar 2025",
    note: "Technical support on management software for business clients.",
  },
]

export default function CurriculoPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <section className="mx-auto max-w-6xl w-full flex-1 px-6 py-20 sm:py-28">

        {/* Header */}
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300 mb-3">
            Resume
          </p>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
            Marcelo Fuhr
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-400 max-w-2xl">
            Conversion &amp; AI builder. I build high-converting landing pages,
            write direct-response copy with AI, and generate product imagery and
            video creatives — then test everything on mobile. 19, Computer
            Science, Campo Grande/MS. Available remote. Advanced English.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">

            {/* Core skills */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                Core skills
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

            {/* Selected experience */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                Selected experience
              </p>
              <div className="flex flex-col gap-4">
                {experience.map((item) => (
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
                Full experience →
              </Link>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                Education
              </p>
              <p className="text-sm font-semibold text-white">Computer Science — 2nd year</p>
              <p className="mt-1 text-sm text-slate-400">Ongoing · Campo Grande/MS, Brazil</p>
            </div>

          </div>

          {/* RIGHT COLUMN — contact */}
          <div className="flex flex-col gap-3">

            {/* WhatsApp */}
            <Link
              href="https://wa.me/5567991369906"
              target="_blank"
              className="flex items-center justify-between rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-6 py-5 transition hover:bg-emerald-500/25 hover:border-emerald-400/60 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-1">
                  Fastest reply
                </p>
                <p className="text-lg font-semibold text-white">WhatsApp</p>
                <p className="text-sm text-slate-400 mt-0.5">+55 67 99136-9906</p>
              </div>
              <span className="text-emerald-300 text-xl transition group-hover:translate-x-1 duration-200">→</span>
            </Link>

            {/* LinkedIn */}
            <Link
              href="https://www.linkedin.com/in/marcelo-fuhr-86111a353/"
              target="_blank"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 transition hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
            >
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">LinkedIn</p>
                <p className="text-sm font-medium text-indigo-300">marcelo-fuhr-86111a353</p>
              </div>
              <span className="text-slate-500 text-sm transition group-hover:translate-x-1 group-hover:text-indigo-300 duration-200">→</span>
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

            {/* Email */}
            <Link
              href="mailto:marcelofuhr.2023@gmail.com"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 transition hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
            >
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Email</p>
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
