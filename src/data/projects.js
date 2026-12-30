// src/data/projects.js
// Each entry: id, title, tags, description, tech, live, repo.
// live / repo: full URL, or null to hide that link.
// featured: true gives a project a full-width card above the others.
// While this list is empty, the Projects section and its nav entry are hidden.
export const PROJECTS = [
  {
    id: "dental-site",
    title: "Portfolio Site for a Dentist",
    tags: ["Client Site"],
    description:
      "A site in Spanish and English for a dentist in Cali, Colombia, with services, a photo gallery and news. A private admin page handles updates: post news, add photos and drag them into order.",
    tech: ["React", "Vite", "Material UI", "Firebase", "GitHub Actions"],
    live: null,
    repo: null,
  },
];
