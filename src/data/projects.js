// src/data/projects.js
// live / repo: full URL, or null to hide that link.
// featured: true gives a project a full-width card above the others.
export const PROJECTS = [
  {
    id: "tokyoboyz",
    title: "Tokyo Boyz Microsite",
    tags: ["Front End"],
    description:
      "Trip microsite with routes, maps, and schedule. Focus on UX, mobile-first, and clean typography.",
    tech: ["React", "Vite"],
    live: null,
    repo: null,
  },
  {
    id: "pipeline-ci",
    title: "CI/CD Pipeline Hardening",
    tags: ["DevOps"],
    description:
      "Hardened CI pipelines with caching, artifact storage, and lint/test gating to speed up merges.",
    tech: ["GitHub Actions", "Docker"],
    live: null,
    repo: null,
  },
  {
    id: "component-lib",
    title: "Reusable Component Library",
    tags: ["Front End"],
    description:
      "Reusable React component library with docs and Storybook-like playground.",
    tech: ["React", "TypeScript"],
    live: null,
    repo: null,
  },
];
