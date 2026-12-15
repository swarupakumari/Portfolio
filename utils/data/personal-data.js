// Central place for personal details. Every component reads from here.
//
// To finish setup, fill in the empty URLs below. Any link left as an empty
// string is hidden automatically, so the site never shows a broken link.

export const personalData = {
  name: "Swarupa Kumari",
  initials: "SK",
  designation: "Full-Stack Developer | AI Systems & Automation",
  roles: ["Full-Stack Developer", "AI Systems & Automation"],

  // One line under the name in the hero.
  headline: "I turn requirements into working software.",

  // Short pitch shown in the hero.
  intro:
    "I build practical web applications, wire LLMs and retrieval into products where they genuinely help, and automate the workflows that slow teams down. Most recently at Arna Intelligence and with The Bradbury Group, a US-based client.",

  // About section, one string per paragraph.
  about: [
    "I studied Computer Science and Engineering at Asansol Engineering College, graduating in 2026. What I enjoyed most was not any one subject but the moment something I built actually worked for someone else, and that is still what I'm chasing.",
    "At Arna Intelligence I joined as an intern and worked on real products: I designed and deployed Globiculum and the company website, managed Globiculum's Supabase data and RAG content, and worked on IntelliPayroll and Learning Need Navigator (LNA). I've moved between UI/UX, frontend, backend, AI integrations and documentation, depending on what the product needed that week.",
    "With The Bradbury Group I worked directly with a US-based client: I managed our calls, led the team's work on the account, and handled HubSpot workflows, course operations, Zapier automations and Claude-supported processes. That taught me to communicate clearly, ask the right questions, test before I change things, and write steps down so the next person can carry on.",
    "I build for reuse: components, prompts and workflows that the next feature or the next teammate can pick up without starting over. I work every day with AI coding tools, including Claude Code, Cursor, Lovable and Antigravity, to move from idea to prototype quickly, and I always review and test what they produce before it ships.",
    "I learn quickly, take ownership of what I ship, and like working where engineering meets the business. I'm a software engineer first: I build applications that use today's AI tools well, rather than training models.",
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
