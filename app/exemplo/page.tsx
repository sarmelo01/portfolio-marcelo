import Link from "next/link"

export const metadata = {
  title: "Sérum Aurora — pele com viço em 4 semanas",
  description:
    "Página de exemplo (produto fictício) criada por Marcelo Fuhr para demonstrar copy e estrutura de página de alta conversão.",
}

const beneficios = [
  { t: "Hidratação que dura", d: "Ácido hialurônico que segura água na pele o dia inteiro — nada de repuxar às 15h." },
  { t: "Viço de volta", d: "Vitamina C estável que acende a pele cansada e empareja o tom em semanas." },
  { t: "Firmeza real", d: "Peptídeos que ajudam a pele a parecer mais densa, não só “iluminada” na foto." },
  { t: "Absorve e some", d: "Textura leve, sem grude e sem bolinha embaixo do protetor ou da make." },
]

const passos = [
  { n: "1", t: "Pele limpa", d: "De manhã e à noite, na pele seca." },
  { n: "2", t: "3 gotas", d: "Espalhe no rosto e pescoço, de baixo pra cima." },
  { n: "3", t: "Hidratante", d: "Finalize com o seu hidratante e, de dia, o protetor." },
]

const depoimentos = [
  { n: "Carla M.", txt: "Em 3 semanas minha pele parou de repuxar e o pessoal começou a perguntar o que eu tava usando.", nota: "Pele mista, 34 anos" },
  { n: "Rafaela S.", txt: "Comprei meio sem fé e virou o único passo que eu não pulo. O viço de manhã é outro.", nota: "Pele seca, 41 anos" },
  { n: "Bia T.", txt: "Some na pele, não dá bolinha embaixo da make e o vidro rende muito. Já tô no segundo.", nota: "Pele oleosa, 27 anos" },
]

const faq = [
  { q: "Serve pro meu tipo de pele?", a: "Sim — a fórmula é leve e sem óleo, testada em pele seca, mista e oleosa. Em pele sensível, comece dia sim, dia não." },
  { q: "Em quanto tempo eu vejo resultado?", a: "Hidratação e maciez já nos primeiros dias; viço e firmeza costumam aparecer entre a 3ª e a 4ª semana de uso contínuo." },
  { q: "E se eu não gostar?", a: "Você tem 30 dias de garantia. Não curtiu, devolve o frasco (mesmo vazio) e a gente estorna 100%." },
  { q: "Quanto tempo dura um frasco?", a: "Com 3 gotas, 2x ao dia, o frasco de 30 ml rende cerca de 2 meses." },
]

function Stars() {
  return (
    <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.6 1-5.8L1.5 7.7l5.9-.9L10 1.5z" /></svg>
      ))}
    </div>
  )
}

function Check() {
  return (
    <svg className="mt-1 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Frasco({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 320" className={className} role="img" aria-label="Frasco do Sérum Aurora">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f5132" />
          <stop offset="1" stopColor="#157347" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect x="92" y="6" width="36" height="34" rx="6" fill="#0b3d27" />
      <rect x="80" y="36" width="60" height="18" rx="7" fill="#0b3d27" />
      <rect x="58" y="54" width="104" height="252" rx="26" fill="url(#g)" />
      <rect x="58" y="54" width="104" height="252" rx="26" fill="url(#glass)" />
      <rect x="78" y="150" width="64" height="120" rx="12" fill="#ffffff" opacity="0.95" />
      <text x="110" y="196" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fill="#0f5132" fontWeight="700">AURORA</text>
      <text x="110" y="216" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8.5" letterSpacing="2" fill="#157347">SÉRUM FACIAL</text>
      <line x1="84" y1="232" x2="136" y2="232" stroke="#d9c7a3" strokeWidth="1.4" />
      <text x="110" y="248" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fill="#6b7280">30 ml · vitamina C + HA</text>
    </svg>
  )
}

export default function ExemploPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* barra topo — portfólio */}
      <div className="bg-stone-900 text-stone-100 text-center text-xs sm:text-sm py-2 px-4">
        Página de exemplo (produto fictício) ·{" "}
        <Link href="/projetos" className="underline underline-offset-2 hover:text-white">
          criada por Marcelo Fuhr — voltar ao portfólio
        </Link>
      </div>

      {/* barra de oferta sticky */}
      <div className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
          <span className="font-serif text-xl font-bold tracking-tight text-emerald-900">AURORA</span>
          <div className="hidden sm:block text-xs text-stone-500">Frete grátis hoje · Garantia de 30 dias</div>
          <a href="#oferta" className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800">
            Quero o meu
          </a>
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-5xl px-5 pb-10 pt-8 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Sérum facial premium</p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-stone-900 sm:text-5xl">
              Pele com viço em 4 semanas — ou seu dinheiro de volta.
            </h1>
            <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
              O sérum de vitamina C + ácido hialurônico que hidrata de verdade, acende a pele cansada e
              devolve firmeza — sem grude, sem bolinha, sem complicação.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <Stars />
              <span className="text-sm text-stone-600">4,9 · 2.317 avaliações</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#oferta" className="rounded-full bg-emerald-700 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-emerald-800">
                Quero minha pele renovada
              </a>
              <div className="text-sm">
                <span className="text-stone-400 line-through">R$197</span>{" "}
                <span className="font-bold text-stone-900">R$97</span>{" "}
                <span className="text-emerald-700">hoje</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-stone-500">
              <span>✓ Frete grátis</span>
              <span>✓ Garantia de 30 dias</span>
              <span>✓ Pagamento seguro</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-emerald-100 to-amber-100 blur-2xl" />
            <div className="flex justify-center rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
              <Frasco className="h-72 w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">Você se reconhece?</h2>
          <ul className="mt-6 space-y-3 text-stone-700">
            {[
              "A pele repuxa no meio da tarde, por mais que você hidrate de manhã.",
              "O tom anda apagado e cansado, mesmo dormindo bem.",
              "Você já tem uma gaveta de produtos que prometeram e não entregaram.",
              "E sérum, pra você, virou sinônimo de caro e grudento.",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg font-medium text-stone-900">
            O problema quase nunca é você. É a fórmula — concentração de menos, textura de mais.
          </p>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="py-14">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-center font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
            O que muda com o Aurora
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {beneficios.map((b) => (
              <div key={b.t} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5">
                <Check />
                <div>
                  <h3 className="font-semibold text-stone-900">{b.t}</h3>
                  <p className="mt-1 text-sm leading-6 text-stone-600">{b.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO USAR */}
      <section className="bg-emerald-900 py-14 text-emerald-50">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-center font-serif text-2xl font-bold sm:text-3xl">Simples assim — 30 segundos</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {passos.map((p) => (
              <div key={p.n} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 font-bold text-emerald-900">
                  {p.n}
                </div>
                <h3 className="mt-4 font-semibold">{p.t}</h3>
                <p className="mt-1 text-sm text-emerald-100/80">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-14">
        <div className="mx-auto max-w-5xl px-5">
          <div className="flex items-center justify-center gap-3">
            <Stars />
            <span className="text-sm text-stone-600">4,9 de 5 · milhares de peles renovadas</span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {depoimentos.map((d) => (
              <figure key={d.n} className="rounded-2xl border border-stone-200 bg-white p-5">
                <Stars />
                <blockquote className="mt-3 text-sm leading-6 text-stone-700">“{d.txt}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-stone-900">
                  {d.n} <span className="font-normal text-stone-500">· {d.nota}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-stone-400">Depoimentos ilustrativos — página de demonstração.</p>
        </div>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">Escolha o seu kit</h2>
          <p className="mt-2 text-stone-600">Quanto mais tempo de pele renovada, menor o preço por frasco.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
              <p className="text-sm font-semibold text-stone-500">1 frasco</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">R$97</p>
              <p className="mt-1 text-xs text-stone-500">2 meses de uso</p>
              <a href="#oferta" className="mt-5 block rounded-full border border-emerald-700 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50">Comprar</a>
            </div>
            <div className="relative rounded-2xl border-2 border-emerald-700 bg-white p-6 shadow-sm">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white">Mais vendido</span>
              <p className="text-sm font-semibold text-emerald-700">3 frascos</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">R$247</p>
              <p className="mt-1 text-xs text-stone-500">R$82 cada · economize R$44</p>
              <a href="#oferta" className="mt-5 block rounded-full bg-emerald-700 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">Quero este</a>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
              <p className="text-sm font-semibold text-stone-500">5 frascos</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">R$377</p>
              <p className="mt-1 text-xs text-stone-500">R$75 cada · economize R$108</p>
              <a href="#oferta" className="mt-5 block rounded-full border border-emerald-700 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50">Comprar</a>
            </div>
          </div>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-left">
            <svg className="h-10 w-10 shrink-0 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <div>
              <p className="font-semibold text-emerald-900">Garantia incondicional de 30 dias</p>
              <p className="text-sm text-emerald-800/80">Usou e não amou? Devolve o frasco, mesmo vazio, e a gente estorna 100%. O risco é todo nosso.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">Perguntas que todo mundo faz</h2>
          <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
            {faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-stone-900">
                  {f.q}
                  <span className="text-emerald-700 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-sm leading-6 text-stone-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-emerald-900 py-14 text-center text-emerald-50">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">Sua pele em 4 semanas, ou seu dinheiro de volta.</h2>
          <p className="mt-3 text-emerald-100/80">Sem assinatura, sem pegadinha. Só a pele que você já devia estar usando.</p>
          <a href="#oferta" className="mt-7 inline-block rounded-full bg-white px-8 py-3.5 text-base font-semibold text-emerald-900 transition hover:bg-emerald-50">
            Quero começar hoje — R$97
          </a>
        </div>
      </section>

      {/* rodapé demo */}
      <footer className="bg-stone-900 py-8 text-center text-xs text-stone-400">
        <p>Página de exemplo · produto fictício (Sérum Aurora) · sem venda real.</p>
        <p className="mt-1">
          Criada por Marcelo Fuhr para demonstração ·{" "}
          <Link href="/" className="text-stone-200 underline underline-offset-2 hover:text-white">ver o portfólio</Link>
        </p>
      </footer>
    </main>
  )
}
