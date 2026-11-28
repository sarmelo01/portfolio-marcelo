import Link from "next/link"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

export default function ContatoPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <section className="mx-auto max-w-6xl w-full flex-1 px-6 py-20 sm:py-28">

        {/* Desktop grid: 2 columns / mobile: 1 column */}
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:items-start">

          {/* LEFT COLUMN — title + context */}
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300 mb-3">
              Contact
            </p>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
              Tell me what you&rsquo;re selling.{" "}
              <span className="text-indigo-300">I&rsquo;ll show you the page that sells it.</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-400">
              Open to roles, freelance and projects — conversion pages, AI
              creatives, e-commerce, web. I&rsquo;d rather have a straight
              conversation than a long, silent process.
            </p>
          </div>

          {/* RIGHT COLUMN — contact cards */}
          <div className="flex flex-col gap-3">

            {/* WhatsApp — highlight */}
            <Link
              href="https://wa.me/5567991369906"
              target="_blank"
              className="flex items-center justify-between w-full rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-6 py-5 transition hover:bg-emerald-500/20 hover:border-emerald-400/50 hover:scale-[1.02] active:scale-[0.98] duration-200 group"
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

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
