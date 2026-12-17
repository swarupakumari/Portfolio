import { personalData } from "@/utils/data/personal-data";
import { buttonPrimary, buttonSecondary } from "@/utils/ui";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { FiArrowRight, FiDownload, FiLinkedin } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SocialLinks from "../../helper/social-links";

function hasPublicFile(src) {
  return Boolean(src) && existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

function Portrait() {
  const showPhoto = hasPublicFile(personalData.profile);

  return (
    <figure className="relative w-full max-w-[13.5rem] sm:max-w-[20rem] lg:mx-auto lg:max-w-none">
      {/* Offset frame gives the photo depth without decoration. */}
      <div
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-line-strong"
        aria-hidden="true"
      />
      <div className="photo-reveal group/photo relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-raised">
        {showPhoto ? (
          <Image
            src={personalData.profile}
            alt={`Portrait of ${personalData.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 26rem, (min-width: 640px) 20rem, 14rem"
            className="object-cover object-[50%_30%] transition-transform duration-700 ease-out group-hover/photo:scale-[1.03]"
          />
        ) : (
          // Placeholder: add /public/photo.jpg to replace it.
          <div className="flex h-full items-center justify-center">
            <span className="font-semibold tracking-tighter text-white/10 text-[7rem]">{personalData.initials}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 to-transparent" aria-hidden="true" />
        <figcaption className="absolute inset-x-0 bottom-0 hidden items-end justify-between gap-4 p-5 sm:flex">
          <span>
            <span className="block text-sm font-medium text-fg">B.Tech CSE (Systems)</span>
            <span className="block text-xs text-fg/70">Asansol Engineering College · MAKAUT · 2026</span>
          </span>
          <span className="shrink-0 rounded-full border border-white/15 bg-ink/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg/80 backdrop-blur-sm">
            India · Remote
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="grid grid-cols-1 items-center gap-10 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pb-20 lg:pt-16 [&>*]:min-w-0"
    >
      <div className="order-2 lg:order-1">
        <Reveal className="enter">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {personalData.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden="true" />}
                {role}
              </span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={80} className="enter">
          <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl xl:text-[4.25rem]">
            {personalData.name}
          </h1>
          <p className="mt-5 max-w-xl text-2xl font-medium leading-snug tracking-tight text-muted sm:text-[1.75rem] text-balance">
            I build software that solves <span className="draw-underline text-fg">real business problems</span>.
          </p>
        </Reveal>

        <Reveal delay={160} className="enter">
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg text-pretty">
            {personalData.intro}
          </p>
        </Reveal>

        <Reveal delay={240} className="enter mt-9 flex flex-wrap items-center gap-3">
          <a href={personalData.resume} download className={buttonPrimary}>
            Download resume
            <FiDownload size={16} aria-hidden="true" />
          </a>
          <Link href="/#contact" className={buttonSecondary}>
            Contact me
            <FiArrowRight size={16} aria-hidden="true" />
          </Link>
          {personalData.linkedIn && (
            <a
              href={personalData.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 py-2.5 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              <FiLinkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
          )}
        </Reveal>

        <Reveal delay={280} className="enter">
          <p className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm leading-relaxed text-muted">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-accent/50 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-faint">Open to</span>
            {personalData.openTo.map((role, i) => (
              <span key={role} className="flex items-center gap-2.5">
                {i > 0 && <span className="text-line-strong" aria-hidden="true">|</span>}
                <span className="text-fg/90">{role}</span>
              </span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={320} className="enter">
          <SocialLinks className="mt-6" />
        </Reveal>
      </div>

      <Reveal delay={120} className="enter order-1 lg:order-2">
        <Portrait />
      </Reveal>

      <Reveal delay={360} className="enter order-3 lg:col-span-2">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          Client-facing execution, technical ownership and cross-functional delivery
        </p>
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {personalData.proofPoints.map((point, i) => (
            <li key={point.title} className="bg-ink/90 p-5 md:p-6">
              <p className="flex items-center gap-3 text-[15px] font-medium text-fg">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                {point.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{point.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

export default HeroSection;
