import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import GlowCard from "../../helper/glow-card";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

function Points({ items }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
      {items.map((point) => (
        <li key={point} className="flex gap-3 text-sm leading-relaxed text-fg/85 md:text-[15px]">
          <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  );
}

function Engagement({ item }) {
  return (
    <li className="relative pl-4 md:pl-8">
      {/* Connector from the employer to this client engagement */}
      <span className="absolute left-0 top-0 h-9 w-3 rounded-bl-lg border-b border-l border-line-strong md:w-6" aria-hidden="true" />

      <div className="rounded-xl border border-line bg-ink/60 p-4 md:p-6">
        <p className="inline-flex items-start gap-2 rounded-md border border-cool/40 bg-cool/[0.06] px-2 py-1 font-mono text-[10px] leading-relaxed md:text-[10.5px] uppercase tracking-[0.12em] text-cool">
          <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-cool" aria-hidden="true" />
          {item.label}
        </p>

        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 shrink-0 items-center justify-center rounded-lg bg-[#f5f3ef] px-2.5 py-1.5 ring-1 ring-white/10">
              <Image
                src={item.logo.src}
                alt={`${item.client} logo`}
                width={item.logo.width}
                height={item.logo.height}
                className="h-full w-auto max-w-[5.5rem] object-contain"
              />
            </span>
            <div>
              <h4 className="text-lg font-semibold tracking-tight text-fg">{item.client}</h4>
              <p className="mt-0.5 text-sm text-accent">{item.focus}</p>
            </div>
          </div>
          <div className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-faint md:pt-1 md:text-right">
            <p>{item.duration}</p>
            <p className="mt-1">{item.location}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted md:text-[15px]">{item.summary}</p>
        <div className="mt-4">
          <Points items={item.points} />
        </div>
      </div>
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-line py-16 lg:py-20">
      <SectionHeading
        index="01"
        eyebrow="Experience"
        title="Experience"
        description="Engineering delivery at Arna Intelligence, including a client-facing engagement with a US-based client."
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

                <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-relaxed text-muted md:text-base">
                  <span className="rounded-md border border-cool/40 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-cool">
                    {item.type}
                  </span>
                  {item.summary}
                </p>

                <div className="mt-5">
                  <Points items={item.points} />
                </div>

                {item.engagements?.length > 0 && (
                  <div className="mt-8">
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                      Client engagements in this role
                    </p>
                    <ul className="space-y-4">
                      {item.engagements.map((engagement) => (
                        <Engagement key={engagement.id} item={engagement} />
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
