// LinkedIn recommendations, reproduced word for word.
//
// Display order is the order of this array.
//
// To add one, copy an entry and fill in:
//   name, designation, company, relationship, date: as shown on LinkedIn
//   paragraphs: the exact recommendation text, one string per paragraph
//   highlights: exact phrases from the text to emphasise (optional; must
//               match the text character for character, or they are ignored)
//   shortQuote: exact sentences from the text for the compact card; separate
//               non-adjacent sentences become "…"
//   pullQuote:  one exact sentence from the text, shown large (optional)
//   photo:      path to an image in /public, e.g. "/recommendations/name.jpg"
//               (optional; initials are shown when empty)
//   linkedIn:   the recommender's profile URL (optional; hidden when empty)
//   sourceUrl:  link to the recommendation itself (optional; hidden when empty)
//   excerpt:    true if the text is incomplete; the card then says "Excerpt"
//
// Never paraphrase. Leave a field empty rather than guess.

export const recommendations = [
  {
    id: "paige-bradbury",
    name: "Paige Bradbury",
    designation: "CEO",
    company: "The Bradbury Group",
    relationship: "Paige was Swarupa’s client",
    date: "November 20, 2026",
    photo: "/recommendations/paige-bradbury.png",
    linkedIn: "",
    sourceUrl: "",
    excerpt: false,
    // Short excerpt for the compact card: exact sentences from the text.
    shortQuote: [
      "I highly recommend her for any role involving AI systems and operations. I also see strong potential for her in emerging forward deployed engineer and forward deployed operator roles, where understanding a business process, investigating problems, and helping people use technology effectively are essential."
    ],
    pullQuote:
      "I highly recommend her for any role involving AI systems and operations.",
    paragraphs: [
      "I’ve worked closely with Swarupa at The Bradbury Group across event setup, CRM review, workflow improvement, and learning-program operations. She is collaborative, a delight to work with, and quick to complete tasks and report back with results, questions, or a clear explanation of what is blocking progress.",
      "One example was her review of our HubSpot contact and registration processes. She examined audience categories, checked sample records, and identified where proposed changes could overwrite useful information or include the wrong recipients. She brought back findings and specific questions rather than making assumptions. She has also supported our online learning-event pages and newsletter operations, helping move approved content into the systems people actually use.",
      "Her contributions also include automation and integration work involving our learning platform-to-HubSpot workflows through Zapier, Blinq contact-capture automation, and Claude-supported processes. She brings a practical understanding of how information needs to move between tools, with attention to testing, troubleshooting, and documenting the steps for others to follow. Her documentation of these processes is stellar.",
      "Swarupa combines that responsiveness with care and discretion. She thinks about how the next person will carry out the work, contributing practical ideas for reusable intake processes, testing, and clearer handoffs.",
      "I highly recommend her for any role involving AI systems and operations. I also see strong potential for her in emerging forward deployed engineer and forward deployed operator roles, where understanding a business process, investigating problems, and helping people use technology effectively are essential.",
    ],
    highlights: [
      "She is collaborative, a delight to work with",
      "her review of our HubSpot contact and registration processes",
      "learning platform-to-HubSpot workflows through Zapier",
      "Claude-supported processes",
      "attention to testing, troubleshooting, and documenting the steps for others to follow",
      "Her documentation of these processes is stellar.",
      "strong potential for her in emerging forward deployed engineer and forward deployed operator roles",
    ],
  },
  {
    id: "sai-aparna-mopuru",
    name: "Sai Aparna Mopuru",
    designation: "AI Enablement Architect",
    company: "Arna Intelligence",
    relationship: "Sai Aparna managed Swarupa directly",
    date: "December 6, 2026",
    photo: "/recommendations/sai-aparna-mopuru.png",
    linkedIn: "",
    sourceUrl: "",
    // The supplied screenshot cuts off the end of this recommendation.
    // Replace the last paragraph with the full text and set this to false.
    excerpt: true,
    // Short excerpt for the compact card: exact sentences from the text.
    shortQuote: [
      "Swarupa joined as an intern, and she has grown into someone who leads, builds and evaluates.",
      "She combines technical strength with real ownership, and I completely recommend her to any team that needs a builder who brings together AI, automation, learning design and client delivery."
    ],
    pullQuote:
      "Swarupa joined as an intern, and she has grown into someone who leads, builds and evaluates.",
    paragraphs: [
      "I have had the pleasure of working closely with Swarupa at Arna Intelligence. Swarupa joined as an intern, and she has grown into someone who leads, builds and evaluates. What began it all was her intent to learn and own things. That drive took her from where she joined to where she is today, and it has helped Arna Intelligence grow along the way.",
      "On the technology side, she brings strong skills in AI solutions and automation. What stands out is that, in a very short tenure, she understands the systems design side of it: how to make things sustainable, less dependent on any one person, and scalable. She co-designed our website and helped us make a key build decision on the MVP of our product. She moves comfortably between code, UI, UX and automation, and brings a practical, grounded view to each.",
      "Her contribution goes well beyond the build. She helped with our hiring, screening the developer candidates. She has built course content, workbooks, assessments and visual templates for a client, and drafted newsletters and email sequences. When a client team was short on resources, we put her in a client-facing role, and she did a commendable job supporting delivery and figuring things out as she went.",
      "What I value most is who she is as a teammate. Swarupa is a people person who looks out for everyone's success and expects everyone to grow alongside her. That is a quality every team should have. She listens to feedback and acts on it, solves problems when things break with resilience and solution-first approach, and writes things down through SOPs and documentation so others can run with them.",
      "She combines technical strength with real ownership, and I completely recommend her to any team that needs a builder who brings together AI, automation, learning design and client delivery.",
    ],
    highlights: [
      "strong skills in AI solutions and automation",
      "helped us make a key build decision on the MVP of our product",
      "She moves comfortably between code, UI, UX and automation",
      "she did a commendable job supporting delivery",
      "writes things down through SOPs and documentation so others can run with them",
      "She combines technical strength with real ownership",
    ],
  },
  {
    id: "niharika-s-sarkar",
    name: "Niharika S Sarkar",
    designation: "Senior Visual & Brand Designer",
    company: "",
    relationship: "Niharika S worked with Swarupa on the same team",
    date: "November 21, 2026",
    photo: "/recommendations/niharika-s-sarkar.png",
    linkedIn: "",
    sourceUrl: "",
    excerpt: false,
    // Short excerpt for the compact card: exact sentences from the text.
    shortQuote: [
      "She is highly cooperative, takes ownership of her responsibilities, and delivers her work with dedication and sincerity. Her technical aptitude, willingness to take initiative, and ability to learn quickly make her a promising professional."
    ],
    pullQuote:
      "She is highly cooperative, takes ownership of her responsibilities, and delivers her work with dedication and sincerity.",
    paragraphs: [
      "Swarupa has been an outstanding intern and a valuable addition to the team. She consistently demonstrates strong engineering skills, excellent problem-solving abilities, and a genuine eagerness to learn and grow. She is proactive, dependable, and quick to adapt to new challenges and technical requirements.",
      "What particularly stands out about Swarupa is her consistency, collaborative attitude, and ability to approach problems with a solution-oriented mindset. She is highly cooperative, takes ownership of her responsibilities, and delivers her work with dedication and sincerity. Her technical aptitude, willingness to take initiative, and ability to learn quickly make her a promising professional.",
      "It has been a pleasure working with her, and I highly recommend Swarupa for opportunities where she can continue to showcase her engineering capabilities and contribute to impactful projects.",
    ],
    highlights: [
      "strong engineering skills, excellent problem-solving abilities",
      "She is proactive, dependable, and quick to adapt",
      "collaborative attitude",
      "takes ownership of her responsibilities",
      "ability to learn quickly",
    ],
  },
];
