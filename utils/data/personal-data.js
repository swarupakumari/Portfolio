// Central place for personal details. Every component reads from here.
//
// To finish setup, fill in the empty URLs below. Any link left as an empty
// string is hidden automatically, so the site never shows a broken link.

export const personalData = {
  name: "Swarupa Kumari",
  initials: "SK",
  designation: "Full-Stack Engineering · AI Systems · Client-Facing Delivery · Workflow Automation",
  roles: ["Full-Stack Engineering", "AI Systems", "Client-Facing Delivery", "Workflow Automation"],

  headline: "I build software that solves real business problems.",

  // Short pitch shown in the hero.
  intro:
    "I work across full-stack engineering, AI integrations and workflow automation — turning requirements into deployed solutions that teams can actually use, including direct work with a US-based client.",

  // Availability line under the hero actions.
  openTo: ["Full-Stack Engineer", "AI Engineer", "AI Automation Engineer", "Forward Deployed Engineer (FDE)"],

  // Three things a visitor should take away from the hero.
  proofPoints: [
    {
      title: "Build and deploy software",
      text: "Full-stack applications, from interface and APIs to the database and production deployment.",
    },
    {
      title: "Work directly with a US client",
      text: "Led calls with a US-based client team, gathered requirements and turned them into tasks I followed through to delivery.",
    },
    {
      title: "Bridge engineering and operations",
      text: "AI systems, workflow automation and documentation that real teams use day to day.",
    },
  ],

  // Portrait at /public/photo.jpg. If the file is missing, a monogram is shown.
  profile: "/photo.jpg",
  // Small round face crop used in the navigation bar.
  avatar: "/avatar.jpg",

  email: "swarupakumari062@gmail.com",
  phone: "+91-8787413004",

  linkedIn: "https://www.linkedin.com/in/swarupa-kumari-134339237/",
  github: "https://github.com/swarupakumari",
  leetcode: "https://leetcode.com/u/Swarupa__Kumari__1239/",
  geeksforgeeks: "https://www.geeksforgeeks.org/user/swarupasinghps23/",

  // Put your PDF at /public/resume/Swarupa_Kumari_Resume.pdf
  resume: "/resume/Swarupa_Kumari_Resume.pdf",
};

export const socialLinks = [
  { key: "linkedIn", label: "LinkedIn", href: personalData.linkedIn },
  { key: "github", label: "GitHub", href: personalData.github },
  { key: "leetcode", label: "LeetCode", href: personalData.leetcode },
  { key: "geeksforgeeks", label: "GeeksforGeeks", href: personalData.geeksforgeeks },
].filter((link) => Boolean(link.href));
