import { achievements, certifications, educations } from "@/utils/data/educations";
import { capabilityGroups, techStack } from "@/utils/data/skills";
import { TechPill } from "@/utils/tech-icons";
import { FiCode, FiCpu, FiSettings, FiUsers } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

const ICONS = {
  engineering: FiCode,
  ai: FiCpu,
  client: FiUsers,
  operations: FiSettings,
};

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-faint";

function Capabilities() {

  return (
    <section id="capabilities" className="border-t border-line py-16 lg:py-20">
      <SectionHeading
        index="03"
        eyebrow="Capabilities"
        title="What I bring."
        description="I build for reuse, and use AI coding tools (Claude Code, Cursor, Lovable, Antigravity) to prototype quickly, then review and test what they produce before it ships."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {capabilityGroups.map((group, i) => {
          const Icon = ICONS[group.id];
          return (
            <Reveal
              key={group.id}
              delay={i * 60}
              className="group rounded-2xl border border-line bg-surface/40 p-6 transition-colors duration-300 hover:border-line-strong"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-accent"
                >
                  <Icon size={16} aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-fg">{group.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{group.summary}</p>
              <ul className="mt-4 space-y-2">
                {group.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-fg/85">
                    <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12">
        <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Tech stack
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </h3>
        <dl className="divide-y divide-line border-y border-line">
          {techStack.map((cat) => (
            <div
              key={cat.id}
              className="grid grid-cols-1 gap-3 py-4 md:grid-cols-[13rem_1fr] md:items-center md:gap-8"
            >
              <dt className="text-sm font-medium text-fg">{cat.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2" aria-label={cat.title}>
                  {cat.items.map((item) => (
                    <li key={item}>
                      <TechPill name={item} />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Education &amp; achievements
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </h3>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {educations.map((edu) => (
            <li key={edu.id} className="flex flex-col bg-ink p-6">
              <p className={label}>{edu.university ? "Graduation" : edu.title.split(" – ")[0]}</p>
              <p className="mt-3 text-[15px] font-medium leading-snug text-fg">
                {edu.university ? edu.title : edu.title.split(" – ")[1]}
              </p>
              <p className="mt-1.5 text-sm text-muted">
                {edu.institution}
                {edu.university ? ` · ${edu.university}` : ""}
              </p>
              <div className="flex-1" aria-hidden="true" />
              <p className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="text-muted">{edu.university ? `Completed ${edu.completed}` : edu.completed}</span>
                <span className="font-medium text-accent">{edu.score}</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          <div className="bg-ink p-6">
            <p className={label}>Problem solving</p>
            <div className="mt-3 flex gap-10">
              {achievements.map((a) => (
                <div key={a.id}>
                  <p className="text-2xl font-semibold tracking-tight text-fg">{a.value}</p>
                  <p className="mt-1 text-sm text-muted">{a.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-ink p-6">
            <p className={label}>Certifications</p>
            <ul className="mt-3 space-y-3">
              {certifications.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-fg">{c.title}</span>
                  <span className="shrink-0 text-muted">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Capabilities;
