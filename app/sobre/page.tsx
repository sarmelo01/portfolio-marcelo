// app/sobre/page.tsx
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { SectionTitle } from "@/components/shared/SectionTitle"

const techStack = [
  { category: "Conversion", items: ["Landing pages", "Direct-response copy", "CRO / A-B testing", "Mobile-first"] },
  { category: "AI", items: ["Claude / LLMs", "AI image & video", "AI-assisted code"] },
  { category: "E-commerce", items: ["Shopify (learning)", "Product pages", "Offers & funnels"] },
  { category: "Dev", items: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js"] },
]

const blocos = [
  {
    titulo: "What drives me",
    texto:
      "I like turning attention into results. Not just writing code or copy — understanding the offer, the visitor and the funnel, and building the page that actually sells. That mindset came before any line of code.",
  },
  {
    titulo: "How I work",
    texto:
      "I use AI every day as a real tool — to draft and sharpen copy, generate product imagery, and move fast on code. I ship, test on mobile, and iterate instead of waiting for things to be perfect.",
  },
  {
    titulo: "Where the initiative comes from",
    texto:
      "In 2024 I sold candy on my own — direct approach, no safety net, no fixed salary. Simple, but it is where I confirmed I can get moving on my own, without waiting to be told.",
  },
  {
    titulo: "Now",
    texto:
      "I build high-converting pages and AI creatives, run the automation around them, and I am going deeper into structured, legit e-commerce. I am in my 2nd year of Computer Science and I want to grow fast with a team building something that matters.",
  },
]

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <section className="mx-auto max-w-6xl flex-1 px-6 py-20 sm:py-28">
        <SectionTitle
          label="About"
          title="Who is Marcelo Fuhr"
          description="19, Campo Grande/MS — available remote. Advanced English. I learned by doing, shipped real things, and I am here to build pages that convert."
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
