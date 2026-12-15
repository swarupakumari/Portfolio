import { personalData } from "@/utils/data/personal-data";
import { buttonSecondary } from "@/utils/ui";
import { FiDownload, FiMail, FiPhone } from "react-icons/fi";
import Reveal from "../../helper/reveal";
import SectionHeading from "../../helper/section-heading";
import SocialLinks from "../../helper/social-links";
import ContactForm from "./contact-form";

function ContactSection() {
  const tel = personalData.phone.replace(/[^\d+]/g, "");

  return (
    <section id="contact" className="border-t border-line py-20 lg:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            index="07"
            eyebrow="Contact"
            title="Let's talk."
            description="Recruiters, engineering teams and anyone with a problem worth solving: I'd be glad to hear from you. I'm looking for full-stack and AI systems roles, and I'm comfortable working remotely with teams in any time zone. Email is the quickest way to reach me."
          />

          <Reveal className="space-y-3">
            <a
              href={`mailto:${personalData.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-line-strong hover:bg-surface/60"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-accent">
                <FiMail size={17} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Email</span>
                <span className="block break-all text-base text-fg group-hover:text-accent transition-colors">
                  {personalData.email}
                </span>
              </span>
            </a>
            <a
              href={`tel:${tel}`}
              className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-line-strong hover:bg-surface/60"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-accent">
                <FiPhone size={17} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Phone</span>
                <span className="block text-base text-fg group-hover:text-accent transition-colors">
                  {personalData.phone}
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={100} className="mt-8 flex flex-wrap items-center gap-4">
            <a href={personalData.resume} download className={buttonSecondary}>
              Download resume
              <FiDownload size={16} aria-hidden="true" />
            </a>
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:pt-2">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
