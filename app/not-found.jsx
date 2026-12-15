import { buttonPrimary } from "@/utils/ui";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Error 404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg md:text-5xl">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be outdated, or the page may have moved.</p>
      <Link href="/" className={`${buttonPrimary} mt-8`}>
        <FiArrowLeft size={16} aria-hidden="true" />
        Back to home
      </Link>
    </section>
  );
}
