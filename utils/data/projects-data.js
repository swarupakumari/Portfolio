// Selected Work has two parts:
//   personalProjects: projects I built independently (shown first)
//   companyWork:      ONE anonymised card for team contributions to
//                     company-owned products. Never add product names,
//                     logos, screenshots, internal URLs or architecture here.
//
// Leave `code` or `demo` as an empty string if there is no public link;
// the button is hidden automatically. Never add a link that isn't real.

export const personalProjects = [
  {
    id: "homyz",
    name: "Homyz",
    problem: "Property search filters are rigid; people describe what they want in plain words.",
    solution:
      "A deployed real estate platform with an AI Property Advisor that turns a natural-language request into ranked, explainable recommendations from real listings.",
    contribution: "Designed, built and deployed the whole product, frontend to AI layer.",
    tools: ["React", "Node.js", "MongoDB", "Prisma", "OpenAI", "Auth0"],
    code: "https://github.com/swarupakumari/Homyz",
    demo: "https://homyz-frontend.vercel.app/",
    details: {
      role: "Sole developer: product design, frontend, backend, AI integration and deployment on Vercel.",
      approach: [
        "Full-stack platform with listings, search, bookings, favourites, location-based discovery and Auth0 authentication.",
        "OpenAI Structured Outputs validated with Zod turn a request into structured criteria.",
        "A deterministic recommendation engine ranks listings across budget, location, bedrooms, bathrooms and amenities.",
        "An agentic workflow plans the search, calls tools, compares properties and writes a personalised report.",
      ],
      decisions: [
        "Kept ranking deterministic instead of letting the model choose, so results are reliable and explainable.",
        "Capped each request at two LLM calls to keep cost and latency under control.",
      ],
    },
  },
  {
    id: "ai-resume-refiner",
    name: "AI Resume Refiner",
    problem: "Good candidates get filtered out when their resume doesn't match the job description's language.",
    solution:
      "A retrieval-augmented tool that scores a resume against a job description, finds missing keywords and rewrites sections while keeping the format intact.",
    contribution: "Built the retrieval pipeline, scoring and rewriting flow, and the Streamlit interface.",
    tools: ["Python", "LangChain", "OpenAI", "FAISS", "Streamlit"],
    code: "https://github.com/swarupakumari/ResumeRefiner",
    demo: "https://gyzfv49hskmc9ypd3slfhp.streamlit.app/",
    details: {
      role: "Sole developer.",
      approach: [
        "Retrieval-Augmented Generation aligns resume content with the job description.",
        "Semantic search, similarity scoring and keyword extraction produce an ATS match score.",
        "An automated rewriting pipeline suggests and applies improvements section by section.",
      ],
      decisions: [
        "Used a FAISS vector store for fast, local document retrieval.",
        "Designed the rewriting step to preserve the original resume format rather than regenerate it.",
      ],
    },
  },
  {
    id: "real-time-chat",
    name: "Real-Time Chat Application",
    problem: "Chat has to feel instant while keeping conversations private to the right people.",
    solution:
      "A MERN messaging app with live delivery over Socket.io, JWT authentication and role-based access control.",
    contribution: "Built the real-time server, authentication and the React client.",
    tools: ["React", "Node.js", "Socket.io", "MongoDB", "Zustand"],
    code: "https://github.com/swarupakumari/real_chat_app",
    demo: "https://real-chat-app-0zu2.onrender.com/",
    details: {
      role: "Sole developer.",
      approach: [
        "Socket.io handles real-time message delivery between clients.",
        "JWT-based authentication with role-based access control (RBAC).",
        "Built on the MERN stack: MongoDB, Express.js, React.js and Node.js.",
      ],
      decisions: [
        "Managed global client state with Zustand to keep the UI responsive as conversations grow.",
      ],
    },
  },
];

export const companyWork = {
  title: "Product Engineering & AI Solutions",
  company: "Arna Intelligence",
  description:
    "Contributed to the development of multiple internal and client-facing products, working across frontend engineering, UI/UX, AI integrations, database management and deployment.",
  note: "Team contributions to company-owned products.",
  items: [
    {
      title: "AI-powered learning platform",
      text: "Contributed to UI/UX, Supabase integration, deployment and RAG-related syllabus data preparation.",
    },
    {
      title: "Business process automation",
      text: "Worked on full-stack application development for invoice and salary document generation, CSV-based bulk processing and PDF exports.",
    },
    {
      title: "Company web presence",
      text: "Contributed to UI/UX design, frontend development and deployment across website iterations.",
    },
    {
      title: "Learning and development solution",
      text: "Contributed to product UI/UX and team-based development of a learning-needs assessment solution.",
    },
  ],
  tools: ["React", "TypeScript", "Node.js", "Supabase", "Python", "RAG", "MongoDB", "n8n", "Zapier", "Make"],
};
