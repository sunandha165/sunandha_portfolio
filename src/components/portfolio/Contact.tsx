import { Reveal, SectionTitle } from "./primitives";
import { Mail, Linkedin, Github, MessageCircle, Download, ArrowUpRight } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "vajrapusunandhamani@gmail.com",
    href: "mailto:vajrapusunandhamani@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/sunandha165",
    href: "https://linkedin.com/in/sunandha165",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/sunandha165",
    href: "https://github.com/sunandha165",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 8309396397",
    href: "https://wa.me/918309396397",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[36px]">
          {/* backdrop */}
          <div className="absolute inset-0 -z-10 mesh-bg" />
          <div className="absolute inset-0 -z-10 animate-gradient-pan bg-[radial-gradient(700px_400px_at_20%_20%,rgba(37,99,235,0.22),transparent),radial-gradient(600px_400px_at_80%_80%,rgba(20,184,166,0.20),transparent)]" />
          <div className="glass relative rounded-[36px] p-8 sm:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <SectionTitle
                  eyebrow="Let's build"
                  title={<>Have a project in mind? <span className="text-gradient">Let's talk.</span></>}
                  subtitle="Available for freelance projects, contract work and full-time roles. I usually reply within a day."
                />
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
  Open to Remote Frontend • Full-Stack • Contract Opportunities
</div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="mailto:vajrapusunandhamani@gmail.com"
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
                  >
                    Start a project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </a>
                  <a
                    href="/Sunandha_Mani_Vajrapu_Resume.pdf"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white/60 px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
                  >
                    <Download className="h-4 w-4" /> Download Resume
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {links.map((l, i) => (
                  <Reveal key={l.label} delay={i * 0.05}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="glass group flex items-center gap-4 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
                    >
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-teal/15 text-primary">
                        <l.icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{l.label}</div>
                        <div className="truncate text-sm font-medium text-foreground">{l.value}</div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Sunandha Mani Vajrapu. Crafted with care.</div>
          <div className="font-mono">Designed & Developed by Sunandha Mani Vajrapu</div>
        </footer>
      </div>
    </section>
  );
}
