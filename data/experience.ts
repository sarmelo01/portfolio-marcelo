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
    role: "Conversion Pages & AI Creative — Independent",
    company: "Self-directed",
    period: "Current",
    type: "Conversion & AI",
    description:
      "Day-to-day work building high-converting landing pages and advertorials, writing direct-response copy with AI, and generating product imagery and video creatives with AI — then iterating fast and testing everything on mobile. I also build the automation and tooling around it.",
    highlights: [
      "High-converting landing pages and advertorials",
      "Direct-response copy drafted and refined with AI",
      "Product imagery and video creatives generated with AI",
      "Mobile-first, ship-fast, test-and-iterate workflow",
    ],
  },
  {
    role: "Customer Success Supervisor / B2B Support",
    company: "Track Land Ltda",
    period: "May 2025 – Mar 2026",
    type: "Professional experience",
    description:
      "B2B customer support and success: handling client demands, organizing processes, tracking indicators and improving the customer experience.",
    highlights: [
      "B2B support and customer-success routines",
      "SLA, KPI and satisfaction tracking",
      "Helped improve operational flows",
      "Worked across client, operations and product",
    ],
  },
  {
    role: "B2B Technical Support Analyst",
    company: "Hiper Simples Softwares",
    period: "Dec 2024 – Mar 2025",
    type: "Professional experience",
    description:
      "Technical support for business clients on management software — helping users understand problems, log tickets and find practical solutions.",
    highlights: [
      "Support for business clients",
      "Diagnosing issues in management software",
      "Logging and following up on tickets",
      "Explaining technical issues in plain language",
    ],
  },
  {
    role: "Own Candy Sales",
    company: "Self-employed",
    period: "Jan 2024 – Aug 2024",
    type: "Entrepreneurial",
    description:
      "Made and sold candy directly, approaching shops, streets and busy spots. Hands-on experience with face-to-face selling, negotiation and the initiative to generate income on my own.",
    highlights: [
      "Produced and sold directly",
      "Face-to-face approach in shops and on the street",
      "Service, communication and negotiation",
      "Initiative to generate income on my own",
    ],
  },
  {
    role: "Administrative Assistant & Customer Support",
    company: "Fuhr Insurance Brokerage",
    period: "Jan 2022 – Jan 2024",
    type: "Professional experience",
    description:
      "Customer service, administrative routines, documentation and information handling in a regulated financial environment.",
    highlights: [
      "Customer service and support",
      "Document and information handling",
      "Support for administrative routines",
      "Processes requiring confidentiality and responsibility",
    ],
  },
  {
    role: "Consultative Salesperson",
    company: "Bike Center Pantanal",
    period: "Jul 2022 – Dec 2022",
    type: "Professional experience",
    description:
      "Customer service, consultative selling, negotiation and support for the store's digital presence.",
    highlights: [
      "Direct customer service",
      "Consultative selling and negotiation",
      "Helping close sales",
      "Support for the store's online presence",
    ],
  },
]
