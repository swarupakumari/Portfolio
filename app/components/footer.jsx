import { personalData } from "@/utils/data/personal-data";
import SocialLinks from "./helper/social-links";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex flex-col-reverse gap-6 px-6 py-8 sm:px-12 md:flex-row md:items-center md:justify-between lg:max-w-[70rem] xl:max-w-[76rem]">
        <p className="text-sm text-faint">
          © {year} {personalData.name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${personalData.email}`}
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            {personalData.email}
          </a>
          <SocialLinks size={16} />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
