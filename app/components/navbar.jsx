"use client";

import { personalData } from "@/utils/data/personal-data";
import { buttonPrimary } from "@/utils/ui";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "recommendations", label: "Recommendations" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Tracks which section sits in the middle of the viewport.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const progressRef = useRef(null);
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState(null);

  // Header background and reading progress. Progress is written straight to
  // the DOM so scrolling never re-renders the component.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Slide the pill behind the active link.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector(`[data-id="${active}"]`);
      setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 -mx-6 sm:-mx-12 px-6 sm:px-12 transition-colors duration-300 ${
        scrolled || open ? "bg-ink/80 backdrop-blur-md border-b border-line" : "border-b border-transparent"
      }`}
    >
      <nav className="flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Link href="/#home" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src={personalData.avatar}
            alt=""
            width={56}
            height={56}
            priority
            className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-line-strong transition duration-300 group-hover:scale-105 group-hover:ring-accent/70"
          />
          <span className="leading-tight">
            <span className="block text-sm font-medium tracking-tight text-fg">{personalData.name}</span>
            <span className="block text-[11px] text-faint transition-colors group-hover:text-muted">
              Full-Stack · AI Systems
            </span>
          </span>
        </Link>

        <ul ref={listRef} className="relative hidden lg:flex items-center">
          {indicator && (
            <span
              className="absolute top-1/2 h-8 -translate-y-1/2 rounded-full border border-line bg-white/[0.04] transition-[left,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: indicator.left, width: indicator.width }}
              aria-hidden="true"
            />
          )}
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  data-id={link.id}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-full px-3 py-2 text-sm transition-colors duration-200 ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a href={personalData.resume} download className={`${buttonPrimary} hidden sm:inline-flex !py-2 !px-4`}>
            Resume
            <FiDownload size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col pb-5 pt-1">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center justify-between border-b border-line/60 py-3 text-base transition-colors hover:text-fg ${
                    isActive ? "text-fg" : "text-muted"
                  }`}
                >
                  {link.label}
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
          <li className="pt-4 sm:hidden">
            <a href={personalData.resume} download tabIndex={open ? 0 : -1} className={`${buttonPrimary} w-full`}>
              Download resume
              <FiDownload size={15} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      {/* Reading progress */}
      <span
        ref={progressRef}
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-accent/30 via-accent to-accent-strong"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />
    </header>
  );
}

export default Navbar;
