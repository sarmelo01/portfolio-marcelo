export type Project = {
  title: string
  slug: string
  shortDescription: string
  description: string
  status: string
  type: string
  technologies: string[]
  highlights: string[]
  githubUrl?: string
  liveUrl?: string
  previewImage?: string
}

export const projects: Project[] = [
  {
    title: "Página de Venda — exemplo ao vivo",
    slug: "exemplo",
    shortDescription:
      "Uma landing de venda de verdade que eu montei pra mostrar na prática — copy de conversão, oferta, prova social e garantia, com produto fictício e testada no celular.",
    description:
      "Montei do zero pra provar o que eu faço: estrutura de página de alta conversão (dor, virada, benefício, oferta, garantia, FAQ), copy escrita por mim e layout mobile-first. Produto fictício, sem venda real.",
    status: "Ao vivo",
    type: "Página de conversão",
    technologies: ["Copy de conversão", "Next.js", "Tailwind", "Mobile-first"],
    highlights: [
      "Estrutura de resposta direta (dor → oferta → garantia)",
      "Copy escrita por mim",
      "Oferta com kits e ancoragem de preço",
      "Mobile-first, testada no celular",
    ],
    liveUrl: "/exemplo",
  },
  {
    title: "Ad-Ops Scheduler",
    slug: "ad-ops-scheduler",
    shortDescription:
      "Ferramenta serverless que agenda e executa sozinha mudanças de campanha — ativar, pausar, mudar verba — em várias redes de anúncio, no horário certo, com o PC desligado.",
    description:
      "Feita pra não precisar virar a madrugada acordado ativando campanha na mão. Guarda as mudanças na fila e executa sozinha, num agendamento serverless, com checagens pesadas de segurança porque mexe em verba de anúncio real.",
    status: "Em produção",
    type: "Automação de growth",
    technologies: ["Cloudflare Workers", "Durable Objects", "D1", "TypeScript"],
    highlights: [
      "Roda serverless na Cloudflare (Workers + Durable Objects + D1)",
      "Guardas de verba fail-closed — nunca mexe num budget sem ter certeza",
      "Execução agendada, consciente de fuso, que se reagenda sozinha",
      "Multiusuário com papéis, log de auditoria, 250+ testes automatizados",
    ],
  },
  {
    title: "3D Property Video Generator",
    slug: "property-video-generator",
    shortDescription:
      "Transforma as fotos de um imóvel em vídeos de marketing com parallax 3D — profundidade estimada no próprio PC, renderizado com Remotion e cortado pro celular.",
    description:
      "Um pipeline ponta a ponta que eu construí pra produzir e vender vídeos curtos de marketing pra anfitriões de temporada: lê o anúncio, monta as cenas, estima a profundidade pro efeito 3D, renderiza o vídeo e exporta uma cópia no tamanho do celular.",
    status: "Serviço no ar",
    type: "Vídeo com IA · imagem de produto",
    technologies: ["Python", "Remotion", "Depth Anything V2 (ONNX)", "FFmpeg", "Node"],
    highlights: [
      "Estimativa de profundidade no próprio PC (Depth Anything V2, ONNX, CPU)",
      "Automático: anúncio → cenas → render 3D → corte pro celular",
      "Roteiro e textos na tela com apoio de IA",
      "Serviço real: vídeos produzidos e vendidos pra anfitriões",
    ],
  },
  {
    title: "Pretrack",
    slug: "pretrack",
    shortDescription:
      "Ferramenta de automação local que eu opero do celular — PWA mobile, push e controle remoto seguro, com um verificador que confere cada tarefa de ponta a ponta.",
    description:
      "Monta e confere o trabalho sozinha e eu controlo do celular. Sobe junto com a máquina, é acessível com segurança de qualquer lugar, e um verificador determinístico vira cada regra num teste numerado antes de dar qualquer coisa como pronta.",
    status: "Ferramenta interna",
    type: "Automação · ferramenta mobile",
    technologies: ["Node", "Fastify", "SQLite", "PWA", "WebAuthn", "Tailscale"],
    highlights: [
      "PWA mobile com push",
      "Controle remoto seguro pelo celular",
      "Verificador determinístico de ponta a ponta (regra → teste)",
      "Sobe com a máquina, sobrevive a reinício",
    ],
  },
  {
    title: "Trevo Barbearia",
    slug: "trevo-barbearia",
    shortDescription:
      "Sistema web de gestão feito pra uma barbearia real — agendamento online, painel administrativo e operação do dia a dia.",
    description:
      "Projeto real pra cliente, focado em organizar agendamentos, profissionais, serviços, produtos, relatórios e rotinas administrativas. Tecnicamente concluído; não lançado por decisão comercial do cliente.",
    status: "Full-stack · concluído",
    type: "App web full-stack",
    technologies: ["React", "TypeScript", "Supabase", "Vercel"],
    highlights: [
      "Agendamento online público",
      "Painel administrativo",
      "Gestão de profissionais, serviços e produtos",
      "Relatórios financeiros e controle de caixa",
    ],
  },
  {
    title: "Sarmelo Delivery",
    slug: "sarmelo-delivery",
    shortDescription:
      "Sistema de delivery inspirado em apps como o iFood — cardápio, carrinho, pedidos, cupons e painel do restaurante.",
    description:
      "Desafio técnico simulando uma operação de delivery: autenticação, frete por distância, pedidos, cupons e área administrativa pro restaurante.",
    status: "Projeto técnico",
    type: "App web full-stack",
    technologies: ["React", "Vite", "Node.js", "Express", "SQLite", "JWT"],
    highlights: [
      "Cardápio digital e carrinho",
      "Pedidos com cupons",
      "Frete por distância",
      "Autenticação JWT e painel do restaurante",
    ],
    githubUrl: "https://github.com/sarmelo01/Sistema-Delivery",
  },
]
