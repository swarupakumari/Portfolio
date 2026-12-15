import { personalProjects, professionalProjects } from "@/utils/data/projects-data";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";
import { PersonalProjectCard, ProfessionalProjectCard } from "./project-card";

function GroupHeader({ label, title, note }) {
  return (
    <Reveal className="mb-6 flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{label}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg md:text-2xl">{title}</h3>
      </div>
      <p className="max-w-md text-sm leading-relaxed text-muted sm:text-right">{note}</p>
    </Reveal>
  );
}

const Projects = () => {
  return (
    <section id="projects" className="border-t border-line py-20 lg:py-28">
      <SectionHeading
        index="03"
        eyebrow="Work"
        title="Company products and personal builds."
        description="Two kinds of work, kept apart on purpose: products I contributed to as part of a team, and projects I designed and built on my own."
      />

      <div className="space-y-16 lg:space-y-20">
        <div id="company-work">
          <GroupHeader
            label="A · Professional"
            title="Company products"
            note="Built with the Arna Intelligence team. These products belong to the company; each card describes my part."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {professionalProjects.map((project, i) => (
              <Reveal key={project.id} delay={i * 80} className="h-full">
                <ProfessionalProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <div id="personal-projects">
          <GroupHeader
            label="B · Personal"
            title="Independent projects"
            note="Designed, built and shipped by me, end to end."
          />
          <div className="space-y-5 lg:space-y-6">
            {personalProjects.map((project, i) => (
              <Reveal key={project.id} delay={i * 60}>
                <PersonalProjectCard project={project} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
