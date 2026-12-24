export const homeAbout = {
  skills: ["UI/UX", "Design systems", "React", "TypeScript", "Motion"],
  experience: [
    { area: "SaaS interfaces", work: "Product workflows and dashboards" },
    { area: "Billing UI", work: "Frontend for billing workflows" },
    { area: "Websites", work: "Responsive sites for small teams" },
  ],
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
