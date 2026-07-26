import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight, Sparkles, Code2, Brain, Rocket, Terminal, Cpu, Database, Layers } from "lucide-react";
import { profile, stats, skills, experience, projects, education } from "@/data/portfolio";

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
      {/* Background layers */}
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
    { href: "#projects", label: "Projects" },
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
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition hover:glow-primary"
        >
          Let's talk <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center px-6 pt-32">
      {/* Floating orbs */}
      <div className="absolute right-[10%] top-[20%] h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute left-[5%] bottom-[15%] h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "-4s" }} />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <motion.div {...fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Available for AI engineering roles
          </motion.div>

          <motion.h1 {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }} className="text-5xl font-semibold leading-[1.05] md:text-7xl lg:text-8xl">
            Building the <br />
            <span className="text-gradient">AI layer</span> <br />
            of the web.
          </motion.h1>

          <motion.p {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I'm <span className="text-foreground font-medium">{profile.name}</span> — an {profile.title.toLowerCase()} shipping production LLM systems with Gemini, BERT, and voice agents. Turning models into products people pay for.
          </motion.p>

          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.25 }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:glow-primary">
              View my work
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-3 text-sm font-medium backdrop-blur hover:bg-white/5">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-3 text-sm font-medium backdrop-blur hover:bg-white/5">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </motion.div>

          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.35 }} className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {profile.location}</span>
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {profile.email}</span>
          </motion.div>
        </div>

        {/* Right visual: rotating tech ring */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <div className="absolute inset-0 rounded-full border border-border animate-spin-slow" />
          <div className="absolute inset-6 rounded-full border border-border/60 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "36s" }} />
          <div className="absolute inset-12 rounded-full border border-border/40 animate-spin-slow" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="glass grid h-40 w-40 place-items-center rounded-full">
              <div className="text-center">
                <div className="font-mono text-xs text-primary">&lt;llm/&gt;</div>
                <div className="mt-1 font-display text-2xl font-bold text-gradient">AI</div>
                <div className="font-mono text-[10px] text-muted-foreground">Engineer</div>
              </div>
            </div>
          </div>
          {["Gemini", "BERT", "VAPI", "n8n", "FastAPI", "Next.js"].map((t, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const r = 46;
            return (
              <div
                key={t}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ transform: `translate(calc(-50% + ${Math.cos(angle) * r}%), calc(-50% + ${Math.sin(angle) * r}%))` }}
              >
                <span className="glass rounded-full px-3 py-1 font-mono text-[11px]">{t}</span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="glass flex items-center gap-8 rounded-2xl px-8 py-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl font-bold text-gradient">{s.value}</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </div>
          ))}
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
        <div className="grid gap-8 md:grid-cols-3">
          <motion.p {...fadeUp} className="text-lg leading-relaxed text-muted-foreground md:col-span-2">
            {profile.about}
          </motion.p>
          <motion.div {...fadeUp} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 text-primary"><Rocket className="h-4 w-4" /> <span className="font-mono text-xs uppercase tracking-wider">Currently</span></div>
            <p className="mt-3 text-sm text-muted-foreground">
              Interning at <span className="text-foreground">Canovet</span> and building at <span className="text-foreground">Hubbl</span>. Wrapping up B.Tech in AI/ML at Silver Oak University.
            </p>
          </motion.div>
        </div>

        {/* Feature cards */}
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
        <SectionHeader eyebrow="02 — Experience" title="Where I've been building." />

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
  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="03 — Projects" title="Selected work." sub="Production LLM systems, monetized AI apps, and full-stack platforms." />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article key={p.name} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.08 }} className="glass group relative flex flex-col overflow-hidden rounded-3xl p-8 transition hover:border-primary/40">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition group-hover:bg-primary/20" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-accent">{p.tag} · {p.period}</div>
                  <h3 className="mt-2 text-2xl font-semibold">{p.name}</h3>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/50 transition group-hover:border-primary/40 group-hover:text-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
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
          ))}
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
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div {...fadeUp} className="glass relative overflow-hidden rounded-3xl p-12 text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: "var(--grad-hero)" }} />
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <span className="h-px w-8 bg-primary" /> 06 — Contact
            </div>
            <h2 className="text-4xl font-semibold md:text-6xl">
              Have an idea worth <br /> <span className="text-gradient">shipping?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              I'm open to AI engineering roles, freelance builds, and interesting collaborations. Fastest way to reach me is email.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:glow-primary">
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-6 py-3 text-sm">
                <Phone className="h-4 w-4" /> {profile.phone}
              </a>
            </div>
            <div className="mt-8 flex justify-center gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary/60 hover:text-primary"><Github className="h-4 w-4" /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary/60 hover:text-primary"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} {profile.name}. Built with care in Ahmedabad.</div>
        <div className="font-mono">designed & engineered end-to-end</div>
      </div>
    </footer>
  );
}
