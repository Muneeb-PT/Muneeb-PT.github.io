import { Page, PageHeader, SectionHead } from "../components/ui/Primitives";
import { Footer } from "../components/layout/Footer";
import { timeline, credentials } from "../data/journey";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Journey() {
  usePageMeta(
    "Journey & Credentials — Mohammed Muneeb PT",
    "Education, internships, verified learning, certifications and leadership experience of Mohammed Muneeb PT.",
  );

  return (
    <>
      <Page>
        <PageHeader
          eyebrow="/journey"
          title="Learning, experience & credentials"
          lede="A record of what I've studied, built, completed and contributed to — with team work and academic projects labelled clearly."
        />

        <section className="mb-16">
          <SectionHead eyebrow="experience / 01" title="Internship & leadership" />
          <div className="relative pl-7">
            <span aria-hidden className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-border" />
            <div className="flex flex-col gap-9">
              {timeline.map((entry, i) => (
                <article key={entry.hash} className="relative">
                  <span aria-hidden className={"absolute -left-7 top-1 h-3 w-3 rounded-full border-2 bg-bg " + (i === 0 ? "border-accent" : "border-border")} />
                  <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-[16.5px] font-sans font-semibold text-text">{entry.title}</h3>
                    <span className="font-mono text-[12px] text-text-dim">{entry.date}</span>
                  </div>
                  <div className="mb-2.5 text-[13px] text-text-dim">{entry.org}</div>
                  <ul className="flex flex-col gap-1.5">
                    {entry.points.map((point) => (
                      <li key={point} className="relative pl-4 text-[13.5px] text-text-muted">
                        <span className="absolute left-0 text-text-dim">–</span>{point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16">
          <SectionHead eyebrow="credentials / 02" title="Certifications & learning" />
          <p className="mb-6 max-w-[68ch] text-[13.5px] leading-relaxed text-text-muted">This list includes completed courses and credentials. A course result is not described as a certification unless a certificate was earned. The freeCodeCamp profile link provides public verification for the Responsive Web Design certification.</p>
          <div className="grid gap-8 sm:grid-cols-2">
            <CredentialColumn title="certifications & courses" items={credentials.certifications} />
            <CredentialColumn title="education" items={credentials.education} />
          </div>
        </section>

        <section>
          <SectionHead eyebrow="recognition / 03" title="Awards & achievements" />
          <div className="max-w-[58rem]">
            <CredentialColumn title="selected recognition" items={credentials.achievements} />
          </div>
        </section>
      </Page>
      <Footer />
    </>
  );
}

function CredentialColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; year: string; href?: string }[];
}) {
  return (
    <div>
      <h3 className="mb-3 font-mono text-[12.5px] text-text-dim">{title}</h3>
      <ul className="flex flex-col">
        {items.map((item, i) => (
          <li key={item.label} className={"flex items-baseline justify-between gap-3 py-2.5 text-[13px] text-text-muted " + (i !== 0 ? "border-t border-border-soft" : "")}>
            <span>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-accent">{item.label} ↗</a> : item.label}</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-text-dim">{item.year}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
