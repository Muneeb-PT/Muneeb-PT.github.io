import { ArrowUpRight, Check, Code2, Copy, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button, Chip, SectionHead } from "../components/ui/Primitives";
import { ProjectCard } from "../components/ui/ProjectCard";
import { Footer } from "../components/layout/Footer";
import { Reveal } from "../components/ui/Reveal";
import { profile, currentlyList, social } from "../data/profile";
import { featuredProjects } from "../data/projects";
import { glanceStack } from "../data/stack";
import { leadershipPages, credentials } from "../data/journey";
import { usePageMeta } from "../hooks/usePageMeta";

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 py-2.5 font-mono text-[12px] text-text-muted transition-colors hover:border-accent-line hover:text-accent" aria-live="polite">
      {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy email</>}
    </button>
  );
}

export default function Home() {
  usePageMeta(
    "Mohammed Muneeb PT — Computer Science & Software Projects",
    "Portfolio of Mohammed Muneeb PT, B.Tech Computer Science and Engineering student at KMEA Engineering College. Explore software projects, credentials and learning journey.",
  );

  return (
    <>
      <section className="hero-section relative overflow-hidden border-b border-border-soft px-6 pb-16 pt-14 md:px-12 md:pb-24 md:pt-24">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-(--wide-max) gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div className="hero-copy">
            <p className="mb-5 inline-flex items-center rounded-full border border-border bg-raised/80 px-3 py-1.5 font-mono text-[11px] text-text-muted">
              Open to internships &amp; early-career opportunities
            </p>
            <p className="mb-4 font-mono text-[12px] uppercase tracking-[.16em] text-accent">{profile.location} <span className="text-text-dim">/</span> KMEA Engineering College</p>
            <h1 className="hero-title mb-6 max-w-[13ch] text-[42px] leading-[1.08] sm:text-[54px] lg:text-[60px]">
              Software projects. <span className="text-accent">Engineering mindset.</span>
            </h1>
            <p className="mb-8 max-w-[54ch] text-[16px] leading-relaxed text-text-muted">
              {profile.headline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/work"><span className="inline-flex items-center gap-2">Explore my work <ArrowUpRight size={15} /></span></Button>
              <Button href="/resume" variant="ghost">View résumé</Button>
              <Button href={`mailto:${profile.email}`} variant="ghost">Get in touch</Button>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-text-dim">
              <span className="inline-flex items-center gap-2"><Code2 size={13} className="text-accent" /> Learning by building</span>
              <span className="inline-flex items-center gap-2"><Sparkles size={13} className="text-accent" /> Evidence over claims</span>
              <a href="https://github.com/Muneeb-PT" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">GitHub profile <ArrowUpRight size={12} /></a>
            </div>
          </div>
          <figure className="hero-portrait-wrap mx-auto w-full max-w-[390px]">
            <div className="hero-portrait-frame">
              <img
                src={profile.avatar}
                alt="Mohammed Muneeb PT, Computer Science and Engineering student"
                width="360"
                height="480"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 font-mono text-[10px] text-text-dim">
              <span>MOHAMMED MUNEEB PT</span>
              <span>B.TECH CSE · KMEA</span>
            </figcaption>
          </figure>
        </div>
        <div className="hero-bottom-line" aria-hidden="true"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
      </section>

      <Reveal>
        <section className="border-b border-border-soft px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-(--wide-max)">
            <SectionHead eyebrow="about / 01" title="Curious by default. Practical by design." />
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <p className="max-w-[62ch] text-[15px] leading-[1.9] text-text-muted">{profile.bio}</p>
              <div className="rounded-lg border border-border bg-raised/80 p-6">
                <h3 className="mb-4 font-mono text-[12px] uppercase tracking-[.15em] text-text-dim">Currently exploring</h3>
                <ul className="flex flex-col">
                  {currentlyList.map((item, i) => (
                    <li key={item} className={"flex gap-2.5 py-3 text-[13.5px] text-text-muted " + (i !== 0 ? "border-t border-border-soft" : "")}>
                      <span className="text-accent">↳</span><span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-b border-border-soft px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-(--wide-max)">
            <SectionHead eyebrow="selected work / 02" title="Projects with something to show" action={{ label: "View all projects ↗", to: "/work" }} />
            <div className="grid gap-4 md:grid-cols-2">
              {featuredProjects.map((project, i) => <ProjectCard key={project.slug} project={project} compact delay={i * 80} />)}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {glanceStack.map((s) => <Chip key={s}>{s}</Chip>)}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-b border-border-soft px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-(--wide-max)">
            <SectionHead eyebrow="learning / 03" title="Courses & credentials" action={{ label: "View learning journey ↗", to: "/journey" }} />
            <div className="grid gap-3 sm:grid-cols-2">
              {credentials.certifications.slice(0, 4).map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4 rounded-lg border border-border bg-raised/60 p-4">
                  <span className="text-[13.5px] leading-relaxed text-text">{item.href ? <a className="underline decoration-border underline-offset-4 hover:text-accent" href={item.href} target="_blank" rel="noopener noreferrer">{item.label} ↗</a> : item.label}</span>
                  <span className="shrink-0 font-mono text-[11px] text-text-dim">{item.year}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px] text-text-dim">Selected credentials only. See the journey page for the wider learning and leadership record.</p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-b border-border-soft px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-(--wide-max)">
            <SectionHead eyebrow="beyond code / 04" title="Community & leadership" />
            <div className="grid gap-4 sm:grid-cols-2">
              {leadershipPages.map((page) => (
                <a key={page.slug} href={`/${page.slug}`} className="leadership-card group rounded-lg border border-border bg-raised/70 p-6">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: page.accent }} />
                    <span className="font-mono text-[12px] uppercase tracking-[.14em] text-text-dim">{page.name}</span>
                  </div>
                  <h3 className="mb-2 text-[16px] font-sans font-semibold text-text">{page.fullName}</h3>
                  <p className="text-[13.5px] leading-relaxed text-text-muted">{page.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] text-accent">Explore <ArrowUpRight size={13} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-16 md:px-12 md:py-20" id="connect">
          <div className="mx-auto max-w-(--wide-max)">
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[.16em] text-accent">contact / 05</p>
            <h2 className="mb-4 text-[30px] sm:text-[36px]">Let's talk about the work.</h2>
            <p className="mb-8 max-w-[56ch] text-[15.5px] text-text-muted">I'm interested in software engineering internships, practical learning opportunities and collaborative projects.</p>
            <div className="mb-4 flex flex-wrap items-center gap-3"><Button href={`mailto:${profile.email}`}>Email me <ArrowUpRight className="ml-1 inline" size={14} /></Button><CopyEmailButton /></div>
            <p className="mb-8 font-mono text-[12px] text-text-dim">{profile.email}</p>
            <div className="flex flex-wrap gap-2">
              {social.map((s) => <a key={s.handle} href={s.href} target="_blank" rel="noopener noreferrer" className="social-pill rounded-md border border-border px-3.5 py-2 font-mono text-[12px] text-text-muted">{s.label}<ArrowUpRight className="ml-1 inline" size={12} /></a>)}
            </div>
          </div>
        </section>
      </Reveal>

      <Footer />
    </>
  );
}
