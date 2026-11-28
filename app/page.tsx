import Image from "next/image"
import Link from "next/link"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

const featuredProjects = [
  {
    name: "Ad-Ops Scheduler",
    description:
      "A serverless tool that auto-executes ad-campaign changes across networks on a schedule — fail-closed, because it touches real ad spend.",
    href: "/projetos",
    status: "In production",
    detail: "Serverless · Cloudflare · 250+ tests",
  },
  {
    name: "3D Property Video Generator",
    description:
      "Turns listing photos into 3D-parallax marketing videos — depth on-device, rendered with Remotion, cut for mobile. A real paid service.",
    href: "/projetos",
    status: "Live service",
    detail: "AI video · product imagery",
  },
]

const focusItems = [
  "High-converting pages",
  "Conversion copy (AI)",
  "Product imagery (AI)",
  "Shopify",
  "Mobile-first",
  "A/B mindset",
  "React / Next.js",
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.22),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(16,185,129,0.14),transparent_30%),linear-gradient(135deg,rgba(15,23,42,1),rgba(2,6,23,1))]" />
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="container-page relative grid min-h-[calc(100vh-4rem)] items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">

          {/* LEFT COLUMN */}
          <div>
            {/* Status badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-200 sm:mb-6 sm:px-4 sm:py-2 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              Open to opportunities
            </div>

            <h1 className="max-w-4xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              Marcelo Fuhr
            </h1>

            <h2 className="mt-3 max-w-2xl font-display text-xl font-semibold leading-tight text-slate-200 sm:mt-4 sm:text-3xl lg:text-4xl">
              I build high-converting pages and{" "}
              <span className="text-indigo-300">AI-driven creatives</span>.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-lg">
              19, Computer Science, Campo Grande/MS — available remote.
              Advanced English. I use AI every day, ship fast, and test
              everything on mobile.
            </p>

            {/* Stat cards */}
            <div className="mt-6 grid grid-cols-4 gap-2 sm:mt-8 sm:gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:rounded-2xl sm:p-4">
                <p className="text-lg font-bold text-white sm:text-2xl">AI</p>
                <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-xs">every day</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:rounded-2xl sm:p-4">
                <p className="text-lg font-bold text-white sm:text-2xl">CRO</p>
                <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-xs">mindset</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:rounded-2xl sm:p-4">
                <p className="text-lg font-bold text-white sm:text-2xl">EN</p>
                <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-xs">advanced</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:rounded-2xl sm:p-4">
                <p className="text-lg font-bold text-indigo-300 sm:text-2xl">100%</p>
                <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-xs">remote</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-row sm:gap-3">
              <Link
                href="/projetos"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition hover:bg-indigo-400 sm:rounded-full sm:px-6 sm:py-3 sm:text-sm"
              >
                See projects
              </Link>
              <Link
                href="/curriculo"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10 sm:rounded-full sm:px-6 sm:py-3 sm:text-sm"
              >
                Resume
              </Link>
              <Link
                href="/contato"
                className="col-span-2 inline-flex items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/20 sm:col-span-1 sm:rounded-full sm:px-6 sm:py-3 sm:text-sm"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — photo + card */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/20 via-transparent to-emerald-500/20 blur-2xl" />

            <div className="glass-card relative rounded-[2rem] p-4 sm:p-6">
              <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-4 sm:p-5">

                {/* Photo */}
                <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:h-80 sm:rounded-3xl lg:h-96">
                  <Image
                    src="/marcelo-fuhr.jpg"
                    alt="Marcelo Fuhr"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                </div>

                {/* Terminal card — hidden on mobile */}
                <div className="hidden sm:block rounded-2xl border border-indigo-400/20 bg-slate-900/80 p-4 font-mono">
                  <div className="mb-2 flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <pre className="overflow-x-auto whitespace-pre-wrap text-sm leading-6 text-slate-300">
                    <code>{`// current focus
const marcelo = {
  role: "Conversion & AI builder",
  builds: "high-converting pages",
  stack: "AI + copy + Shopify",
  mode: "ship fast, test on mobile"
}`}</code>
                  </pre>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {focusItems.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300 sm:px-3 sm:py-1 sm:text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">
              Featured projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Not just study.{" "}
              <span className="text-indigo-300">Real builds.</span>
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Each one is a real problem I wanted to solve — understand the flow,
              build the solution, ship something that works. That is how I learn,
              and how I work.
            </p>
          </div>

          <div className="grid gap-5">
            {featuredProjects.map((project) => (
              <Link
                key={project.name}
                href={project.href}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-indigo-300/30 hover:bg-white/[0.06]"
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
                    See projects →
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
