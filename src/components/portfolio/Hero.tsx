import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight, Github, Code2, Terminal, Globe, Sparkles, Braces, Database, Play,
} from "lucide-react";

/**
 * Cinematic hero:
 *  - Two large glass doors open outward on mount to reveal the workspace scene.
 *  - Behind doors: floating code windows (React, Node terminal, GitHub, browser),
 *    orbiting tech icons, particles, animated mesh, light rays.
 *  - Title / subtitle / CTAs animate up as doors open.
 */
export function Hero() {
  const [opened, setOpened] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Parallax on mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const tX = useTransform(sx, (v) => v * 18);
  const tY = useTransform(sy, (v) => v * 18);
  const tX2 = useTransform(sx, (v) => v * -10);
  const tY2 = useTransform(sy, (v) => v * -10);

  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 350);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <section
      id="home"
      ref={wrapRef}
      className="relative isolate mesh-bg overflow-hidden pt-28 pb-24 sm:pt-36 md:pt-44 md:pb-32"
    >
      {/* Animated mesh + light rays */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 animate-gradient-pan bg-[radial-gradient(1000px_600px_at_20%_10%,rgba(37,99,235,0.18),transparent),radial-gradient(900px_600px_at_85%_0%,rgba(20,184,166,0.16),transparent),radial-gradient(700px_500px_at_50%_100%,rgba(147,197,253,0.28),transparent)]" />
        <div className="absolute inset-0 opacity-[0.4] [background:repeating-linear-gradient(120deg,transparent_0_60px,rgba(37,99,235,0.05)_60px_61px)]" />
        {/* Floating blobs */}
        <motion.div style={{ x: tX, y: tY }} className="absolute -left-24 top-24 h-72 w-72 animate-blob bg-primary/15 blur-3xl" />
        <motion.div style={{ x: tX2, y: tY2 }} className="absolute -right-24 top-40 h-80 w-80 animate-blob bg-teal/15 blur-3xl" />
      </div>

      {/* Particles */}
      <Particles />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Copy */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={opened ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              Available for freelance & full-time roles
            </motion.div>

            <h1 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
              <WordReveal text="Sunandha Mani" delay={1.15} />
              <br />
              <WordReveal text="Vajrapu." delay={1.35} className="text-gradient animate-gradient-pan" />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={opened ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 1.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Full-Stack Developer building production-ready web applications
              and digital experiences for businesses worldwide — React,
              Node.js, TypeScript & modern stacks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={opened ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="#projects" variant="primary">
                View Projects <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="ghost">
                Hire Me
              </MagneticButton>
              <a
                href="https://github.com/sunandha165" 
                target="_blank"
                rel="noreferrer"
                className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-foreground/30 hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={opened ? { opacity: 1 } : {}}
              transition={{ delay: 2.0, duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
            >
              <Stat n="7+" l="Production Projects" />
<div className="h-6 w-px bg-border" />
<Stat n="50+" l="Users Tested" />
<div className="h-6 w-px bg-border" />
<Stat n="Founder" l="Omnexa Agency" />
            </motion.div>
          </div>

          {/* Doors + Scene */}
          <div className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] [perspective:1600px]">
              {/* Scene (behind doors) */}
              <motion.div
                initial={{ scale: 0.92, opacity: 0.4 }}
                animate={opened ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.9, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 overflow-hidden rounded-[36px]"
              >
                <WorkspaceScene tX={tX} tY={tY} tX2={tX2} tY2={tY2} />
              </motion.div>

              {/* Left door */}
              <Door side="left" open={opened} />
              {/* Right door */}
              <Door side="right" open={opened} />

              {/* Center seam gleam */}
              <AnimatePresence>
                {!opened && (
                  <motion.div
                    key="seam"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white to-transparent"
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}

/* — Door — */
function Door({ side, open }: { side: "left" | "right"; open: boolean }) {
  const isLeft = side === "left";
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: open ? (isLeft ? -102 : 102) : 0 }}
      transition={{ duration: 1.6, ease: [0.7, 0, 0.2, 1], delay: 0.35 }}
      style={{
        transformOrigin: isLeft ? "left center" : "right center",
        transformStyle: "preserve-3d",
      }}
      className={`absolute inset-y-0 ${isLeft ? "left-0 right-1/2" : "left-1/2 right-0"} rounded-[36px]`}
    >
      <div
        className={`glass-strong relative h-full w-full overflow-hidden ${
          isLeft ? "rounded-l-[36px] rounded-r-md" : "rounded-r-[36px] rounded-l-md"
        }`}
      >
        {/* Door pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/30 to-white/60" />
        <div className="absolute inset-0 opacity-60 [background:repeating-linear-gradient(45deg,transparent_0_16px,rgba(37,99,235,0.05)_16px_17px)]" />
        {/* Vertical light streak */}
        <div className="absolute inset-y-0 left-1/2 w-24 -translate-x-1/2 bg-gradient-to-b from-white/70 via-white/10 to-white/40 blur-2xl" />
        {/* Handle */}
        <div
          className={`absolute top-1/2 h-16 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-foreground/60 to-foreground/20 shadow ${
            isLeft ? "right-3" : "left-3"
          }`}
        />
        {/* Emblem */}
        {isLeft && (
          <div className="absolute left-6 top-6 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" /> Studio
          </div>
        )}
        {!isLeft && (
          <div className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            v1.0 — 2026
          </div>
        )}
        {/* Reflection sweep */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-70 animate-[shine_5s_ease-in-out_infinite]" />
        </div>
      </div>
    </motion.div>
  );
}

/* — Workspace scene behind doors — */
function WorkspaceScene({ tX, tY, tX2, tY2 }: any) {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-white via-[#F4F7FA] to-white">
      {/* Backdrop light rays */}
      <div className="absolute inset-0 bg-[radial-gradient(500px_400px_at_50%_20%,rgba(37,99,235,0.18),transparent),radial-gradient(400px_300px_at_80%_80%,rgba(20,184,166,0.14),transparent)]" />
      <div className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(0deg,transparent_0_40px,rgba(17,24,39,0.03)_40px_41px)]" />

      {/* Orbiting tech ring */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[340px] w-[340px] animate-orbit">
          <div className="absolute inset-0 rounded-full border border-primary/15" />
          {[
            { i: <ReactLogo />, a: 0 },
            { i: <NodeLogo />, a: 60 },
            { i: <Database className="h-4 w-4 text-emerald-600" />, a: 120 },
            { i: <Braces className="h-4 w-4 text-primary" />, a: 180 },
            { i: <Terminal className="h-4 w-4 text-foreground/70" />, a: 240 },
            { i: <Globe className="h-4 w-4 text-teal" />, a: 300 },
          ].map((t, idx) => (
            <div
              key={idx}
              style={{
                transform: `rotate(${t.a}deg) translate(170px) rotate(-${t.a}deg)`,
              }}
              className="absolute left-1/2 top-1/2 -ml-4 -mt-4 grid h-8 w-8 place-items-center rounded-full bg-white shadow-soft"
            >
              <div className="animate-orbit-reverse">{t.i}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Windows */}
      <motion.div style={{ x: tX, y: tY }} className="absolute left-4 top-6 w-[68%]">
        <Window title="App.tsx — VS Code" accent="primary">
          <pre className="font-mono text-[10.5px] leading-relaxed text-foreground/80">
{`import { motion } from "framer-motion";

export function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1>Ship production apps.</h1>
    </motion.section>
  );
}`}
          </pre>
        </Window>
      </motion.div>

      <motion.div style={{ x: tX2, y: tY2 }} className="absolute right-3 top-28 w-[58%]">
        <Window title="~ node server" accent="teal" mono>
          <div className="font-mono text-[10px] leading-relaxed text-foreground/80">
            <div><span className="text-teal">➜</span> <span className="text-primary">omnexa</span> npm run dev</div>
            <div className="text-muted-foreground">▲ Next 15.0.0 — ready in 812ms</div>
            <div className="text-emerald-600">✓ Compiled successfully</div>
            <div className="text-muted-foreground">◐ Listening on http://localhost:3000</div>
            <div><span className="text-primary">GET</span> / 200 <span className="text-muted-foreground">18ms</span></div>
            <div><span className="text-primary">GET</span> /api/projects 200 <span className="text-muted-foreground">42ms</span></div>
          </div>
        </Window>
      </motion.div>

      <motion.div style={{ x: tX, y: tY2 }} className="absolute bottom-6 left-8 w-[62%]">
        <Window title="github.com/sunandha" accent="foreground" icon={<Github className="h-3 w-3" />}>
          <div className="space-y-1.5">
            <RepoRow name="omnexa-agency" lang="TypeScript" stars={128} />
            <RepoRow name="mern-ecommerce" lang="JavaScript" stars={94} />
            <RepoRow name="netflix-saas" lang="TypeScript" stars={76} />
          </div>
        </Window>
      </motion.div>

      {/* Floating small chips */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute right-6 bottom-24 flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-medium"
      >
        <Play className="h-3 w-3 text-primary" /> 60 FPS
      </motion.div>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute left-3 top-56 flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-medium"
      >
        <Code2 className="h-3 w-3 text-teal" /> Clean architecture
      </motion.div>
    </div>
  );
}

function Window({
  title, children, accent = "primary", mono, icon,
}: {
  title: string; children: React.ReactNode;
  accent?: "primary" | "teal" | "foreground"; mono?: boolean; icon?: React.ReactNode;
}) {
  const accentColor =
    accent === "primary" ? "bg-primary/70" : accent === "teal" ? "bg-teal/70" : "bg-foreground/60";
  return (
    <div className="glass-strong overflow-hidden rounded-xl">
      <div className="flex items-center gap-2 border-b border-white/60 bg-white/50 px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-rose-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className={`ml-2 h-1 w-1 rounded-full ${accentColor}`} />
        <span className="ml-1 flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
          {icon}
          {title}
        </span>
      </div>
      <div className={`p-3 ${mono ? "bg-white/40" : "bg-white/30"}`}>{children}</div>
    </div>
  );
}

function RepoRow({ name, lang, stars }: { name: string; lang: string; stars: number }) {
  return (
    <div className="flex items-center justify-between text-[10.5px]">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        <span className="font-mono font-medium text-foreground">{name}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <span>{lang}</span>
        <span>★ {stars}</span>
      </div>
    </div>
  );
}

function ReactLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-4 w-4 text-sky-500">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="16" cy="16" rx="11" ry="4.2" />
        <ellipse cx="16" cy="16" rx="11" ry="4.2" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="11" ry="4.2" transform="rotate(120 16 16)" />
      </g>
      <circle cx="16" cy="16" r="1.6" fill="currentColor" />
    </svg>
  );
}
function NodeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-600" fill="currentColor">
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3 6.9 3.8v7.8L12 19.7 5.1 15.9V8.1L12 4.3Z"/>
    </svg>
  );
}

/* — Small helpers — */
function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-lg font-semibold text-foreground">{n}</span>
      <span className="text-xs">{l}</span>
    </div>
  );
}

function WordReveal({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pr-2 align-bottom">
          <motion.span
            initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: delay + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function MagneticButton({
  href, children, variant = "primary",
}: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15 });
  const sy = useSpring(y, { stiffness: 180, damping: 15 });

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full px-5 text-sm font-medium transition-shadow";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground shadow-soft hover:shadow-elevated"
      : "glass text-foreground hover:shadow-soft";

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`${base} ${styles}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </motion.a>
  );
}

function Particles() {
  const dots = Array.from({ length: 22 });
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {dots.map((_, i) => {
        const size = 3 + (i % 5);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 7) * 0.4;
        return (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0], y: [-10, -60] }}
            transition={{ duration: 6 + (i % 5), delay, repeat: Infinity, ease: "easeInOut" }}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background: i % 3 === 0 ? "rgba(37,99,235,0.35)" : "rgba(20,184,166,0.35)",
            }}
            className="absolute rounded-full blur-[1px]"
          />
        );
      })}
    </div>
  );
}
