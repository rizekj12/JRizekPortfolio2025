// src/data/projects.js
// Each entry: id, title, tags, description, tech, live, repo.
// live / repo: full URL, or null to hide that link.
// featured: true gives a project a full-width card above the others.
// logo, story, detail, status, liveLabel, theme and shots: only used by a featured project with shots.
// While this list is empty, the Projects section and its nav entry are hidden.
export const PROJECTS = [
  {
    id: "dental-site",
    title: "Stephanny Morales Alvarez",
    featured: true,
    theme: "gold",
    tags: ["Client Site"],
    description:
      "A portfolio site I built for a dentist in Cali, Colombia. Patients can read about services, see results and message the clinic, in Spanish or English.",
    detail:
      "A private admin page handles updates: post news, add photos and drag them into order.",
    tech: ["React", "Vite", "Material UI", "Firebase", "GitHub Actions"],
    live: "https://stephanny-portfolio.web.app/",
    liveLabel: "Visit the site",
    repo: null,
    shots: {
      main: { src: "/imgs/dental-site/home.webp", width: 1440, height: 1139, alt: "Home page of Stephanny Morales Alvarez's site, with a portrait in a white coat and a button to book an appointment" },
    },
  },
];
