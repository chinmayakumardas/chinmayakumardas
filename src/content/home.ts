export const homeAbout = {
  intro: "Design engineer and frontend developer with 2+ years of experience building scalable React and Next.js products. I bridge product engineering and thoughtful UI/UX, with freelance work for SaaS founders and growing teams.",
  skills: ["UI/UX", "Product thinking", "Design systems", "Visual design", "Motion design"],
  experience: [
    { area: "Frontend & Design Engineer", work: "Full-time product role", period: "2024 – Present" },
    { area: "Freelance Design Engineer", work: "SaaS & web products", period: "2024 – Present" },
    { area: "UI/UX & Frontend Developer", work: "Websites & billing UI", period: "2023 – 2024" },
  ],
  tools: ["Figma", "React", "Next.js", "TypeScript", "Tailwind", "Claude", "Codex", "GitHub"],
} as const;

export const expertise = [
  { title: "Design", skills: ["UI/UX", "Visual design", "Design systems", "Prototyping"] },
  { title: "Engineering", skills: ["JavaScript", "TypeScript", "React", "Next.js", "Accessibility", "Performance"] },
  { title: "Creative Development", skills: ["Motion", "WebGL", "Creative coding", "Interactive experiences"] },
] as const;

export const services = [
  {
    title: "Website Design & Development",
    description: "Responsive websites that make your offer easy to understand and give visitors a clear next step.",
  },
  {
    title: "Frontend Engineering",
    description: "Accessible React and Next.js interfaces, from individual components to complete product workflows.",
  },
  {
    title: "UI/UX Design",
    description: "User flows, prototypes, and reusable interface patterns for new products or improvements to existing ones.",
  },
  {
    title: "Creative Development",
    description: "Purposeful motion and interactive WebGL experiences, with attention to performance and reduced-motion preferences.",
  },
] as const;
export const approach = [
  {
    number: "01",
    label: "Problem",
    title: "Find what’s blocking users",
    description: "I trace where people hesitate or drop off, so we fix the right thing first.",
  },
  {
    number: "02",
    label: "Solution",
    title: "Make the next step obvious",
    description: "I simplify screens and flows until people can finish their task without help.",
  },
  {
    number: "03",
    label: "Result",
    title: "Launch with confidence",
    description: "You get a product that works on any screen, loads quickly and is easy to grow.",
  },
] as const;
