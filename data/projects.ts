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
    title: "Ad-Ops Scheduler",
    slug: "ad-ops-scheduler",
    shortDescription:
      "A serverless tool that queues and auto-executes ad-campaign changes — activate, pause, set budget — across several ad networks at a scheduled time, with the computer off.",
    description:
      "Built to replace staying up until midnight to flip campaigns by hand. It stores the queued changes and runs them on its own, on a serverless schedule, with heavy safety checks because it touches real ad spend.",
    status: "In production",
    type: "Growth automation",
    technologies: ["Cloudflare Workers", "Durable Objects", "D1", "TypeScript"],
    highlights: [
      "Runs serverless on Cloudflare (Workers + Durable Objects + D1)",
      "Fail-closed money guards — never touches a budget it isn't sure about",
      "Scheduled, timezone-aware execution that re-arms itself",
      "Role-based multi-user, full audit log, 250+ automated tests",
    ],
  },
  {
    title: "3D Property Video Generator",
    slug: "property-video-generator",
    shortDescription:
      "Turns a property's photos into 3D-parallax marketing videos — depth estimated on-device, rendered with Remotion, and cut for mobile.",
    description:
      "An end-to-end pipeline I built to produce and sell short marketing videos to short-stay hosts: it reads a listing, builds the scenes, estimates depth for the 3D effect, renders the video and exports a mobile-sized cut.",
    status: "Live service",
    type: "AI video · product imagery",
    technologies: ["Python", "Remotion", "Depth Anything V2 (ONNX)", "FFmpeg", "Node"],
    highlights: [
      "On-device depth estimation (Depth Anything V2, ONNX, CPU)",
      "Automated: listing → scenes → 3D render → mobile cut",
      "AI-assisted scripting and on-screen copy",
      "Real service: videos produced and sold to hosts",
    ],
  },
  {
    title: "Pretrack",
    slug: "pretrack",
    shortDescription:
      "A local automation tool I run from my phone — mobile PWA, push notifications and secure remote control, with a verifier that checks every job end-to-end.",
    description:
      "A tool that assembles and checks work automatically and lets me drive it from my phone. It boots with the machine, is reachable securely from anywhere, and a deterministic verifier turns each rule into a numbered test before anything is called done.",
    status: "Internal tool",
    type: "Automation · mobile tooling",
    technologies: ["Node", "Fastify", "SQLite", "PWA", "WebAuthn", "Tailscale"],
    highlights: [
      "Mobile PWA with push notifications",
      "Secure remote control from the phone",
      "Deterministic end-to-end verifier (rule → test)",
      "Boots with the machine, survives restarts",
    ],
  },
  {
    title: "Trevo Barbearia",
    slug: "trevo-barbearia",
    shortDescription:
      "A web management system built for a real barbershop — online booking, admin panel and day-to-day operations.",
    description:
      "A real client project focused on organizing bookings, staff, services, products, reports and admin routines. Technically complete; not launched by the client's commercial decision.",
    status: "Full-stack · completed",
    type: "Full-stack web app",
    technologies: ["React", "TypeScript", "Supabase", "Vercel"],
    highlights: [
      "Public online booking",
      "Admin panel",
      "Staff, services and products management",
      "Financial reports and cash control",
    ],
  },
  {
    title: "Sarmelo Delivery",
    slug: "sarmelo-delivery",
    shortDescription:
      "A delivery system inspired by apps like iFood — menu, cart, orders, coupons and a restaurant panel.",
    description:
      "A technical challenge simulating a delivery operation: authentication, shipping by distance, orders, coupons and an admin area for the restaurant.",
    status: "Technical project",
    type: "Full-stack web app",
    technologies: ["React", "Vite", "Node.js", "Express", "SQLite", "JWT"],
    highlights: [
      "Digital menu and cart",
      "Order system with coupons",
      "Shipping by distance",
      "JWT auth and restaurant panel",
    ],
    githubUrl: "https://github.com/sarmelo01/Sistema-Delivery",
  },
]
