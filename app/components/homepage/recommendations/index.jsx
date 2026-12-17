import { personalData } from "@/utils/data/personal-data";
import { recommendations } from "@/utils/data/recommendations";
import Image from "next/image";
import { FiArrowUpRight, FiLinkedin } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";
import DetailsDialog from "../../helper/details-dialog";
import Spotlight from "../../helper/spotlight";

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Emphasise exact phrases from the recommendation. Phrases that do not match
// the text exactly are simply not emphasised, so wording is never altered.
function Emphasised({ text, phrases = [] }) {
  const usable = phrases.filter((p) => p && text.includes(p));
  if (!usable.length) return text;

  const pattern = new RegExp(`(${usable.map(escapeRegExp).join("|")})`, "g");
  return text.split(pattern).map((part, i) =>
    usable.includes(part) ? (
      <strong key={i} className="font-medium text-fg">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function Avatar({ name, photo }) {
  if (photo) {
    return (
      <Image
        src={photo}
        alt={`Photo of ${name}`}
        width={56}
        height={56}
        className="h-10 w-10 shrink-0 rounded-full border border-line-strong object-cover"
      />
    );
  }

  const words = name.split(/\s+/).filter((w) => w.length > 1);
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .filter(Boolean)
    .map((w) => w[0])
    .join("");

  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-raised font-mono text-sm font-medium text-accent"
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

function FullRecommendation({ item }) {
  const lastIndex = item.paragraphs.length - 1;
  return (
    <div>
      <p className="mb-5 text-sm text-faint">
        {item.relationship}
        {item.date && ` · ${item.date}`}
      </p>
      <blockquote className="space-y-4 text-[15px] leading-relaxed text-muted">
        {item.paragraphs.map((paragraph, i) => (
          <p key={i} className="text-pretty">
            <Emphasised text={paragraph} phrases={item.highlights} />
            {item.excerpt && i === lastIndex && <span className="text-faint"> […]</span>}
          </p>
        ))}
      </blockquote>
      {item.excerpt && (
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Excerpt of a longer recommendation</p>
      )}
      {(item.linkedIn || item.sourceUrl) && (
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm">
          {item.linkedIn && (
            <a href={item.linkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
              <FiLinkedin size={14} aria-hidden="true" />
              {item.name} on LinkedIn
            </a>
          )}
          {item.sourceUrl && (
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
              View on LinkedIn
              <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function RecommendationCard({ item }) {
  const title = [item.designation, item.company].filter(Boolean).join(", ");
  const quote = (item.shortQuote?.length ? item.shortQuote : [item.pullQuote]).filter(Boolean);

  return (
    <Spotlight
      as="figure"
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface md:p-7"
    >
      <span className="font-serif text-4xl leading-none text-accent/60 transition-colors group-hover:text-accent" aria-hidden="true">
        &ldquo;
      </span>
      <blockquote className="mt-2 text-[15px] leading-relaxed text-fg/90 text-pretty">
        {quote.map((sentence, i) => (
          <span key={i}>
            {i > 0 && <span className="text-faint"> … </span>}
            {sentence}
          </span>
        ))}
      </blockquote>

      <div className="flex-1" aria-hidden="true" />
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Avatar name={item.name} photo={item.photo} />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-fg">{item.name}</p>
          <p className="text-xs leading-snug text-muted">{title}</p>
        </div>
      </figcaption>
      <DetailsDialog
        label="Read full recommendation"
        title={item.name}
        subtitle={title}
        triggerClassName="mt-4 self-start text-sm font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-accent"
      >
        <FullRecommendation item={item} />
      </DetailsDialog>
    </Spotlight>
  );
}

function Recommendations() {
  if (!recommendations.length) return null;

  const allRecommendationsUrl = personalData.linkedIn
    ? `${personalData.linkedIn.replace(/\/+$/, "")}/details/recommendations/`
    : "";

  return (
    <section id="recommendations" className="border-t border-line py-16 lg:py-20">
      <SectionHeading
        index="04"
        eyebrow="From LinkedIn"
        title="Recommendations"
        description="A few words from people I've had the opportunity to work with."
      />

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
        {recommendations.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 80} className="h-full">
            <RecommendationCard item={item} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8 flex flex-col gap-3 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>Excerpts from LinkedIn recommendations, quoted word for word.</p>
        {allRecommendationsUrl && (
          <a
            href={allRecommendationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
          >
            <FiLinkedin size={14} aria-hidden="true" />
            All recommendations on LinkedIn
            <FiArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </Reveal>
    </section>
  );
}

export default Recommendations;
