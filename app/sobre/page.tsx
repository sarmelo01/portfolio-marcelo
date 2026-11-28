// app/sobre/page.tsx
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { SectionTitle } from "@/components/shared/SectionTitle"

const techStack = [
  { category: "Tráfego & Conversão", items: ["Tráfego pago (nativas)", "Landing pages", "Copy de resposta direta", "Tracking / RedTrack"] },
  { category: "IA", items: ["Claude / LLMs", "Imagem & vídeo com IA", "Código assistido por IA"] },
  { category: "E-commerce", items: ["Shopify (aprendendo)", "Páginas de produto", "Ofertas & funis"] },
  { category: "Dev", items: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js"] },
]

const blocos = [
  {
    titulo: "O que me move",
    texto:
      "Eu me importo com a oferta, não só com o código — quem está lendo, o que quer, onde desiste, e a página que faz comprar. Eu já pensava assim antes de escrever a primeira linha de código.",
  },
  {
    titulo: "Como eu trabalho",
    texto:
      "IA é ferramenta do dia a dia — escrever copy, gerar imagem de produto, codar mais rápido. Eu ponho a página no ar, testo no celular e ajusto pelo que o número mostra.",
  },
  {
    titulo: "Inglês",
    texto:
      "Inglês avançado na leitura e na escrita — acompanho cursos, docs e material técnico sem travar, e entendo bem quando ouço. Conversação eu ainda tô afiando, mas evoluo rápido. Boa parte do que eu estudo de marketing e de código vem direto de fora.",
  },
  {
    titulo: "De onde vem",
    texto:
      "Em 2024 eu vendi doce por conta própria — venda direta, sem salário, sem rede. Pequeno, mas foi onde eu aprendi a começar algo e manter rodando sem ninguém mandar.",
  },
  {
    titulo: "Agora",
    texto:
      "Sou gestor de tráfego no Grupo P7, resposta direta — rodo o tráfego e construo as páginas, a copy e os criativos por trás. Estou indo mais fundo em e-commerce estruturado, com um time que vive ou morre pelo número.",
  },
]

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <section className="mx-auto max-w-6xl flex-1 px-6 py-20 sm:py-28">
        <SectionTitle
          label="Sobre"
          title="Sobre mim"
          description="19 anos, Campo Grande/MS, remoto. Eu coloco trabalho de verdade na frente de tráfego de verdade — e construo as páginas que fazem a pessoa comprar."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Blocos */}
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
              Com o que eu trabalho
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Ferramentas do dia a dia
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
