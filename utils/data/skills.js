// Capabilities: what I do, in four groups. Keep claims to what has been
// demonstrated at work.
export const capabilityGroups = [
  {
    id: "engineering",
    title: "Engineering",
    summary: "Full-stack development, from interface to deployment.",
    points: ["Frontend and backend development", "Database integration", "Deployment and technical operations"],
  },
  {
    id: "ai",
    title: "AI Systems",
    summary: "AI features inside real applications.",
    points: ["LLM integration", "RAG pipelines and embeddings", "AI-powered applications"],
  },
  {
    id: "client",
    title: "Client Delivery",
    summary: "Client-facing execution, technical ownership and cross-functional delivery.",
    points: [
      "Direct communication with a US-based client and stakeholder coordination",
      "Leading and facilitating client calls and project discussions",
      "Turning requirements into actionable tasks, and following up on deliverables",
      "Managing expectations across technical and non-technical teams",
    ],
  },
  {
    id: "operations",
    title: "Operations & Automation",
    summary: "Keeping systems and processes running, and improving them.",
    points: [
      "Workflow automation of repetitive processes",
      "Troubleshooting operational and technical issues",
      "Process documentation, knowledge-transfer sessions and handover",
    ],
  },
];

// Technology stack, shown with logos. Names must match utils/tech-icons.jsx.
export const techStack = [
  { id: "frontend", title: "Frontend", items: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
  { id: "backend", title: "Backend", items: ["Node.js", "Express.js", "Python", "FastAPI"] },
  { id: "database", title: "Database", items: ["MongoDB", "PostgreSQL", "Supabase"] },
  { id: "ai", title: "AI & LLM", items: ["LangChain", "OpenAI API", "RAG", "Embeddings", "SentenceTransformers"] },
  {
    id: "tools",
    title: "Tools & Infrastructure",
    items: ["Git", "GitHub", "Postman", "VS Code", "Cloudflare", "Vercel"],
  },
  { id: "automation", title: "Automation", items: ["Zapier", "Make", "n8n"] },
];
