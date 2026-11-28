// app/sobre/page.tsx
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { SectionTitle } from "@/components/shared/SectionTitle"

const techStack = [
  { category: "Traffic & Conversion", items: ["Paid traffic (native)", "Landing pages", "Direct-response copy", "Tracking / RedTrack"] },
  { category: "AI", items: ["Claude / LLMs", "AI image & video", "AI-assisted code"] },
  { category: "E-commerce", items: ["Shopify (learning)", "Product pages", "Offers & funnels"] },
  { category: "Dev", items: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js"] },
]

const blocos = [
  {
    titulo: "What drives me",
    texto:
      "I care about the offer, not just the code — who's reading, what they want, where they drop off, and the page that makes them buy. I thought this way before I wrote a line of code.",
  },
  {
    titulo: "How I work",
    texto:
      "AI is a daily tool — drafting copy, generating product imagery, writing code faster. I put the page live, test it on a phone, and fix what the numbers show.",
  },
  {
    titulo: "Where it comes from",
    texto:
      "In 2024 I sold candy on my own — direct sales, no salary, no fallback. Small, but it's where I learned to start something and keep it running without being told.",
  },
  {
    titulo: "Now",
    texto:
      "I'm a traffic manager at Grupo P7, direct response — running the traffic and building the pages, copy and creatives behind it. I'm going deeper into structured e-commerce, with a team that lives or dies by its numbers.",
  },
]

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <section className="mx-auto max-w-6xl flex-1 px-6 py-20 sm:py-28">
        <SectionTitle
          label="About"
          title="About me"
          description="19, Campo Grande/MS, remote. I put real work in front of real traffic — and I build the pages that make people buy."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Personality blocks */}
          <div className="space-y-4">
            {blocos.map((bloco) => (
              <div
                key={bloco.titulo}
                className="rounded-3xl border border-border bg-card/60 p-6 shadow-glow sm:p-7"
              >
                <h3 className="text-base font-semibold text-primary">
                  {bloco.titulo}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground sm:text-base">
                  {bloco.texto}
                </p>
              </div>
            ))}
          </div>

          {/* Stack */}
          <aside className="rounded-3xl border border-border bg-card/60 p-6 shadow-glow sm:p-8 h-fit lg:sticky lg:top-24">
            <h3 className="text-base font-semibold text-foreground">
              What I work with
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Tools I use day to day
            </p>

            <div className="mt-5 space-y-4">
              {techStack.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {group.category}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  )
}
