// data/experience.ts
export type Experience = {
  role: string
  company: string
  period: string
  type: string
  description: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    role: "Gestor de Tráfego",
    company: "Grupo P7",
    period: "2026 – Presente",
    type: "Resposta direta",
    description:
      "Eu rodo o tráfego pago e construo as páginas por trás dele. Subo, escalo e otimizo campanhas em redes nativas, construo as landing pages e os advertoriais pra onde elas apontam, escrevo a copy, faço os criativos de produto com IA e mantenho o tracking e a atribuição em ordem.",
    highlights: [
      "Landing pages e advertoriais que convertem tráfego frio",
      "Copy de resposta direta e criativos de produto com IA",
      "Tráfego pago em redes nativas — subida, escala e otimização",
      "Tracking e atribuição (RedTrack); QA de ferramentas internas",
    ],
  },
  {
    role: "Supervisor de Customer Success / Suporte B2B",
    company: "Track Land Ltda",
    period: "Mai 2025 – Mar 2026",
    type: "Experiência profissional",
    description:
      "Suporte e sucesso de clientes B2B: acompanhamento de demandas, organização de processos, indicadores e melhoria da experiência do cliente.",
    highlights: [
      "Rotinas de suporte e Customer Success B2B",
      "Acompanhamento de SLA, KPIs e satisfação",
      "Apoio na melhoria de fluxos operacionais",
      "Atuação entre cliente, operação e produto",
    ],
  },
  {
    role: "Venda própria de doces",
    company: "Autônomo",
    period: "Jan 2024 – Ago 2024",
    type: "Empreendedorismo",
    description:
      "Produção e venda direta de doces, com abordagem em comércios, ruas e pontos de movimento. Prática de venda presencial, negociação e iniciativa pra gerar renda por conta própria.",
    highlights: [
      "Produção e venda direta",
      "Abordagem presencial em comércios e na rua",
      "Atendimento, comunicação e negociação",
      "Iniciativa pra gerar renda por conta própria",
    ],
  },
]
