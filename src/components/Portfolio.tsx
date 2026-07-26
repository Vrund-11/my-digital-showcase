import { lazy, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight, Sparkles, Code2, Brain, Rocket, Terminal, Cpu, Database, Layers, Send } from "lucide-react";
import { profile, stats, skills, experience, projects, education } from "@/data/portfolio";
import { ClientOnly } from "@/components/three/ClientCanvas";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));
const CubeScene = lazy(() => import("@/components/three/CubeScene"));
const PlanetScene = lazy(() => import("@/components/three/PlanetScene"));
const FoxScene = lazy(() => import("@/components/three/FoxScene"));

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const categoryIcons: Record<string, typeof Brain> = {
  "LLMs & Models": Brain,
  "AI Frameworks": Sparkles,
  "Backend for AI": Terminal,
  Frontend: Layers,
  "Databases & Caching": Database,
  Tools: Cpu,
};

export default function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10" style={{ background: "var(--grad-hero)" }} />
      <div className="pointer-events-none fixed inset-0 -z-10 grid-bg opacity-60" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background" />

      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const links = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(96%,900px)]">
      <nav className="glass flex items-center justify-between rounded-full px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-bold">V</span>
          <span className="hidden sm:inline">Vrund.</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3 py-1.5 text-muted-foreground transition hover:text-foreground hover:bg-white/5">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition hover:glow-primary">
          Let's talk <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full">
      {/* Full-bleed 3D scene */}
      <div className="absolute inset-0">
        <ClientOnly>
          <HeroScene />
        </ClientOnly>
      </div>

      {/* Overlay copy — JS Mastery style pill + heading floating over the scene */}
      <div className="pointer-events-none absolute inset-x-0 top-32 z-10 flex justify-center px-6">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="pointer-events-auto flex items-center gap-3 rounded-full glass px-4 py-2 text-sm">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-bold">V</span>
          <span className="text-muted-foreground">
            Hi, I'm <span className="font-medium text-foreground">{profile.name}</span> <span className="text-primary">👋</span>
          </span>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-48 z-10 flex justify-center px-6 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
          An <span className="text-gradient">AI Engineer</span> <br /> building products with LLMs.
        </motion.h1>
      </div>

      {/* Bottom CTA row */}
      <div className="absolute inset-x-0 bottom-10 z-10 flex flex-col items-center gap-4 px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-3">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:glow-primary">
            View my work <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </motion.div>

        <div className="glass hidden items-center gap-8 rounded-2xl px-8 py-3 md:flex">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-xl font-bold text-gradient">{s.value}</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2">
        <div className="mx-auto h-8 w-5 rounded-full border border-border p-1">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <motion.div {...fadeUp} className="mb-14 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
        <span className="h-px w-8 bg-primary" /> {eyebrow}
      </div>
      <h2 className="text-4xl font-semibold md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="01 — About" title="Turning frontier models into shipped products." />

        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <motion.div {...fadeUp}>
            <p className="text-lg leading-relaxed text-muted-foreground">{profile.about}</p>
            <div className="mt-6 glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-primary"><Rocket className="h-4 w-4" /> <span className="font-mono text-xs uppercase tracking-wider">Currently</span></div>
              <p className="mt-3 text-sm text-muted-foreground">
                Interning at <span className="text-foreground">Canovet</span> and building at <span className="text-foreground">Hubbl</span>. Wrapping up B.Tech in AI/ML at Silver Oak University.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="glass relative h-[380px] overflow-hidden rounded-3xl">
            <ClientOnly>
              <CubeScene />
            </ClientOnly>
            <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">interactive · drag</div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            { icon: Brain, title: "LLM Systems", desc: "Zero-SDK Gemini pipelines, structured JSON outputs, async fire-and-forget flows." },
            { icon: Code2, title: "Full-Stack", desc: "Next.js 14, Hono, FastAPI, PostgreSQL, Redis — end-to-end product engineering." },
            { icon: Sparkles, title: "Product Craft", desc: "Shipped monetized AI apps — from prompt design to billing and delivery." },
          ].map((f, i) => (
            <motion.div key={f.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="glass group rounded-2xl p-6 transition hover:border-primary/40">
              <f.icon className="h-6 w-6 text-primary transition group-hover:scale-110" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="02 — Experience" title="Work Experience." sub="What I've built and shipped over the years." />

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:left-1/2" />
          <div className="space-y-12">
            {experience.map((exp, i) => (
              <motion.div key={exp.company} {...fadeUp} className={`relative grid gap-6 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`}>
                <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-primary glow-primary md:left-1/2" />
                <div className="pl-12 md:pl-0 md:pr-12">
                  <div className="font-mono text-xs uppercase tracking-widest text-primary">{exp.period}</div>
                  <h3 className="mt-2 text-2xl font-semibold">{exp.role}</h3>
                  <div className="mt-1 text-lg text-muted-foreground">{exp.company} · <span className="text-sm">{exp.location}</span></div>
                </div>
                <div className="glass rounded-2xl p-6">
                  <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState(0);
  const p = projects[active];
  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="03 — Work" title="My Projects." sub="Following projects showcase my skills through real-world examples. Each reflects my ability to solve complex problems and ship production systems." />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          {/* Planet */}
          <div className="glass relative h-[440px] overflow-hidden rounded-3xl">
            <ClientOnly>
              <PlanetScene />
            </ClientOnly>
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 p-4">
              {projects.map((pr, i) => (
                <button key={pr.name} onClick={() => setActive(i)} className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition ${i === active ? "bg-primary text-primary-foreground glow-primary" : "glass text-muted-foreground hover:text-foreground"}`}>
                  {pr.name}
                </button>
              ))}
            </div>
          </div>

          {/* Detail */}
          <motion.article key={p.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="glass rounded-3xl p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent">{p.tag} · {p.period}</div>
            <h3 className="mt-2 text-3xl font-semibold">{p.name}</h3>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {p.bullets.map((b, j) => (
                <li key={j} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full border border-border bg-card/50 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">{t}</span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="04 — Stack" title="Tools of the trade." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = categoryIcons[group.category] ?? Cpu;
            return (
              <motion.div key={group.category} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 3) * 0.06 }} className="glass rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display font-semibold">{group.category}</h3>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((s) => (
                    <li key={s} className="rounded-full border border-border bg-card/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">{s}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="05 — Education" title="Foundations." />
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((e) => (
            <motion.div key={e.degree} {...fadeUp} className="glass flex items-start justify-between gap-4 rounded-2xl p-6">
              <div>
                <h3 className="text-lg font-semibold">{e.degree}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
              </div>
              <span className="font-mono text-xs text-primary">{e.period}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [intensity, setIntensity] = useState(0);
  const bump = () => { setIntensity(1); setTimeout(() => setIntensity(0), 400); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name || "your site"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="06 — Contact" title="Get in touch." sub="Have an idea worth shipping? Send a note — fastest way to reach me is email." />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-stretch">
          <motion.form {...fadeUp} onSubmit={submit} className="glass space-y-5 rounded-3xl p-8">
            <label className="block">
              <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Your name</span>
              <input required value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); bump(); }} placeholder="What's your good name?" className="w-full rounded-xl border border-border bg-card/40 px-4 py-3 text-sm outline-none transition focus:border-primary/60" />
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Your email</span>
              <input required type="email" value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); bump(); }} placeholder="you@example.com" className="w-full rounded-xl border border-border bg-card/40 px-4 py-3 text-sm outline-none transition focus:border-primary/60" />
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Your message</span>
              <textarea required rows={5} value={form.message} onChange={(e) => { setForm({ ...form, message: e.target.value }); bump(); }} placeholder="Let me know how I can help…" className="w-full resize-none rounded-xl border border-border bg-card/40 px-4 py-3 text-sm outline-none transition focus:border-primary/60" />
            </label>
            <button type="submit" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:glow-primary">
              Send message <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {profile.email}</span>
              <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {profile.phone}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {profile.location}</span>
            </div>
          </motion.form>

          <motion.div {...fadeUp} className="glass relative min-h-[440px] overflow-hidden rounded-3xl">
            <ClientOnly>
              <FoxScene intensity={intensity} />
            </ClientOnly>
            <div className="pointer-events-none absolute bottom-4 left-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">reacts as you type</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} {profile.name}. Built with care in Ahmedabad.</div>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary"><Github className="h-4 w-4" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary"><Linkedin className="h-4 w-4" /></a>
          <a href={`mailto:${profile.email}`} className="hover:text-primary"><Mail className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}
