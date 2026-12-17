import { TechIcons, TechPill } from "@/utils/tech-icons";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import DetailsDialog from "../../helper/details-dialog";
import Spotlight from "../../helper/spotlight";

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-faint";

function ProjectLink({ href, label: text, icon: Icon, name }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
    >
      <Icon size={15} aria-hidden="true" />
      {text}
      <span className="sr-only"> for {name} (opens in a new tab)</span>
    </a>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((point) => (
        <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-fg/85">
          <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  );
}

function ProjectDetails({ project }) {
  return (
    <div className="space-y-7">
      <div>
        <p className={label}>Problem</p>
        <p className="mt-2 text-[15px] leading-relaxed text-fg/90">{project.problem}</p>
      </div>
      <div>
        <p className={label}>My role</p>
        <p className="mt-2 text-[15px] leading-relaxed text-fg/90">{project.details.role}</p>
      </div>
      <div>
        <p className={`${label} mb-3`}>Technical approach</p>
        <Bullets items={project.details.approach} />
      </div>
      <div>
        <p className={`${label} mb-3`}>Decisions</p>
        <Bullets items={project.details.decisions} />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
        <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
          {project.tools.map((tool) => (
            <li key={tool}>
              <TechPill name={tool} />
            </li>
          ))}
        </ul>
      </div>
      {(project.demo || project.code) && (
        <div className="flex items-center gap-5">
          <ProjectLink href={project.demo} label="Live demo" icon={FiArrowUpRight} name={project.name} />
          <ProjectLink href={project.code} label="GitHub" icon={FiGithub} name={project.name} />
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project, index }) {
  return (
    <Spotlight
      as="article"
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface md:p-7"
    >
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-faint">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
        <span className="text-accent">Independent project</span>
      </div>

      <h4 className="mt-4 text-xl font-semibold tracking-tight text-fg md:text-2xl">{project.name}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-fg/85 line-clamp-3">{project.solution}</p>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        <span className="text-faint">My part · </span>
        {project.contribution}
      </p>

      <div className="mt-5">
        <TechIcons names={project.tools} label={`${project.name} technology stack`} />
      </div>

      <div className="flex-1" aria-hidden="true" />
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
        <DetailsDialog
          label="View details"
          title={project.name}
          subtitle={project.solution}
          triggerClassName="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ProjectDetails project={project} />
        </DetailsDialog>
        <ProjectLink href={project.demo} label="Live demo" icon={FiArrowUpRight} name={project.name} />
        <ProjectLink href={project.code} label="GitHub" icon={FiGithub} name={project.name} />
      </div>
    </Spotlight>
  );
}

export function CompanyWorkCard({ work }) {
  return (
    <article className="rounded-2xl border border-line bg-surface/30 p-6 md:p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cool">{work.company}</p>
          <h4 className="mt-2 text-xl font-semibold tracking-tight text-fg">{work.title}</h4>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{work.description}</p>
        </div>
        <p className="shrink-0 rounded-md border border-line px-2.5 py-1 text-xs text-faint md:mt-1">{work.note}</p>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {work.items.map((item) => (
          <li key={item.title} className="bg-ink/80 p-5">
            <p className="text-sm font-medium text-fg">{item.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
        {work.tools.map((tool) => (
          <li key={tool}>
            <TechPill name={tool} size={14} />
          </li>
        ))}
      </ul>
    </article>
  );
}
