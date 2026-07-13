import { motion } from "framer-motion";
import { Sparkles, Rocket, Users, Zap } from "lucide-react";
import { SectionTitle, Reveal } from "./primitives";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="About"
          title="Engineering that ships."
          subtitle="I care about production reality — clean architecture, performance, and the small details that make software feel effortless."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="glass rounded-3xl p-8 sm:p-10">
            <p className="text-lg leading-relaxed text-foreground/85">
              I'm <span className="font-semibold text-foreground">Sunandha Mani Vajrapu</span>,
a <span className="font-medium text-foreground">Full-Stack Developer</span> and founder of
<span className="font-medium text-foreground"> Omnexa Digital Agency</span>.

I build production-ready web applications and business websites using React.js,
Node.js, Express.js, MongoDB, JavaScript, and modern frontend technologies.
I enjoy transforming business requirements into fast, responsive, and scalable digital experiences.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
             From client consultation to deployment, I have delivered websites and full-stack applications for businesses across different industries, including real estate, agriculture, fashion, and e-commerce. I focus on writing clean, maintainable code while creating intuitive user experiences and reliable web applications.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
 { n: "7+", l: "Live Projects" },
 { n: "3+", l: "Client Websites" },
 { n: "1", l: "Agency Founded" },
 { n: "MERN", l: "Full-Stack Focus" },

              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-border bg-white/60 p-4">
                  <div className="text-2xl font-semibold text-gradient">{s.n}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {[
              { icon: Rocket, title: "Ship fast, iterate faster", d: "Weekly demos, tight feedback loops, production from day one." },
              { icon: Zap, title: "Performance-first mindset", d: "Core Web Vitals, Lighthouse 95+, edge-optimized deploys." },
              { icon: Users, title: "Client-obsessed", d: "Direct comms, no middlemen, transparent process." },
              { icon: Sparkles, title: "Craftsmanship", d: "Design systems, motion, accessibility — done right." },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05} className="glass group flex items-start gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-teal/15 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-foreground">{f.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{f.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
