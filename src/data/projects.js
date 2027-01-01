// src/data/projects.js
// Each entry: id, title, tags, description, tech, live, repo.
// live / repo: full URL, or null to hide that link.
// featured: true gives a project a full-width card above the others.
// logo, story, detail, status, liveLabel, theme and shots: only used by a featured project with shots.
// While this list is empty, the Projects section and its nav entry are hidden.
export const PROJECTS = [
  {
    id: "triptai",
    title: "TriptAi",
    featured: true,
    tags: ["Full Stack", "AI"],
    logo: "/imgs/triptai/logo.svg",
    description:
      "An AI travel planner. Answer a few questions in a chat, and it plans every day of the trip: stops on a map, places to eat, local events and your bookings.",
    story:
      "It started as a site I made so my friends and I could share one itinerary for a trip to Japan. It grew into a planner for any trip.",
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
    id: "dental-site",
    title: "Dental practice website",
    featured: true,
    theme: "gold",
    tags: ["Client Site"],
    description:
      "A portfolio site I built for Stephanny Morales Alvarez, a dentist in Cali, Colombia. Patients can read about services, see results and message the clinic, in Spanish or English.",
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
