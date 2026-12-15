import { chip } from "@/utils/ui";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import Spotlight from "../../helper/spotlight";

function ProjectLink({ href, label, icon: Icon, name }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
    >
      <Icon size={15} aria-hidden="true" />
      {label}
      <span className="sr-only"> for {name} (opens in a new tab)</span>
    </a>
  );
}

function Tools({ tools }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
      {tools.map((tool) => (
        <li key={tool} className={chip}>
          {tool}
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((point) => (
        <li key={point} className="flex gap-3 text-sm leading-relaxed text-fg/85">
          <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  );
}

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-faint";

export function ProfessionalProjectCard({ project }) {
  return (
    <Spotlight as="article" className="flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface/70">
      <p className="inline-flex w-fit items-center gap-2 rounded-md border border-line px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-cool" aria-hidden="true" />
        Company product · {project.company}
      </p>
      <h4 className="mt-5 text-xl font-semibold tracking-tight text-fg">{project.name}</h4>
      <p className="mt-1 text-sm text-cool">{project.tagline}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>

      <p className={`${label} mt-6 mb-3`}>{project.contributionsLabel || "My part"}</p>
      <Bullets items={project.contributions} />

      <div className="mt-auto pt-6">
        <Tools tools={project.tools} />
      </div>
    </Spotlight>
  );
}

export function PersonalProjectCard({ project, index }) {
  const hasLinks = Boolean(project.code || project.demo);

  return (
    <Spotlight as="article" className="group overflow-hidden rounded-2xl border border-line bg-surface/60 transition-colors duration-300 hover:border-line-strong hover:bg-surface">
      <span
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10 [&>*]:min-w-0">
        <div className="flex flex-col">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-faint">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
            <span className="text-accent">Personal project</span>
          </div>
          <h4 className="mt-5 text-2xl font-semibold tracking-tight text-fg md:text-3xl">{project.name}</h4>
          <p className="mt-1.5 text-[15px] text-muted">{project.tagline}</p>

          <div className="mt-6 rounded-xl border border-line bg-ink/50 p-4">
            <p className={label}>The problem</p>
            <p className="mt-2 text-[15px] leading-relaxed text-fg/90 text-pretty">{project.problem}</p>
          </div>

          <div className="mt-6 lg:mt-auto lg:pt-6">
            <Tools tools={project.tools} />
            {hasLinks && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ProjectLink href={project.demo} label="Live demo" icon={FiArrowUpRight} name={project.name} />
                <ProjectLink href={project.code} label="GitHub" icon={FiGithub} name={project.name} />
              </div>
            )}
          </div>
        </div>

        <div className="lg:border-l lg:border-line lg:pl-12">
          <p className={label}>What I built</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty md:text-base">{project.built}</p>
          <p className={`${label} mt-7 mb-3`}>Key functionality</p>
          <Bullets items={project.features} />
        </div>
      </div>
    </Spotlight>
  );
}
