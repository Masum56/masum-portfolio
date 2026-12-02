export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type SkillCategory = {
  id: string;
  category: string;
  subtitle: string;
  items: {
    name: string;
    description: string;
    icon: string;
  }[];
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  focusTag: string;
  icon: string;
};

export type ProjectItem = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  technologies: string[];
  status: string;
  isPlaceholder: boolean;
  placeholderNotice: string;
  thumbnailImage: string | null;
  thumbnailAlt: string;
  visualTheme: "indigo" | "violet" | "slate" | "emerald";
  liveUrl: string | null;
  githubUrl: string | null;
  caseStudy: {
    overview: string;
    objective: string;
    approach: string[];
    tools: string[];
    screenshotsNote: string;
    screenshots: { src: string; alt: string; caption: string }[];
    verifiedOutcome: string | null;
  };
};

export type EducationItem = {
  index: string;
  institution: string;
  credential: string;
  field: string;
  passingYear: string;
  gradeLabel: string;
  gradeValue: string;
  location: string;
  highlights: string[];
};

export type SocialLink = {
  id: "github" | "linkedin" | "behance" | "x";
  label: string;
  url: string | null;
};

export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  pageTitle: "Masum | Digital Marketer & Creative Designer",
  metaDescription:
    "Personal portfolio of Md. Moshiur Rahaman Masum, showcasing digital marketing, creative design, SEO, education, skills, and technology interests.",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || undefined,
  enableVercelAnalytics: process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS === "true",
};

export const personalBrand = {
  brandName: "MASUM.",
  fullName: "MD. MOSHIUR RAHAMAN MASUM",
  shortName: "Masum",
  heroLabel: "HELLO, I'M MASUM",
  identity: "DIGITAL MARKETER & CREATIVE DESIGNER",
  animatedTitles: [
    "DIGITAL MARKETER",
    "CREATIVE DESIGNER",
    "DIGITAL CREATIVE",
  ],
  primaryHeadline: "Creative Ideas. Digital Impact.",
  supportingHeadline: "Turning Ideas Into Meaningful Digital Experiences.",
  professionalDescription:
    "I am a Diploma Engineer with a strong interest in digital marketing, creative design, SEO, and emerging technologies. I enjoy exploring creative tools, learning new skills, and building meaningful digital experiences.",
  heroSupportingDescription:
    "I explore the intersection of digital marketing, creative design, and technology to build meaningful digital experiences.",
  location: "Rajshahi, Bangladesh",
  detailedAddress: "Vugroil, Paba, Rajshahi, Bangladesh",
  email: "masum4main@gmail.com",
  phone: "+8801718767655",
  cvPath: "/files/masum-cv.pdf",
  cvDownloadName: "MD-Moshiur-Rahaman-Masum-CV.pdf",
  profileImage: {
    src: "/images/masum-profile.jpg",
    alt: "Portrait photograph of Md. Moshiur Rahaman Masum",
    width: 346,
    height: 474,
  },
  // Enable only after explicitly confirming availability for work.
  availability: {
    show: false,
    label: "Available for Opportunities",
  },
};

export const navigationItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "services", label: "Services", href: "#services" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
  },
  {
    id: "github",
    label: "GitHub",
    url: process.env.NEXT_PUBLIC_GITHUB_URL || null,
  },
  {
    id: "behance",
    label: "Behance",
    url: process.env.NEXT_PUBLIC_BEHANCE_URL || null,
  },
  {
    id: "x",
    label: "X",
    url: process.env.NEXT_PUBLIC_X_URL || null,
  },
];

export const aboutContent = {
  heading: "Beyond Creativity, Driven by Curiosity.",
  personalIntro:
    "Based in Rajshahi, Bangladesh, I approach digital work with curiosity, structured thinking, and careful attention to detail. Having completed my Diploma in Electronics Engineering in 2024 after studying Business Studies in high school, I combine analytical problem-solving with an eye for clear visual communication.",
  professionalSummary:
    "My core interests sit at the intersection of digital marketing, search engine optimization (SEO), graphic design, and AI-assisted creative workflows using prompt engineering. Alongside practical productivity tools like Microsoft Excel and MS Office for data handling and documentation, I actively explore emerging technologies—including self-taught experimentation with blockchain mini-apps and smart contracts—while continuously sharpening my craft.",
  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Advanced" },
  ],
  hobbies: ["Travelling", "Football"],
  highlights: [
    { label: "Engineering Foundation", value: "Diploma in Electronics (2024)" },
    { label: "Creative & Growth Focus", value: "Digital Marketing, SEO & Design" },
    { label: "Productivity & Data", value: "MS Excel, Office & Documentation" },
    { label: "Emerging Tech", value: "Prompt Engineering & Blockchain" },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "digital-marketing",
    category: "DIGITAL MARKETING",
    subtitle: "Audience visibility, search intent, and campaign structure",
    items: [
      {
        name: "SEO",
        description:
          "On-page structure, keyword alignment, search-friendly metadata, and clean content hierarchy.",
        icon: "Search",
      },
      {
        name: "Digital Marketing",
        description:
          "Audience-focused messaging, content planning, and digital brand communication fundamentals.",
        icon: "TrendingUp",
      },
    ],
  },
  {
    id: "creative",
    category: "CREATIVE",
    subtitle: "Visual clarity and thoughtful digital storytelling",
    items: [
      {
        name: "Graphic Design",
        description:
          "Clean visual layouts, typography balance, brand graphics, and social visual assets.",
        icon: "PenTool",
      },
      {
        name: "Creative Content",
        description:
          "Developing purposeful visuals and written concepts tailored to digital platforms.",
        icon: "Sparkles",
      },
    ],
  },
  {
    id: "productivity",
    category: "PRODUCTIVITY",
    subtitle: "Reliable documentation, workflows, and coordination",
    items: [
      {
        name: "Microsoft Excel",
        description:
          "Structured data handling, organized spreadsheets, tracking sheets, and reporting.",
        icon: "Table2",
      },
      {
        name: "Microsoft Office",
        description:
          "Clear documentation, structured presentations, and day-to-day operational workflow support.",
        icon: "FileSpreadsheet",
      },
    ],
  },
  {
    id: "technology",
    category: "TECHNOLOGY",
    subtitle: "Engineering foundation and curiosity for modern systems",
    items: [
      {
        name: "Prompt Engineering",
        description:
          "Crafting structured prompts to support ideation, research, copy drafting, and creative workflows.",
        icon: "Terminal",
      },
      {
        name: "Electronics Engineering",
        description:
          "Technical discipline, systematic troubleshooting, and analytical foundations from Diploma study.",
        icon: "Cpu",
      },
      {
        name: "Blockchain Technology",
        description:
          "Self-directed exploration of decentralized concepts, small mini-apps, and smart contract testing.",
        icon: "Blocks",
      },
    ],
  },
];

export const servicesContent = {
  heading: "Areas of Capability & Service Interest",
  subheading:
    "Focused areas where I apply my skills, continuous learning, and creative discipline to support digital growth and visual clarity.",
  disclaimer:
    "Presented as core capability areas and service interests rather than claims of prior commercial client engagements.",
  items: [
    {
      id: "seo-optimization",
      title: "SEO Optimization",
      description:
        "Structuring pages, headings, metadata, and content clarity so search engines and readers understand the message effortlessly.",
      focusTag: "Search Visibility",
      icon: "SearchCheck",
    },
    {
      id: "social-media-marketing",
      title: "Social Media Marketing",
      description:
        "Planning consistent, audience-relevant digital communication designed to build awareness and engagement.",
      focusTag: "Digital Reach",
      icon: "Share2",
    },
    {
      id: "social-media-content-design",
      title: "Social Media Content Design",
      description:
        "Designing cohesive visual posts, carousels, and campaign graphics aligned with modern brand aesthetics.",
      focusTag: "Visual Systems",
      icon: "LayoutGrid",
    },
    {
      id: "graphic-design",
      title: "Graphic Design",
      description:
        "Crafting clean, purposeful layouts, typography-led visuals, and digital brand collateral with attention to detail.",
      focusTag: "Brand Craft",
      icon: "Palette",
    },
    {
      id: "creative-content-development",
      title: "Creative Content Development",
      description:
        "Combining clear copywriting, visual direction, and structured documentation to communicate ideas effectively.",
      focusTag: "Storytelling",
      icon: "Layers",
    },
    {
      id: "ai-assisted-workflows",
      title: "AI-Assisted Creative Workflows",
      description:
        "Applying prompt engineering to accelerate research, content structuring, and creative ideation thoughtfully.",
      focusTag: "Modern Tooling",
      icon: "Wand2",
    },
  ] satisfies ServiceItem[],
};

export const projectsContent: {
  heading: string;
  subheading: string;
  items: ProjectItem[];
} = {
  heading: "Selected Concepts & Editable Case Study Slots",
  subheading:
    "Structured project slots ready to showcase real work. No fabricated metrics, client names, or screenshots are used—each slot is clearly labeled and editable in src/data/portfolio.ts.",
  items: [
    {
      slug: "seo-content-architecture-blueprint",
      title: "Search Visibility & On-Page SEO Blueprint",
      category: "SEO & Digital Marketing",
      shortDescription:
        "Editable sample slot for an on-page SEO audit, semantic heading hierarchy, and keyword intent mapping workflow.",
      technologies: ["On-Page SEO", "Keyword Mapping", "Content Structure", "MS Excel"],
      status: "Editable Sample Slot",
      isPlaceholder: true,
      placeholderNotice:
        "Sample portfolio slot. Replace title, description, screenshots, and verified outcomes in src/data/portfolio.ts when adding a live SEO project.",
      thumbnailImage: null,
      thumbnailAlt:
        "Editorial preview graphic for the Search Visibility and On-Page SEO Blueprint sample slot",
      visualTheme: "indigo",
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview:
          "This structured case study slot demonstrates how an SEO and digital marketing initiative can be documented—connecting keyword research, page structure, and measurable search clarity.",
        objective:
          "Define a repeatable framework for organizing page topics, metadata, internal linking, and content readability so a digital brand can improve search discoverability.",
        approach: [
          "Audit existing page titles, meta descriptions, and heading hierarchy (H1–H3).",
          "Organize target search queries and content gaps inside a structured Microsoft Excel workbook.",
          "Draft clear, human-first page sections aligned with search intent without keyword stuffing.",
          "Prepare structured data (JSON-LD) and clean sitemap/robots directives for indexing.",
        ],
        tools: ["SEO Fundamentals", "Microsoft Excel", "Semantic HTML", "Prompt Engineering"],
        screenshotsNote:
          "No screenshots added yet. Save real project images in public/images/projects/ and reference them in src/data/portfolio.ts.",
        screenshots: [],
        verifiedOutcome: null,
      },
    },
    {
      slug: "social-brand-visual-system",
      title: "Editorial Social Content & Visual Kit",
      category: "Graphic Design & Creative Content",
      shortDescription:
        "Editable sample slot for a cohesive social media graphic template system and campaign visual direction.",
      technologies: ["Graphic Design", "Typography", "Content Design", "Visual Direction"],
      status: "Editable Sample Slot",
      isPlaceholder: true,
      placeholderNotice:
        "Sample portfolio slot. Replace with real graphic design deliverables, exports, and links in src/data/portfolio.ts.",
      thumbnailImage: null,
      thumbnailAlt:
        "Editorial preview graphic for the Social Content and Visual Kit sample slot",
      visualTheme: "violet",
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview:
          "An editorial framework for designing consistent social media graphics, announcement cards, and educational carousels with a unified visual language.",
        objective:
          "Establish clear grid rules, typographic hierarchy, and restrained color pairings so digital brand posts feel recognizable and easy to read on mobile feeds.",
        approach: [
          "Define primary display and body font pairings with strict spacing and contrast rules.",
          "Create modular post layouts for announcements, tips, and quote cards.",
          "Maintain visual consistency across aspect ratios while keeping text concise and scannable.",
        ],
        tools: ["Graphic Design", "Typography Systems", "Creative Content Planning"],
        screenshotsNote:
          "No screenshots added yet. Add verified design mockups or exported graphics to public/images/projects/ and link them in src/data/portfolio.ts.",
        screenshots: [],
        verifiedOutcome: null,
      },
    },
    {
      slug: "ai-prompt-creative-workflow",
      title: "AI-Assisted Content & Prompt System",
      category: "Prompt Engineering & Productivity",
      shortDescription:
        "Editable sample slot documenting structured prompt templates for research synthesis, campaign ideation, and documentation.",
      technologies: ["Prompt Engineering", "Creative Strategy", "MS Office", "Documentation"],
      status: "Editable Sample Slot",
      isPlaceholder: true,
      placeholderNotice:
        "Sample portfolio slot. Customize with your own prompt libraries, workflow notes, and verified results in src/data/portfolio.ts.",
      thumbnailImage: null,
      thumbnailAlt:
        "Editorial preview graphic for the AI-Assisted Content and Prompt System sample slot",
      visualTheme: "slate",
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview:
          "A structured workflow concept exploring how carefully designed prompts can speed up research organization, creative brainstorming, and content outlining while keeping human judgment central.",
        objective:
          "Reduce repetitive drafting friction by building reusable prompt patterns with clear role context, constraints, and formatting rules.",
        approach: [
          "Break creative tasks into discrete stages: audience research, angle exploration, outline, and refinement.",
          "Document prompt templates and review checklists inside Microsoft Office tools for repeatability.",
          "Verify every generated draft manually for accuracy, tone, and brand fit.",
        ],
        tools: ["Prompt Engineering", "Microsoft Word & Excel", "Editorial Review"],
        screenshotsNote:
          "No screenshots added yet. Attach workflow diagrams or documentation captures when ready.",
        screenshots: [],
        verifiedOutcome: null,
      },
    },
    {
      slug: "blockchain-miniapp-sandbox-study",
      title: "Self-Taught Blockchain Mini-App Exploration",
      category: "Technology & Self-Learning",
      shortDescription:
        "Based on my CV learning activities: hands-on self-study experimenting with small blockchain mini-apps and smart contract testing.",
      technologies: ["Blockchain Concepts", "Smart Contract Testing", "Mini-App Practice"],
      status: "Learning Experiment",
      isPlaceholder: true,
      placeholderNotice:
        "Personal self-learning showcase slot reflecting CV activities. Add GitHub repository links or testnet demos once published.",
      thumbnailImage: null,
      thumbnailAlt:
        "Editorial preview graphic for the Self-Taught Blockchain Mini-App Exploration slot",
      visualTheme: "emerald",
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview:
          "Reflecting my self-taught exploration of blockchain technology through online platforms, this slot documents foundational experiments with small mini-apps and smart contract testing.",
        objective:
          "Understand how decentralized applications, wallet interactions, and basic smart contracts behave in practice through hands-on experimentation.",
        approach: [
          "Follow structured online learning resources to understand core blockchain mechanics and contract logic.",
          "Build and test small experimental mini-apps and sample smart contracts in learning environments.",
          "Document observations and technical concepts systematically to strengthen broader digital literacy.",
        ],
        tools: ["Online Learning Platforms", "Smart Contract Sandboxes", "Mini-App Prototyping"],
        screenshotsNote:
          "No screenshots or repository links attached yet. Add verified GitHub links or learning notes in src/data/portfolio.ts.",
        screenshots: [],
        verifiedOutcome: null,
      },
    },
  ],
};

export const educationContent = {
  heading: "Academic Foundation & Core Qualities",
  subheading:
    "Verified educational milestones and personal strengths drawn directly from my academic record and CV.",
  timeline: [
    {
      index: "01",
      institution: "Rajshahi Polytechnic Institute",
      credential: "Diploma in Electronics Engineering",
      field: "Electronics Engineering",
      passingYear: "2024",
      gradeLabel: "CGPA",
      gradeValue: "3.29",
      location: "Rajshahi, Bangladesh",
      highlights: [
        "Built strong analytical, technical documentation, and systematic problem-solving habits.",
        "Developed adaptability across technical tools, workflows, and cross-functional communication.",
      ],
    },
    {
      index: "02",
      institution: "Hamidpur Nawdapara Pilot High School",
      credential: "Secondary School Certificate (SSC)",
      field: "Business Studies",
      passingYear: "2020",
      gradeLabel: "GPA",
      gradeValue: "4.61",
      location: "Rajshahi, Bangladesh",
      highlights: [
        "Established early grounding in business fundamentals, structured record-keeping, and commercial literacy.",
      ],
    },
  ] satisfies EducationItem[],
  qualitiesHeading: "Personal Qualities",
  qualities: [
    {
      title: "Positive Attitude",
      description: "Approaches responsibilities and new challenges with constructive energy and ownership.",
    },
    {
      title: "Attention to Detail",
      description: "Careful accuracy in data handling, layout alignment, and written documentation.",
    },
    {
      title: "Quick Learner",
      description: "Eager to pick up new creative tools, digital platforms, and emerging technologies.",
    },
    {
      title: "Adaptability",
      description: "Comfortable adjusting to new systems, workflows, and evolving project requirements.",
    },
    {
      title: "Communication Skills",
      description: "Clear coordination in Bangla (Native) and English (Advanced) across teams.",
    },
    {
      title: "Time Management",
      description: "Focused task execution to keep deliverables organized and on schedule.",
    },
  ],
};

export const learningJourneyContent = {
  eyebrow: "CONTINUOUS LEARNING",
  heading: "Learning Journey & Tech Experimentation",
  description:
    "Beyond formal engineering study, I actively teach myself emerging digital tools through online platforms—bridging creative thinking with hands-on technical curiosity.",
  pillars: [
    {
      title: "Blockchain Mini-Apps & Smart Contracts",
      tag: "Self-Taught Exploration",
      summary:
        "Studied blockchain fundamentals through online learning platforms and built and tested small experimental mini-apps and smart contracts to understand decentralized logic firsthand.",
      note: "Personal learning & experimentation — not presented as commercial blockchain work.",
    },
    {
      title: "Prompt Engineering & Creative Workflows",
      tag: "Applied Curiosity",
      summary:
        "Exploring structured prompt design to improve research clarity, content ideation, and everyday productivity alongside core creative and marketing skills.",
      note: "Continuously refined through daily practice.",
    },
    {
      title: "From Engineering & Business to Digital Craft",
      tag: "Multidisciplinary Mindset",
      summary:
        "Combining high-school Business Studies, a Diploma in Electronics Engineering, and creative digital marketing interests into a well-rounded, adaptable skill set.",
      note: "Always learning, always building.",
    },
  ],
};

export const contactContent = {
  heading: "Have a Project in Mind?",
  description:
    "Let's connect and explore how creative thinking and digital solutions can make an impact.",
};
