import { companyWork, personalProjects } from "@/utils/data/projects-data";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";
import { CompanyWorkCard, ProjectCard } from "./project-card";

function GroupLabel({ children }) {
  return (
    <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
      {children}
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </h3>
  );
}

const Projects = () => {
  return (
    <section id="work" className="border-t border-line py-16 lg:py-20">
      <SectionHeading
        index="02"
        eyebrow="Selected work"
        title="Things I've built."
        description="Independent projects I designed and shipped end to end, followed by my contributions to company products."
      />

      <GroupLabel>Independent projects</GroupLabel>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
        {personalProjects.map((project, i) => (
          <Reveal
            key={project.id}
            delay={i * 80}
            className={`h-full ${i === 2 ? "md:col-span-2" : ""}`}
          >
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12">
        <GroupLabel>Company contributions</GroupLabel>
        <Reveal>
          <CompanyWorkCard work={companyWork} />
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
