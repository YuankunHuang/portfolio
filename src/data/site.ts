import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Keep shared URLs stable, but send visitors to fresh assets after each update.
function assetUrl(name: string) {
  const version = createHash("sha256").update(readFileSync(`public/${name}`)).digest("hex").slice(0, 12);
  return `/${name}?v=${version}`;
}

const name = "Yuankun Huang";
const headline = "Software Engineer, Real-Time Systems & Performance";
const resumeDownloadName = "YuankunHuang-Resume.pdf";

export const site = {
  name,
  title: `${name} — ${headline}`,
  description:
    "I’m Yuankun Huang, a software engineer in Vancouver. I lead live-event framework development at IGG Canada and build real-time simulations and native C++ games.",
  writingDescription: "Notes on real-time systems, performance engineering and game development.",
  url: "https://yuankunhuang.com",
  ogImage: assetUrl("og-card-2026-12.png"),
  resumeHref: assetUrl(resumeDownloadName),
  resumeDownloadName,
};

export const hero = {
  name,
  headline,
  subline: "Vancouver, BC · Canadian citizen · Open to relocation",
  intro:
    "I’ve spent 5+ years shipping mobile games at IGG Canada. I now lead development of the live-event framework for Museum Go. My six teammates and I have used it to build 30+ event types.",
  languages: ["C++", "C#", "Python"],
  cta: { label: "Selected work ↓", href: "#work" },
};

export const now = {
  updated: "Dec 2026",
  items: [
    {
      label: "At IGG",
      value:
        "For Museum Go, I turned 5 million simulated ball launches into 1.1 MB of paths that phones can replay without running physics.",
    },
    {
      label: "Projects",
      value:
        "I built Kodama, a full-stack simulation for 10,000 agents, and Rhythm Fruit Shop, a native C++ rhythm game with deterministic replay.",
    },
    {
      label: "Studying",
      value: "I’m pursuing an M.S. in Computer Science at Georgia Tech.",
    },
    {
      label: "Listening to",
      value: "Hans Zimmer, Interstellar OST — volume too high, always",
    },
  ],
};

export const about = {
  heading: name,
  paragraphs: [
    "My mother and I used to sit at one keyboard and solve puzzles together. That’s how I got interested in games, and it’s still my favorite way to learn how something works.",
    "At IGG Canada, I owned the chat client for Mythic Heroes from development through global launch and live operations. On Museum Go, I now lead the work on a framework that lets engineers add events without changing the central hub. I also mentor new client engineers.",
    "One of my favorite bugs showed up only on phones. Three graphics looked fine in the editor but disappeared on the device. I traced the problem to a culling check in Unity’s native C++ source, corrected the mesh bounds in the game client and verified all three renderers on device.",
    "At UBC’s Faculty of Medicine, I was the sole engineer on TrAIT, a stroke rehabilitation game. The question there was how to make every target reachable for a player with limited movement. I mapped each player’s range of motion to the full screen and let them select a target by holding their hand still.",
    "Outside work I teach my mother math over video calls, ski BC’s slopes when there’s snow and play badminton when there isn’t.",
  ],
  experience: [
    {
      organization: "IGG Canada",
      role: "Software Engineer, Game Client Systems",
      dates: ["Sep 2020 – Sep 2024", "May 2025 – Present"],
    },
    {
      organization: "University of British Columbia",
      role: "Software Engineer, The HIVE, Faculty of Medicine",
      dates: ["Jan 2024 – Jan 2025"],
    },
  ],
  skills: [
    { label: "Languages", value: hero.languages.join(" · ") },
    { label: "Full-stack", value: "Unity · .NET 8 · Protobuf · SignalR · MessagePack" },
    { label: "Systems", value: "Real-time simulation · Deterministic replay · Performance profiling · Regression testing" },
    { label: "AI tools", value: "GPT · Codex · Claude Code · Antigravity · Cursor" },
    { label: "Build", value: "CMake · GitHub Actions" },
  ],
  education: [
    { degree: "M.S. Computer Science", school: "Georgia Institute of Technology", year: "2026 – Present" },
    { degree: "Master of Digital Media", school: "Centre for Digital Media, Vancouver", year: "2021" },
    { degree: "B.Eng. Telecommunication Engineering", school: "Queen Mary University of London (joint with BUPT)", year: "2019" },
  ],
  archive: {
    label: "View early creative portfolio",
    url: "https://yuankunhuang.myportfolio.com/",
  },
};

export const contact = {
  message:
    "Open to conversations about real-time systems, performance engineering, simulation, and software that connects to physical devices.",
  eligibility: "Canadian citizen, based in Vancouver, BC, open to relocation.",
  methods: [
    { label: "Email", value: "me@yuankunhuang.com", href: "mailto:me@yuankunhuang.com" },
    {
      label: "LinkedIn",
      value: "/in/yuankun-huang",
      href: "https://www.linkedin.com/in/yuankun-huang/",
    },
    { label: "GitHub", value: "YuankunHuang", href: "https://github.com/YuankunHuang" },
  ],
};

/** Show the Writing entry in the navbar once there are enough posts. */
export const showWriting = false;

export const navigation = {
  brand: "YH",
  links: [
    { label: "Work", href: "/work/" },
    ...(showWriting ? [{ label: "Writing", href: "/writing/" }] : []),
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
};
