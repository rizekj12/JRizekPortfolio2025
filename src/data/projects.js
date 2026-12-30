// src/data/projects.js
// live / repo: full URL, or null to hide that link.
// featured: true gives a project a full-width card above the others.
// logo, detail, status and shots: only used by a featured project.
export const PROJECTS = [
  {
    id: "triptai",
    title: "TriptAi",
    featured: true,
    tags: ["Full Stack", "AI"],
    logo: "/imgs/triptai/logo.svg",
    description:
      "An AI travel planner. Answer a few questions in a chat, and it plans every day of the trip: stops on a map, places to eat, local events and your bookings.",
    detail:
      "Claude writes the plan. The server then checks each stop against real map data and corrects pins that are off.",
    tech: ["React", "Node + Express", "Claude API", "Supabase", "Docker", "Railway"],
    status: "In private beta",
    live: "https://triptai-production-282a.up.railway.app/",
    repo: "https://github.com/rizekj12/TriptAi",
    shots: {
      main: { src: "/imgs/triptai/itinerary.webp", width: 1296, height: 1198, alt: "TriptAi itinerary for day 2 in Barcelona, with a route map and five stops" },
      inset: { src: "/imgs/triptai/chat.webp", width: 700, height: 726, alt: "TriptAi planning chat asking about the trip" },
    },
  },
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
