import { skillGroups } from "@/utils/data/skills";
import { FiBookOpen, FiCode, FiCpu, FiDatabase, FiLayout, FiServer, FiTerminal, FiTool, FiZap } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";

const ICONS = {
  ai: FiCpu,
  languages: FiCode,
  frontend: FiLayout,
  backend: FiServer,
  databases: FiDatabase,
  tools: FiTool,
  automation: FiZap,
  aitools: FiTerminal,
  core: FiBookOpen,
};

function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 lg:py-28">
      <SectionHeading
        index="04"
        eyebrow="Technical skills"
        title="What I work with."
        description="The languages, frameworks and services I use to build applications, connect them to AI models and automate the work around them."
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = ICONS[group.id];
          return (
            <Reveal
              key={group.id}
              delay={(i % 3) * 60}
              className="group bg-ink p-6 transition-colors duration-300 hover:bg-surface md:p-7 sm:last:col-span-2 lg:last:col-span-1"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-accent transition-colors group-hover:border-accent/50">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <h3 className="text-base font-medium text-fg">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-white/[0.02] px-2.5 py-1 text-sm text-fg/85 transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>

    </section>
  );
}

export default Skills;
