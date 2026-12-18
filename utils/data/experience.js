// Company experience. Keep product names, internal architecture and
// client-confidential details out of this file.
export const experiences = [
  {
    id: 1,
    role: "AI Systems & Operations Intern",
    company: "Arna Intelligence",
    logo: { src: "/logos/arna.png", width: 480, height: 139, tile: "dark" },
    duration: "Mar 2026 – Dec 2026",
    location: "Remote",
    type: "Engineering delivery",
    summary: "Full-stack product development across internal and client-facing products, from interface to deployment.",
    points: [
      "Full-stack product development and UI/UX design.",
      "Frontend engineering and backend integrations.",
      "Supabase database integration and management.",
      "RAG-related implementation, including preparing syllabus data for retrieval.",
      "AI integrations and workflow automation.",
      "Product deployment and technical operations.",
      "Documentation, troubleshooting and internal coordination.",
    ],
    // Client engagements delivered as part of this role. These are clients of
    // Arna Intelligence, not separate employers.
    engagements: [
      {
        id: "tbg",
        client: "The Bradbury Group (TBG)",
        focus: "Technical Operations & Automation",
        label: "Client Engagement · Delivered through Arna Intelligence",
        logo: { src: "/logos/tbg.png", width: 381, height: 240 },
        duration: "Sep 2026 – Dec 2026",
        location: "US-based client · Remote",
        summary: "Worked directly with the client's team: running discussions, gathering requirements and delivering on them.",
        points: [
          "Direct client communication and coordination with the client's team.",
          "Led and took part in client-facing calls and project discussions.",
          "Gathered client requirements, turned them into tasks, and followed up on deliverables.",
          "Managed HubSpot and Maven workflows.",
          "Built Zapier automations and Claude-supported workflows to replace repetitive steps.",
          "Troubleshot issues and improved processes.",
          "Ran knowledge-transfer sessions and owned handover documentation.",
        ],
      },
    ],
  },
];
