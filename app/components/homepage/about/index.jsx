import { personalData } from "@/utils/data/personal-data";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

const FACTS = [
  { label: "Focus", value: "Full-stack applications, AI integrations, RAG workflows, automation" },
  { label: "Core stack", value: "React.js, Node.js, Express.js, Python, MongoDB, LangChain" },
  { label: "Education", value: "B.Tech in Computer Science and Engineering, 2026 · CGPA 8.3" },
  { label: "Works with", value: "Engineering, product and business teams, including a US-based client" },
  { label: "Strengths", value: "Ownership, client communication, leading a team, clear documentation" },
];

function AboutSection() {
  return (
    <section id="about" className="border-t border-line py-20 lg:py-28">
      <SectionHeading index="01" eyebrow="About" title="From coursework to shipping real products." />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16 [&>*]:min-w-0">
        <div className="space-y-5">
          {personalData.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="text-base leading-relaxed text-muted md:text-lg text-pretty">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-line bg-surface/60 p-3 lg:sticky lg:top-24">
            <dl className="divide-y divide-line px-3 pt-2">
              {FACTS.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint pt-0.5">
                    {fact.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-fg/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutSection;
