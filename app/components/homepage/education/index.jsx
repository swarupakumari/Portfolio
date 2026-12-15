import { achievements, certifications, educations } from "@/utils/data/educations";
import { FiAward } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

function Education() {
  return (
    <section id="education" className="border-t border-line py-20 lg:py-28">
      <SectionHeading index="06" eyebrow="Education & achievements" title="Foundations." />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        {/* Education */}
        <div>
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Education</h3>
          <ol className="divide-y divide-line border-y border-line">
            {educations.map((edu, i) => (
              <Reveal as="li" key={edu.id} delay={i * 80} className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <p className="text-lg font-medium tracking-tight text-fg">{edu.institution}</p>
                  <p className="mt-1 text-sm text-muted">{edu.title}</p>
                </div>
                <div className="flex items-baseline gap-4 sm:flex-col sm:items-end sm:gap-1">
                  <p className="text-base font-medium text-accent">{edu.score}</p>
                  {edu.duration && (
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-faint">{edu.duration}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Achievements and certifications */}
        <div id="achievements" className="space-y-10">
          <div>
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Achievements</h3>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, i) => (
                <Reveal key={item.id} delay={i * 80} className="rounded-2xl border border-line bg-surface/60 p-5">
                  <p className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">{item.value}</p>
                  <p className="mt-2 text-sm leading-snug text-muted">{item.label}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((cert, i) => (
                <Reveal
                  as="li"
                  key={cert.id}
                  delay={i * 80}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface/60 p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-accent">
                    <FiAward size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-fg">{cert.title}</p>
                    <p className="mt-0.5 text-xs text-faint">{cert.issuer}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
