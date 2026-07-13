import { Reveal, SectionTitle } from "./primitives";
import { motion } from "framer-motion";

const orbits = [
  {
    label: "Frontend",
    radius: 110,
    color: "#2563eb",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Vite"],
  },
  {
    label: "Backend",
    radius: 175,
    color: "#14b8a6",
    items: ["Node.js", "Express", "REST", "GraphQL", "Auth / JWT", "WebSockets"],
  },
  {
    label: "Database",
    radius: 235,
    color: "#8b5cf6",
    items: ["MongoDB", "PostgreSQL", "Redis", "Prisma", "Supabase"],
  },
  {
    label: "Tools",
    radius: 295,
    color: "#f59e0b",
    items: ["Git", "Docker", "Vercel", "Figma", "GitHub Actions", "Postman", "Linear"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Technical stack"
          title="Tools I reach for."
          subtitle="The stack I use to design, build and ship production software."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_1fr]">
          {/* Orbit visualization */}
          <div className="relative aspect-square min-h-[420px] w-full">
            <div className="absolute inset-0 grid place-items-center">
              {/* rings */}
              {orbits.map((o, i) => (
                <div
                  key={o.label}
                  style={{
                    width: o.radius * 2,
                    height: o.radius * 2,
                    borderColor: `${o.color}22`,
                  }}
                  className="absolute rounded-full border"
                />
              ))}
              {/* center */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass-strong z-10 grid h-24 w-24 place-items-center rounded-full text-center shadow-elevated"
              >
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Stack</div>
                  <div className="mt-0.5 text-lg font-bold text-gradient">Core</div>
                </div>
              </motion.div>

              {/* orbits */}
              {orbits.map((o, oi) => (
                <div
                  key={o.label}
                  className={oi % 2 ? "animate-orbit-reverse" : "animate-orbit"}
                  style={{ width: o.radius * 2, height: o.radius * 2, position: "absolute" }}
                >
                  {o.items.map((it, i) => {
                    const a = (i / o.items.length) * Math.PI * 2;
                    const x = Math.cos(a) * o.radius;
                    const y = Math.sin(a) * o.radius;
                    return (
                      <div
                        key={it}
                        style={{
                          transform: `translate(${x}px, ${y}px)`,
                          borderColor: `${o.color}55`,
                        }}
                        className={`glass absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${
                          oi % 2 ? "animate-orbit" : "animate-orbit-reverse"
                        }`}
                      >
                        {it}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Category legend */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {orbits.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.05} className="glass rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: o.color }} />
                  <div className="text-sm font-semibold">{o.label}</div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {o.items.map((it) => (
                    <span key={it} className="rounded-full border border-border bg-white/60 px-2.5 py-0.5 text-[11px] text-muted-foreground">
                      {it}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
