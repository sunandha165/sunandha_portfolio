import { Reveal, SectionTitle } from "./primitives";
import { Shield, GitBranch, Zap, Smartphone, Search, TrendingUp, Gauge, HeartHandshake } from "lucide-react";

const items = [
  { icon: Shield, title: "Production-ready code", d: "Type-safe, tested, and reviewed. No throwaway prototypes shipped to prod." },
  { icon: GitBranch, title: "Clean architecture", d: "Feature-oriented modules, clear domain boundaries, no spaghetti." },
  { icon: Zap, title: "Fast communication", d: "Direct contact, weekly demos and async updates on Slack or Notion." },
  { icon: Smartphone, title: "Responsive by default", d: "Every screen designed and tested from mobile up to ultra-wide." },
  { icon: Search, title: "SEO friendly", d: "Semantic HTML, meta, JSON-LD, sitemaps and Core Web Vitals in the green." },
  { icon: TrendingUp, title: "Scalable applications", d: "Architectures that survive real traffic and years of iteration." },
  { icon: Gauge, title: "Performance optimized", d: "Lighthouse 95+, sub-second LCP, aggressive image and asset budgets." },
  { icon: HeartHandshake, title: "Long-term support", d: "I stay after launch — bug fixes, features and steady improvements." },
];

export function WhyMe() {
  return (
    <section id="why" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Why work with me"
          title="An engineer who treats your product like their own."
          subtitle="Everything I ship is built to run in production and stand the test of real users."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 4) * 0.05}>
              <div className="glass group h-full rounded-2xl p-5 transition-transform hover:-translate-y-1">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-teal/15 text-primary transition-transform group-hover:scale-105">
                  <it.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold text-foreground">{it.title}</div>
                <div className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.d}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
