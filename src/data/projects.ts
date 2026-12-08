export type ProjectKind = "Game" | "App" | "Tool" | "Group project";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  kind: ProjectKind;
  /** One-line pitch, used in the carousel. */
  summary: string;
  /** A few sentences for the card. */
  description: string;
  /** How AI was used to build or power the project (omitted when not relevant). */
  ai?: string;
  tags: string[];
  /** Image URLs (screenshots live in each project's own repo). */
  screenshots?: string[];
  /** Primary action, first link is the big button. */
  links: ProjectLink[];
  /** Card / carousel accent colour. */
  accent: string;
}

const gh = (repo: string): ProjectLink => ({
  label: "GitHub",
  href: `https://github.com/yewmeng28/${repo}`,
});
const pages = (repo: string, label: string): ProjectLink => ({
  label,
  href: `https://yewmeng28.github.io/${repo}/`,
});

/** Raw GitHub URLs for images that live in a project's repo. */
const shots = (repo: string, branch: string, dir: string, names: string[]) =>
  names.map(
    (n) => `https://raw.githubusercontent.com/yewmeng28/${repo}/${branch}/${dir}${n}.png`,
  );
const docs = (repo: string, names: string[]) =>
  shots(repo, "main", "docs/screenshots/", names);

/** Images bundled with the portfolio (for projects without a repo of their own to host them). */
const local = (slug: string, names: string[]) =>
  names.map((n) => `${import.meta.env.BASE_URL}projects/${slug}/${n}`);

export const projects: Project[] = [
  {
    title: "In Too Deep",
    kind: "Game",
    summary: "A gyroscope fishing game for your phone.",
    description:
      "Flick to cast, tilt against the fish to keep the line in the green, then sell your catch and upgrade your boat. 8 locations, 41 species and 101 strange 'aberrant' forms, all in pixel art.",
    ai: "Built almost entirely in pair-programming sessions with Claude Code. The pixel art is drawn by Python scripts that the AI helped write, and CI replays a headless-Chrome playthrough to take screenshots.",
    tags: ["TypeScript", "Vite", "Gyroscope", "Pixel art", "PWA"],
    screenshots: shots("in-too-deep", "screenshots", "", ["02-harbour", "11-fight", "04-atlantis"]),
    links: [pages("in-too-deep", "Play"), gh("in-too-deep")],
    accent: "#2a9d8f",
  },
  {
    title: "Habitat",
    kind: "App",
    summary: "Build habits, focus, and grow a living pixel world.",
    description:
      "Track daily habits and streaks, run focus timers, and every finished session plants a tree in a hand-drawn habitat that grows into forests, tundra, marsh and floating islands. Works offline, no account.",
    ai: "Designed and built with Claude Code, from the habit engine to the world rendering. Even the iPhone-sized README screenshots are produced by an automated workflow.",
    tags: ["React", "TypeScript", "PWA", "Canvas"],
    screenshots: docs("habitat", ["habitat-woodland", "focus", "habitat-tundra"]),
    links: [pages("habitat", "Open"), gh("habitat")],
    accent: "#6a994e",
  },
  {
    title: "Neko-ya",
    kind: "Game",
    summary: "A cosy pixel-art café, for cats.",
    description:
      "Neighbourhood cats drop in as guests while Mochi, Yuki and Kuro help run the place. Pet them, earn their trust, and grow the café. Phaser 3 with per-cat personalities and procedural purrs.",
    ai: "Claude Code did most of the build, working from a game design document. Game logic (petting recognition, cat behaviour) is plain TypeScript with unit tests the AI wrote and ran.",
    tags: ["Phaser 3", "TypeScript", "Vite", "PWA", "Supabase"],
    screenshots: local("neko-ya", ["cafe.png", "cafe-2.png", "title.png"]),
    links: [pages("neko-ya", "Play"), gh("neko-ya")],
    accent: "#e76f51",
  },
  {
    title: "Ptero-Sore",
    kind: "Game",
    summary: "Shoot pterosaurs with a finger gun, using your webcam.",
    description:
      "Make a finger gun, aim with your fingertip and snap your thumb to shoot. Hand tracking runs locally in the browser with MediaPipe, so nothing is uploaded.",
    ai: "Uses an on-device ML model (MediaPipe Hand Landmarker) for gesture control, with no cloud inference.",
    tags: ["React", "Phaser 3", "MediaPipe", "Web Audio"],
    screenshots: local("ptero-sore", ["menu.png", "how-to-play.png"]),
    links: [pages("ptero-sore", "Play"), gh("ptero-sore")],
    accent: "#bc6c25",
  },
  {
    title: "MagPie",
    kind: "App",
    summary: "A spending tracker where a magpie sorts coins into pie slices.",
    description:
      "Local-first spending tracker with pie and bar views, 12-month trends, recurring bill detection and split expenses. Imports bank statements on-device. Nothing leaves your browser.",
    ai: "Built with Claude Code. Statements MagPie can't parse can be handed to Claude, which replies with JSON to import and guesses categories. Claude also produced a 27-finding UX review of the app.",
    tags: ["React", "TypeScript", "IndexedDB", "OCR", "PWA"],
    screenshots: docs("magpie", ["spending", "trends", "owed"]),
    links: [pages("magpie", "Open"), gh("magpie")],
    accent: "#4361ee",
  },
  {
    title: "Health Tracker",
    kind: "App",
    summary: "Food, weight and daily limits, backed by ~690 Singapore dishes.",
    description:
      "An offline PWA that logs meals across five mealtimes, tracks weight against a goal and computes daily calorie and nutrient targets. Describe a meal in plain words and it's matched on-device.",
    ai: "Built with Claude Code. The food database was compiled by prompting an LLM for nutrition values (prompt kept in the repo) and then reviewed. Values are estimates.",
    tags: ["JavaScript", "Python", "PWA", "Offline-first"],
    screenshots: local("health-tracker", ["today.png", "foods.png", "weight.png"]),
    links: [gh("health-tracker")],
    accent: "#2b9348",
  },
  {
    title: "Heavy Metal",
    kind: "App",
    summary: "A workout and run tracker with no build step and no backend.",
    description:
      "Plain HTML/CSS/JS offline workout log: setlists, warm-up and drop sets, a rest timer and history, with data kept in your browser and exportable.",
    ai: "Written with help from Claude Code as a lightweight, dependency-free experiment.",
    tags: ["Vanilla JS", "PWA", "localStorage"],
    screenshots: local("heavy-metal", ["train.png", "library.png", "run.png"]),
    links: [pages("heavy-metal", "Open"), gh("heavy-metal")],
    accent: "#6c757d",
  },
  {
    title: "GoWhere?",
    kind: "App",
    summary: "A place journal: pin, rate and revisit your favourite spots.",
    description:
      "Pin places on a map, rate each detail by category, keep a wishlist, log visits and spending, and spin a wheel when you can't decide. Offline-capable, no accounts.",
    ai: "Built with Claude Code assistance, with a feedback log used to steer improvements.",
    tags: ["Vanilla JS", "Maps", "PWA"],
    screenshots: local("go-where", ["map.png", "list.png"]),
    links: [gh("go-where")],
    accent: "#e63946",
  },
  {
    title: "Sort Sort Day",
    kind: "App",
    summary: "Map your rooms, track what's stored where, tidy with quests.",
    description:
      "Draw each room as a grid of mergeable cells and layers, record items in storage spaces, search across the house and clear tidy-up quests while Bandit the cat 'borrows' things.",
    tags: ["React", "TypeScript", "IndexedDB", "PWA"],
    screenshots: docs("sort-sort-day", ["map", "quests", "search"]),
    links: [pages("sort-sort-day", "Open"), gh("sort-sort-day")],
    accent: "#f4a261",
  },
  {
    title: "TrackStar",
    kind: "Tool",
    summary: "Split any song into stems, then get sheet music and tabs.",
    description:
      "A local music practice studio: separate instruments with Demucs, transcribe to sheet music, guitar tabs and MIDI, then loop, slow down and transpose to play along.",
    ai: "Combines local ML models (stem separation and transcription) with an optional Gemini panel for song breakdowns and voice or text control of the mixer. Built with AI coding assistants.",
    tags: ["React", "FastAPI", "Python", "Demucs", "Gemini"],
    screenshots: local("trackstar", ["upload.png", "mixer.png", "score.png"]),
    links: [gh("justbuildlah")],
    accent: "#7209b7",
  },
  {
    title: "Theory Quest",
    kind: "App",
    summary:
      "Personal project to help my piano students with their theory practice, built on React",
    description:
      "My first ever frontend application, built for my piano students. Click to try it out!",
    tags: ["React"],
    screenshots: local("theory-quest", ["welcome.jpg", "topics.jpg", "quiz.jpg"]),
    links: [
      {
        label: "Play Theory Quest",
        href: "https://yewmeng28.github.io/theory-quest/",
      },
    ],
    accent: "#3a86ff",
  },
  {
    title: "Miss April's Gig Economy",
    kind: "Group project",
    summary: "3D rogue-like game built on Unity and C++",
    description:
      "My second larger-scale game group project with NUS coursemates.",
    tags: ["Unity", "C++"],
    screenshots: local("miss-aprils-gig-economy", ["banner.jpg", "logo.jpg"]),
    links: [
      {
        label: "Project page",
        href: "https://uvents.nus.edu.sg/event/23rd-steps/module/CS4350/project/2",
      },
    ],
    accent: "#ff006e",
  },
  {
    title: "Inheritance",
    kind: "Group project",
    summary: "Open-world puzzle solving VR game built on Unreal Engine 4",
    description:
      "My first larger-scale game group project with NUS coursemates.",
    tags: ["Unreal Engine 4", "VR"],
    screenshots: local("inheritance", ["tree.jpg", "mountain.jpg", "shrine.jpg"]),
    links: [
      {
        label: "Project page",
        href: "https://uvents.nus.edu.sg/event/22nd-steps/module/CS3247/project/1",
      },
    ],
    accent: "#8338ec",
  },
];
