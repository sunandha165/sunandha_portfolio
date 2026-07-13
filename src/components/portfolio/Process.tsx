import { Reveal, SectionTitle } from "./primitives";
import { Search, Palette, Code2, Rocket, LifeBuoy } from "lucide-react";

const steps = [
  { icon: Search, title: "Discover", d: "Product goals, users, constraints. We agree on scope, success metrics and timeline." },
  { icon: Palette, title: "Design", d: "Wireframes, then high-fidelity UI in a system — reviewed with you before a line of code." },
  { icon: Code2, title: "Develop", d: "Production-grade React/Node code with tests, CI, and preview deploys per branch." },
  { icon: Rocket, title: "Deploy", d: "Vercel / edge deploys, monitoring & analytics wired in. Smooth handover included." },
  { icon: LifeBuoy, title: "Support", d: "Ongoing maintenance, feature work, and performance tuning after launch." },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Process"
          title="From idea to launch — and beyond."
          subtitle="A pragmatic five-stage process I've refined across dozens of shipped projects."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="glass group relative flex h-full flex-col rounded-2xl p-5 transition-transform hover:-translate-y-1">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-teal/15 text-primary">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  </div>
                  <div className="font-semibold text-foreground">{s.title}</div>
                  <div className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
