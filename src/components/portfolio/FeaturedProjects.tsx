import { Reveal, SectionTitle, TiltCard } from "./primitives";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

type Project = {
  name: string;
  tagline: string;
  
  live: string;
  github?: string;
  stack: string[];
  problem: string;
  solution: string;
  challenges: string;
  outcome: string;
  gradient: string;
  accent: string;
  mock: React.ReactNode;
};

const projects: Project[] = [
  {
    name: "Omnexa Digital Agency",
    tagline: "The launchpad for our client work",
    live: "https://omnexaagency.com",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    problem: "Establish a credible agency presence that converts visitors into qualified leads.",
    solution: "Editorial marketing site with case studies, motion-driven hero and a low-friction contact flow.",
    challenges: "Balancing brand personality with fast LCP on media-rich pages.",
    outcome: "3× lead volume within the first quarter; Lighthouse 98/100.",
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    accent: "#2563eb",
    mock: <AgencyMock />,
  },
  {
    name: "BLACKWINTER — MERN Ecommerce",
    tagline: "Full-stack storefront + admin",
    live: "https://mern-ecommerce-blackwinter-ihug.vercel.app/",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    problem: "A production-grade commerce experience with catalog, cart, checkout and admin.",
    solution: "MERN stack with JWT auth, protected admin panel, Stripe checkout and image CDN.",
    challenges: "Inventory sync across concurrent orders and cold-start latency on serverless.",
    outcome: "Sub-second product pages and a fully-typed admin dashboard.",
    gradient: "from-slate-800/25 via-slate-500/10 to-transparent",
    accent: "#111827",
    mock: <StoreMock />,
  },
  {
    name: "Netflix SaaS",
    tagline: "Streaming-inspired SaaS UI",
    live: "https://netflix-saas-platform.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind", "Auth"],
    problem: "Model a Netflix-caliber content browsing experience for a SaaS.",
    solution: "Rail-based content grid with lazy-loaded posters, keyboard nav and hover previews.",
    challenges: "Preserving 60fps on long rails while shipping rich hover states.",
    outcome: "Pixel-tight replica with entirely custom UI — no template.",
    gradient: "from-rose-500/20 via-red-500/10 to-transparent",
    accent: "#e11d48",
    mock: <NetflixMock />,
  },
  {
    name: "Real Estate Platform",
    tagline: "Property listings & lead gen",
    live: "https://brown-flamingo-502876.hostingersite.com/",
    stack: ["React", "Node.js", "MongoDB"],
    problem: "Give a regional agency a modern web presence with searchable listings.",
    solution: "Filterable listings, map view, mortgage estimator and a captured-lead pipeline.",
    challenges: "Making geo-filtering fast on a low-tier host.",
    outcome: "42% more inbound enquiries over the previous static site.",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accent: "#d97706",
    mock: <RealEstateMock />,
  },
  {
    name: "Organic Farming",
    tagline: "Brand + storefront for a farm co-op",
    live: "https://ss-narayana-organic-farming.vercel.app/",
    stack: ["React", "Vite", "Tailwind"],
    problem: "Give a rural co-op an online storefront and story-driven brand site.",
    solution: "Editorial homepage, product catalog, WhatsApp order flow and multi-language ready copy.",
    challenges: "Designing for very low-bandwidth rural users.",
    outcome: "First online sales channel for the co-op; sub-1.5s TTI on 3G.",
    gradient: "from-emerald-500/20 via-lime-500/10 to-transparent",
    accent: "#16a34a",
    mock: <FarmMock />,
  },
];

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Featured work"
          title="Selected projects."
          subtitle="A slice of recent production work — every project shipped, live and used in the real world."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.08}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <TiltCard className="h-full">
      <a
        href={p.live}
        target="_blank"
        rel="noreferrer"
        className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-2 sm:p-3"
      >
        {/* Visual */}
        <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${p.gradient}`}>
          <div className="absolute inset-0 bg-[radial-gradient(400px_260px_at_20%_20%,rgba(255,255,255,0.6),transparent)]" />
          <div className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(0deg,transparent_0_28px,rgba(17,24,39,0.04)_28px_29px)]" />
          <div className="absolute inset-0 flex items-center justify-center p-6">{p.mock}</div>
          {/* Shine */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
            </div>
            <motion.div
              whileHover={{ rotate: 45 }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-white/60 text-foreground transition-colors group-hover:border-primary group-hover:text-primary"
            >
              <ArrowUpRight className="h-4 w-4" />
            </motion.div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
            <Info label="Problem" value={p.problem} />
            <Info label="Solution" value={p.solution} />
            <Info label="Challenges" value={p.challenges} />
            <Info label="Outcome" value={p.outcome} />
          </dl>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-border bg-white/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
              <ExternalLink className="h-3.5 w-3.5" /> Live demo
            </span>
            {p.github && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-medium text-foreground/80">
                <Github className="h-3.5 w-3.5" /> Code
              </span>
            )}
            <span className="ml-auto font-mono text-[11px] text-muted-foreground">Case study →</span>
          </div>
        </div>
      </a>
    </TiltCard>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white/50 p-3">
      <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 text-[12px] leading-snug text-foreground/85">{value}</div>
    </div>
  );
}

/* ————— Project mockups (SVG/DOM art, no images) ————— */
function AgencyMock() {
  return (
    <div className="glass-strong grid w-full max-w-[380px] gap-2 rounded-xl p-3 shadow-soft">
      <div className="flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-rose-400/70" />
        <div className="h-2 w-2 rounded-full bg-amber-400/70" />
        <div className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <div className="ml-auto font-mono text-[9px] text-muted-foreground">omnexaagency.com</div>
      </div>
      <div className="rounded-lg bg-white/70 p-3">
        <div className="text-[9px] font-semibold text-primary">OMNEXA</div>
        <div className="mt-1 text-sm font-semibold leading-tight text-foreground">Design & engineering for ambitious brands.</div>
        <div className="mt-2 flex gap-1">
          <div className="rounded bg-foreground px-2 py-0.5 text-[8px] font-medium text-background">Start a project</div>
          <div className="rounded border border-border px-2 py-0.5 text-[8px]">Case studies</div>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1">
          <div className="h-8 rounded bg-primary/20" />
          <div className="h-8 rounded bg-teal/20" />
          <div className="h-8 rounded bg-foreground/10" />
        </div>
      </div>
    </div>
  );
}
function StoreMock() {
  return (
    <div className="glass-strong w-full max-w-[380px] rounded-xl p-3 shadow-soft">
      <div className="flex items-center justify-between text-[9px]">
        <div className="font-bold tracking-widest">BLACKWINTER</div>
        <div className="text-muted-foreground">Cart · 2</div>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg bg-white/70 p-2">
            <div className="aspect-square rounded bg-gradient-to-br from-slate-800 to-slate-500" />
            <div className="mt-1 text-[9px] font-medium">Winter Coat</div>
            <div className="text-[8px] text-muted-foreground">$149.00</div>
          </div>
        ))}
      </div>
    </div>
  );
}
function NetflixMock() {
  return (
    <div className="w-full max-w-[380px] overflow-hidden rounded-xl bg-black shadow-elevated">
      <div className="flex items-center justify-between px-3 py-2 text-[9px] text-rose-500">
        <div className="font-black tracking-tighter">NETFLIX</div>
        <div className="text-white/60">Trending</div>
      </div>
      <div className="grid grid-cols-4 gap-1 p-2">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className={`aspect-[2/3] rounded ${i % 3 === 0 ? "bg-rose-700" : i % 2 === 0 ? "bg-slate-700" : "bg-slate-500"}`} />
        ))}
      </div>
    </div>
  );
}
function RealEstateMock() {
  return (
    <div className="glass-strong w-full max-w-[380px] rounded-xl p-3 shadow-soft">
      <div className="flex items-center gap-2 rounded-lg bg-white/70 px-3 py-1.5 text-[9px] text-muted-foreground">
        <span>🔍</span> Search 3BHK in Bangalore
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-lg bg-white/70 p-2">
            <div className="aspect-[16/10] rounded bg-gradient-to-br from-amber-300 to-orange-500" />
            <div className="mt-1 text-[10px] font-semibold">$420,000</div>
            <div className="text-[8px] text-muted-foreground">3 bed · 2 bath · 1,450 sqft</div>
          </div>
        ))}
      </div>
    </div>
  );
}
function FarmMock() {
  return (
    <div className="glass-strong w-full max-w-[380px] rounded-xl p-3 shadow-soft">
      <div className="flex items-center justify-between text-[9px]">
        <div className="font-bold text-emerald-700">SS Narayana Organic</div>
        <div className="text-muted-foreground">Farm-to-home</div>
      </div>
      <div className="mt-2 rounded-lg bg-white/70 p-2">
        <div className="aspect-[16/9] rounded bg-gradient-to-br from-emerald-400 via-lime-300 to-emerald-500" />
        <div className="mt-1.5 text-[10px] font-medium">Chemical-free rice · 5kg</div>
        <div className="flex items-center justify-between">
          <div className="text-[9px] text-emerald-700 font-semibold">₹ 450</div>
          <div className="rounded bg-emerald-600 px-2 py-0.5 text-[8px] font-medium text-white">Order on WhatsApp</div>
        </div>
      </div>
    </div>
  );
}
