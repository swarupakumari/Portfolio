import Reveal from "./reveal";

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <Reveal className="mb-10 lg:mb-14 max-w-2xl">
      <p className="font-mono text-xs tracking-[0.18em] uppercase text-accent flex items-center gap-3">
        <span className="text-faint">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-fg text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base md:text-lg leading-relaxed text-muted text-pretty">
          {description}
        </p>
      )}
    </Reveal>
  );
}
