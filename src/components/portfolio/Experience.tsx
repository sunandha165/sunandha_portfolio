import { Reveal, SectionTitle } from "./primitives";
import { Briefcase, Rocket, Award, Users } from "lucide-react";
const items = [
  {
    year: "2026 — Present",
    role: "Founder & Full-Stack Developer",
    company: "Omnexa Digital Agency",
    d: "Founded Omnexa Digital Agency, delivering end-to-end web solutions for businesses—from requirement gathering and UI development to deployment and post-launch support.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "WordPress"],
    achievements: [
      "Built and deployed multiple production-ready business websites",
      "Delivered full-stack web applications using the MERN stack",
      "Worked directly with clients from planning to deployment",
    ],
    icon: Rocket,
  },
  {
    year: "2025 — Present",
    role: "Full-Stack Developer",
    company: "Personal & Client Projects",
    d: "Developed production-ready web applications including e-commerce platforms, SaaS applications, and business websites using modern JavaScript technologies.",
    tags: ["React.js", "Express.js", "MongoDB", "JWT"],
    achievements: [
      "Built a MERN e-commerce platform with an admin dashboard",
      "Developed a Netflix-style SaaS application with TMDB API integration",
      "Created responsive websites for real estate and agriculture businesses",
    ],
    icon: Briefcase,
  },
];
export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Experience"
          title="A track record built on delivery."
          subtitle="Roles, milestones and outcomes across the last few years."
        />

        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-border to-transparent sm:block sm:left-6" />

          <div className="space-y-8">
            {items.map((it, i) => (
              <Reveal key={it.company} delay={i * 0.08}>
                <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,180px)_1fr] sm:gap-8">
                  {/* Dot + year */}
                  <div className="relative flex items-center gap-3 sm:pl-14">
                    <span className="absolute left-0 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-primary bg-background shadow-[0_0_0_6px_rgba(37,99,235,0.10)] sm:block sm:left-[18px]" />
                    <div className="font-mono text-xs tracking-wider text-muted-foreground">{it.year}</div>
                  </div>

                  <div className="glass group rounded-2xl p-6 transition-transform hover:-translate-y-0.5 sm:p-8">
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-teal/15 text-primary">
                        <it.icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="text-lg font-semibold text-foreground">{it.role}</h3>
                          <span className="text-sm text-primary">@ {it.company}</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.d}</p>

                        <ul className="mt-4 space-y-1.5">
                          {it.achievements.map((a) => (
                            <li key={a} className="flex items-start gap-2 text-sm text-foreground/80">
                              <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {it.tags.map((t) => (
                            <span key={t} className="rounded-full border border-border bg-white/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
