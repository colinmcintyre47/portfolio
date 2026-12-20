// Source of truth: resume v5 (Dec 2026). Keep every line here something Colin can
// explain cold in an interview. No dollar amounts, no reporting lines, and Vital Hive
// security work is described only as hardening (never as fixing an incident).

export const links = {
  email: "colinmac419@gmail.com",
  github: "https://github.com/colinmcintyre47",
  linkedin: "https://www.linkedin.com/in/colin-mcintyre-896b53212",
  // public/ColinMcIntyre-Resume-v5.pdf is git-ignored (it has a phone number) but still
  // ships in the build. Regenerate it from the .docx whenever the resume changes.
  resume: "/ColinMcIntyre-Resume-v5.pdf",
};

export const SITE_URL = "https://colinmac.netlify.app";

export const experience = [
  {
    id: "vital-hive",
    role: "Chief Technology Officer",
    company: "Vital Hive Technologies",
    dates: "Sep 2026 – Present",
    meta: "Part-time contract · promoted from contract developer, Dec 2026",
    summary:
      "Small healthcare staffing startup that connects clinicians with care facilities. I'm the sole engineer, hands-on across mobile, API, web, and AWS.",
    stats: [
      { value: "2 · 1 · 2", label: "mobile apps · API · web portals" },
      { value: "87 → 838", label: "API tests" },
      { value: "5 / 5", label: "repos with required CI" },
      { value: "126 → 18", label: "calendar API calls per load" },
    ],
    bullets: [
      "Build and run two React Native apps, a NestJS API, and two React web portals on AWS.",
      "Built a full staging environment and a staging-to-production promotion flow in GitHub Actions.",
      "Grew the API's Jest suite from 87 to 838 tests and added required CI checks to every repo.",
      "Shipped GPS-verified clock-in/out, break tracking through invoices, and reliability scoring.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "React", "AWS", "GitHub Actions", "Jest"],
    caseStudy: "/vital-hive",
  },
  {
    id: "releconnect",
    role: "Software Engineer",
    company: "ReleConnect",
    dates: "Mar 2025 – Present",
    meta: "Part-time",
    summary: "Primary front-end engineer on a cross-platform React Native + TypeScript social app.",
    bullets: [
      "Built ReleControl, the internal admin dashboard for moderation, analytics, and community management.",
      "Shipped ReleChat, real-time in-app messaging, from design to production.",
      "Built a 20+ component library and an app-wide responsive layout with dark/light theming.",
      "Built ASP.NET Core (.NET 10) REST endpoints with EF Core migrations on PostgreSQL.",
    ],
    stack: ["React Native", "TypeScript", "React Context", "C#", "ASP.NET Core", "EF Core", "PostgreSQL"],
  },
  {
    id: "dekstech",
    role: "Web Developer",
    company: "Dekstech",
    dates: "Oct 2025 – Jan 2026",
    meta: "Contract",
    summary: "Contract web work: an AI image pipeline, automation scripts, and a Shopify storefront.",
    bullets: [
      "Built a Google Gemini API pipeline that recolors furniture product photos from a batch CSV.",
      "Wrote Python, TypeScript, and JavaScript automation scripts.",
      "Worked on the Shopify storefront.",
    ],
    stack: ["Gemini API", "Python", "TypeScript", "JavaScript", "Shopify"],
  },
];

export const internships = [
  {
    role: "Software Developer Intern",
    company: "United Wholesale Mortgage",
    dates: "May – Aug 2022",
    line: "Built full-stack apps in HTML/CSS, JavaScript, C#, and SQL on an Agile team.",
  },
  {
    role: "Software Developer Intern",
    company: "Internet Payment Exchange",
    dates: "May – Aug 2021",
    line: "Automated parts of a payment-processing workflow and built PHP web apps.",
  },
];

export const education = {
  degree: "B.S. Computer Science & Software Engineering",
  school: "Miami University, Oxford, OH",
  date: "May 2024",
};

// Matches the Technical Skills section of resume v5 (Dec 2026).
export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "SQL", "HTML/CSS", "Python"] },
  { group: "Frontend & Mobile", items: ["React", "React Native", "Expo", "React Context", "Responsive / cross-platform UI"] },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "ASP.NET Core", "Entity Framework Core", "Prisma", "REST APIs", "JWT", "OAuth 2.0"],
  },
  { group: "Data", items: ["PostgreSQL", "MySQL"] },
  {
    group: "Cloud & DevOps",
    items: ["AWS ECS Fargate", "RDS", "ECR", "Amplify", "CloudWatch", "Secrets Manager", "CloudFront", "GitHub Actions", "Expo EAS", "Git"],
  },
  { group: "Testing", items: ["Jest", "xUnit", "Moq", "TDD"] },
];
