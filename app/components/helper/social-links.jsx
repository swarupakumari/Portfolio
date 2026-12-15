import { socialLinks } from "@/utils/data/personal-data";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SiGeeksforgeeks, SiLeetcode } from "react-icons/si";

const ICONS = {
  linkedIn: FiLinkedin,
  github: FiGithub,
  leetcode: SiLeetcode,
  geeksforgeeks: SiGeeksforgeeks,
};

// Renders only the profiles that have a URL in personal-data.js.
export default function SocialLinks({ className = "", size = 18 }) {
  if (socialLinks.length === 0) return null;

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socialLinks.map(({ key, label, href }) => {
        const Icon = ICONS[key];
        return (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent/60 hover:text-accent"
            >
              <Icon size={size} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
