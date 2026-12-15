import { experiences } from "@/utils/data/experience";
import { chip } from "@/utils/ui";
import Image from "next/image";
import GlowCard from "../../helper/glow-card";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 lg:py-28">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Where I've been building."
        description="Product engineering inside a startup on one side, and client-facing operations and automation for a US-based team on the other."
      />

      <ol className="relative space-y-8 md:space-y-10">
        {/* Timeline rail */}
        <span
          className="rail-draw absolute left-[7px] top-3 bottom-3 hidden w-px bg-gradient-to-b from-accent via-accent/40 to-line md:block"
          aria-hidden="true"
        />

        {experiences.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 100} className="relative md:pl-12">
            <span
              className="absolute left-0 top-7 hidden h-[15px] w-[15px] rounded-full border-2 border-accent bg-ink md:block"
              aria-hidden="true"
            />
            <GlowCard identifier={`experience-${item.id}`}>
              <div className="relative p-6 md:p-8">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-8">
                  <div className="flex items-start gap-4">
                    {item.logo && (
                      <span
                        className={`flex h-14 shrink-0 items-center justify-center rounded-lg px-3 py-2 ring-1 md:h-16 ${
                          item.logo.tile === "light" ? "bg-[#f5f3ef] ring-white/10" : "bg-ink ring-line-strong"
                        }`}
                      >
                        <Image
                          src={item.logo.src}
                          alt={`${item.company} logo`}
                          width={item.logo.width}
                          height={item.logo.height}
                          className="h-full w-auto max-w-[7.5rem] object-contain"
                        />
                      </span>
                    )}
                    <div>
                    <h3 className="text-xl font-semibold tracking-tight text-fg md:text-2xl">{item.company}</h3>
                    <p className="mt-1 text-base text-accent">{item.role}</p>
                    </div>
                  </div>
                  <div className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-faint md:pt-1.5 md:text-right">
                    <p>{item.duration}</p>
                    <p className="mt-1">{item.location}</p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">{item.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-fg/85 md:text-[15px]">
                      <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools and focus areas">
                  {item.tags.map((tag) => (
                    <li key={tag} className={chip}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
