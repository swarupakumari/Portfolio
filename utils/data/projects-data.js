// Projects are shown in two groups:
//   professional: company products I contributed to (not mine to own)
//   personal:     projects I built independently
//
// Leave `code` or `demo` as an empty string if there is no public link;
// the button is hidden automatically. Never add a link that isn't real.

export const professionalProjects = [
  {
    id: "globiculum",
    name: "Globiculum",
    company: "Arna Intelligence",
    tagline: "AI-powered curriculum transition platform",
    summary:
      "Helps students who move between education systems (for example US Common Core to CBSE, IB or IGCSE) see exactly which learning gaps they need to bridge.",
    contributions: [
      "Designed the UI/UX",
      "Deployed the product",
      "Managed the data in Supabase",
      "Stored the syllabus content for retrieval-augmented generation (RAG)",
    ],
    tools: ["React", "TypeScript", "Supabase", "RAG", "Python"],
  },
  {
    id: "intellipayroll",
    name: "IntelliPayroll",
    company: "Arna Intelligence",
    tagline: "Invoices and salary slips, in daily use",
    summary:
      "A working internal product the team uses to generate invoices and salary slips, one at a time or in bulk.",
    contributionsLabel: "What I worked on",
    contributions: [
      "Invoice and salary slip generation with PDF export",
      "Bulk generation from a CSV upload, with validation of every record",
      "Live preview, configurable earnings, deductions and tax rules",
    ],
    tools: ["React", "Node.js", "Express.js", "MongoDB", "TypeScript", "jsPDF"],
  },
  {
    id: "arna-website",
    name: "Arna Intelligence website",
    company: "Arna Intelligence",
    tagline: "Company website",
    summary: "The public website for Arna Intelligence.",
    contributions: ["Designed the UI/UX", "Built and deployed the site"],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
  },
  {
    id: "lna",
    name: "Learning Need Navigator (LNA)",
    company: "Arna Intelligence",
    tagline: "Learning needs product for L&D teams",
    summary:
      "A product that helps learning and development (L&D) teams work out what their people need to learn.",
    contributions: [
      "Contributed to building the product with the team",
      "Learned how L&D teams identify and prioritise learning needs",
    ],
    tools: ["React", "TypeScript", "Supabase"],
  },
];

export const personalProjects = [
  {
    id: "homyz",
    name: "Homyz",
    tagline: "Full-stack real estate platform with AI property advisory",
    problem:
      "Property search filters are rigid. People describe what they want in plain words, not in dropdowns.",
    built:
      "A deployed real estate platform with listings, search, bookings, favourites and authentication, plus an AI Property Advisor that turns a natural-language request into ranked, explainable recommendations from real listing data.",
    features: [
      "Listing, search, booking, favourites and location-based discovery, with Auth0 authentication",
      "OpenAI Structured Outputs validated with Zod, fed into a deterministic ranking engine",
      "Agentic workflow for planning, tool-based search, comparison and a personalised report",
      "Capped at two LLM calls per request to keep cost and latency under control",
    ],
    tools: ["React.js", "Node.js", "Express.js", "MongoDB", "Prisma", "OpenAI", "Auth0", "Vercel"],
    code: "",
    demo: "https://homyz-frontend.vercel.app/",
  },
  {
    id: "ai-resume-refiner",
    name: "AI Resume Refiner",
    tagline: "ATS optimisation system",
    problem:
      "Good candidates get filtered out because their resume doesn't match the language of the job description.",
    built:
      "A retrieval-augmented tool that compares a resume with a job description, scores the match, extracts missing keywords and rewrites sections while keeping the original format intact.",
    features: [
      "ATS match score with keyword comparison",
      "Semantic search and similarity scoring over a FAISS vector store",
      "Automated rewriting pipeline that preserves format",
    ],
    tools: ["Python", "LangChain", "OpenAI", "FAISS", "Streamlit"],
    code: "https://github.com/swarupakumari/ResumeRefiner",
    demo: "https://gyzfv49hskmc9ypd3slfhp.streamlit.app/",
  },
  {
    id: "real-time-chat",
    name: "Real-Time Chat Application",
    tagline: "Messaging on the MERN stack and Socket.io",
    problem:
      "Chat needs to feel instant while keeping conversations private to the right people.",
    built:
      "A real-time messaging app with JWT authentication and role-based access control, using Socket.io for live delivery.",
    features: [
      "Real-time messaging over Socket.io",
      "JWT authentication and role-based access control (RBAC)",
      "Global state managed with Zustand",
    ],
    tools: ["React.js", "Node.js", "Socket.io", "MongoDB", "Zustand"],
    code: "",
    demo: "https://real-chat-app-0zu2.onrender.com/",
  },
];
