import { personalData } from "@/utils/data/personal-data";
import { recommendations } from "@/utils/data/recommendations";
import Image from "next/image";
import { FiArrowUpRight, FiLinkedin } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";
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
        className="h-14 w-14 shrink-0 rounded-full border border-line-strong object-cover"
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
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-strong bg-raised font-mono text-sm font-medium text-accent"
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

function RecommendationCard({ item }) {
  const lastIndex = item.paragraphs.length - 1;
  const title = [item.designation, item.company].filter(Boolean).join(", ");

  return (
    <Spotlight as="figure" className="group grid grid-cols-1 gap-8 rounded-2xl border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface md:p-8 lg:grid-cols-[16rem_1fr] lg:gap-12 lg:p-10 [&>*]:min-w-0">
      <figcaption className="flex flex-col gap-5 lg:border-r lg:border-line lg:pr-10">
        <div className="flex items-center gap-4 lg:flex-col lg:items-start">
          <Avatar name={item.name} photo={item.photo} />
          <div>
            <p className="text-lg font-semibold tracking-tight text-fg">{item.name}</p>
            <p className="mt-0.5 text-sm leading-snug text-accent">{title}</p>
          </div>
        </div>

        <dl className="space-y-3 text-sm">
          <div>
            <dt className="sr-only">Relationship</dt>
            <dd className="leading-snug text-muted">{item.relationship}</dd>
          </div>
          {item.date && (
            <div>
              <dt className="sr-only">Date</dt>
              <dd className="font-mono text-xs uppercase tracking-[0.12em] text-faint">{item.date}</dd>
            </div>
          )}
        </dl>

        {(item.linkedIn || item.sourceUrl) && (
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {item.linkedIn && (
              <a
                href={item.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
              >
                <FiLinkedin size={14} aria-hidden="true" />
                Profile
                <span className="sr-only"> of {item.name} on LinkedIn (opens in a new tab)</span>
              </a>
            )}
            {item.sourceUrl && (
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
              >
                View on LinkedIn
                <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </figcaption>

      <div>
        {item.pullQuote && (
          <p
            className="relative mb-7 max-w-[34ch] text-xl font-medium leading-snug tracking-tight text-fg text-balance md:text-2xl"
            aria-hidden="true"
          >
            <span className="mr-1 font-serif text-accent/70 transition-colors duration-300 group-hover:text-accent">
              &ldquo;
            </span>
            {item.pullQuote}
            <span className="ml-0.5 font-serif text-accent/70 transition-colors duration-300 group-hover:text-accent">
              &rdquo;
            </span>
          </p>
        )}

        <blockquote className="max-w-[68ch] space-y-4 text-[15px] leading-relaxed text-muted md:text-base">
          {item.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-pretty">
              <Emphasised text={paragraph} phrases={item.highlights} />
              {item.excerpt && i === lastIndex && <span className="text-faint"> […]</span>}
            </p>
          ))}
        </blockquote>

        {item.excerpt && (
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
            Excerpt
            {item.sourceUrl && (
              <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                · read in full
              </a>
            )}
          </p>
        )}
      </div>
    </Spotlight>
  );
}

function Recommendations() {
  if (!recommendations.length) return null;

  const allRecommendationsUrl = personalData.linkedIn
    ? `${personalData.linkedIn.replace(/\/+$/, "")}/details/recommendations/`
    : "";

  return (
    <section id="recommendations" className="border-t border-line py-20 lg:py-28">
      <SectionHeading
        index="05"
        eyebrow="From LinkedIn"
        title="Recommendations"
        description="A few words from people I've had the opportunity to work with."
      />

      <ul className="space-y-6 lg:space-y-8">
        {recommendations.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 80}>
            <RecommendationCard item={item} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8 flex flex-col gap-3 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>Received on LinkedIn and reproduced word for word.</p>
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
