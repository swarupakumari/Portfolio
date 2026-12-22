// One place for technology logos. Brand logos come from Simple Icons
// (react-icons/si); concepts without a logo use a generic Tabler icon.
// `color` is the brand colour shown on hover; icons rest in a muted tone.
import {
  SiAuth0,
  SiCloudflare,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZapier,
  SiN8N,
  SiMake,
} from "react-icons/si";
import { TbBrandVscode, TbDatabaseSearch, TbStack2, TbVectorTriangle, TbCode } from "react-icons/tb";

export const TECH = {
  React: { Icon: SiReact, color: "#61DAFB" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { Icon: SiTypescript, color: "#4A9BEA" },
  HTML: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss, color: "#7E5BEF" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
  Python: { Icon: SiPython, color: "#FFD43B" },
  FastAPI: { Icon: SiFastapi, color: "#009688" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { Icon: SiPostgresql, color: "#699ECA" },
  Supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  LangChain: { Icon: SiLangchain, color: "#FFFFFF" },
  "OpenAI API": { Icon: SiOpenai, color: "#FFFFFF" },
  OpenAI: { Icon: SiOpenai, color: "#FFFFFF" },
  RAG: { Icon: TbDatabaseSearch, color: "#E3AD6A" },
  Embeddings: { Icon: TbVectorTriangle, color: "#E3AD6A" },
  SentenceTransformers: { Icon: TbVectorTriangle, color: "#E3AD6A" },
  FAISS: { Icon: TbStack2, color: "#E3AD6A" },
  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub, color: "#FFFFFF" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  "VS Code": { Icon: TbBrandVscode, color: "#3FA9F5" },
  Cloudflare: { Icon: SiCloudflare, color: "#F38020" },
  Vercel: { Icon: SiVercel, color: "#FFFFFF" },
  Zapier: { Icon: SiZapier, color: "#FF4F00" },
  Make: { Icon: SiMake, color: "#6D4AFF" },
  n8n: { Icon: SiN8N, color: "#EA4B71" },
  Prisma: { Icon: SiPrisma, color: "#FFFFFF" },
  Auth0: { Icon: SiAuth0, color: "#EB5424" },
  Streamlit: { Icon: SiStreamlit, color: "#FF4B4B" },
  "Socket.io": { Icon: SiSocketdotio, color: "#FFFFFF" },
};

const FALLBACK = { Icon: TbCode, color: "#E3AD6A" };

export function techIcon(name) {
  return TECH[name] || FALLBACK;
}

// Icon + label pill. Used in the stack and on cards.
export function TechPill({ name, size = 15 }) {
  const { Icon, color } = techIcon(name);
  return (
    <span
      className="tech-pill inline-flex items-center gap-2 rounded-md border border-line bg-white/[0.02] px-2.5 py-1.5 text-[13px] text-fg/85 transition-colors duration-200 hover:border-line-strong hover:text-fg"
      style={{ "--brand": color }}
    >
      <Icon size={size} aria-hidden="true" className="tech-icon shrink-0" />
      {name}
    </span>
  );
}

// Compact icon-only row, with names available to screen readers and on hover.
export function TechIcons({ names, label = "Technology stack" }) {
  return (
    <ul className="flex flex-wrap items-center gap-1.5" aria-label={label}>
      {names.map((name) => {
        const { Icon, color } = techIcon(name);
        return (
          <li key={name}>
            <span
              title={name}
              className="tech-pill flex h-8 w-8 items-center justify-center rounded-md border border-line bg-white/[0.02] transition-colors duration-200 hover:border-line-strong"
              style={{ "--brand": color }}
            >
              <Icon size={15} aria-hidden="true" className="tech-icon" />
              <span className="sr-only">{name}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
