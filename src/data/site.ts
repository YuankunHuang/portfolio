/**
 * Site-wide content. Everything here is plain data — edit this file to
 * update the Hero, Status, About, and Contact sections without touching
 * any component.
 */

export const site = {
  name: "Yuankun Huang",
  title: "Yuankun Huang — Game Systems & Performance",
  description:
    "Unity/C# engineer with 5+ years shipping game systems in production, including Mythic Heroes (10M+ downloads). Going deeper in C++20 on real-time performance, engine scalability, and trustworthy physics simulation.",
  url: "https://yuankunhuang.com",
  ogImage: "/social-image.png",
  resumeHref: "/YuankunHuang-Resume.pdf",
  resumeDownloadName: "YuankunHuang-Resume.pdf",
};

export const hero = {
  name: "Yuankun Huang",
  headline:
    "Five years shipping Unity games in production. Now going deep on real-time systems and performance.",
  subline:
    "Vancouver, BC · Unity / C# in production · C++20 after hours · Canadian citizen",
  intro:
    "I build scalable game systems for a living: Mythic Heroes (10M+ downloads) from early development through global launch and live ops, and now the live-event client framework on Top Museum at IGG Canada — profiling low-end mobile bottlenecks, cutting build size, and moving heavy collision work offline. After hours I work further down the stack in native C++20 on real-time performance, bottleneck diagnosis, and Tether, a small physics game built from first principles (fixed-step simulation, contacts, deterministic replay). My long-term vertical is trustworthy physics simulation: keeping contact and constraint solvers fast within a strict compute budget, and proving a run is right, not just repeatable. Not a claim of expertise yet; a direction with evidence attached.",
  stats: ["10M+ downloads shipped", "5+ years in production", "C# · C++20"],
  cta: { label: "Selected work ↓", href: "#work" },
  socialLinks: [
    { label: "GitHub", url: "https://github.com/YuankunHuang" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yuankun-huang/" },
  ],
};

export const now = {
  updated: "Dec 2026",
  items: [
    {
      label: "At work",
      value:
        "Top Museum at IGG Canada (test release on Google Play) — I lead the live-event client framework six other engineers have shipped 30+ event types on, plus Showcase build-size tooling and an offline 2D collision baker",
    },
    {
      label: "Building",
      value:
        "Tether — a native C++20 physics game: a vulnerable core swings a ball on a damped spring tether. Fixed-step simulation, contacts and deterministic replay, built by hand. Early, and private for now",
    },
    {
      label: "Next",
      value:
        "Jolt determinism & performance harness — once Tether Part 4 is done, aiming its record/replay/diff tooling at Jolt Physics for cross-build checks and a focused upstream contribution",
    },
    {
      label: "Archived",
      value:
        "rhythm-fruit-shop-cpp — a native C++20 practice game whose CI replays a recorded run that must reproduce the recorded result exactly, with an allocation-free gameplay path checked by headless tests",
    },
    {
      label: "Learning",
      value:
        "OMSCS (Computing Systems) at Georgia Tech — Fall 2026 Computer Animation coursework wrapping up; systems, concurrency and HPC courses ahead",
    },
    {
      label: "Listening to",
      value: "Hans Zimmer, Interstellar OST — volume too high, always",
    },
  ],
};

export const about = {
  heading: "Yuankun Huang",
  paragraphs: [
    "Games were how my mother and I first shared a language — puzzles solved together at one keyboard — and that mix of connection and learning still orients the work. I joined IGG Canada in 2020 as a Unity engineer and shipped Mythic Heroes from early development through global launch and years of live operations at 10M+ download scale, and now lead the live-event client framework on Top Museum.",
    "Games were the right first language, making something people come back to, where timing and feel have to hold together after the thing ships. I still love that problem, and I think the medium has a long future.",
    "As AI raises what a small team can finish, people will have more willingness to pay for attention and play, and games will take more of that. The same force is making simulation a factor of production for anything that has to act in the physical world. If the simulated world is wrong, everything trained on it inherits the lie. Looking real will get cheaper. What stays scarce is trust: a result you can reproduce, verify, and show your work for.",
    "I know the kind of work I stay for. Systems other people actually rely on. Depth over width. A quality compulsion I will not talk myself out of. Those habits were formed shipping live games under tight mobile budgets, and they are the exact spine real-time engines and physics simulation demand. So the years I want to spend next are grounded in C++ real-time systems and performance engineering, deepening vertically into physics simulation: contact and constraint solving that stays fast within a compute budget, and the discipline to tell a reproducible run from a correct one. A working conclusion. The map is not finished.",
    "My working style is front-loaded: a design doc before code, the tradeoff named before the commitment, a profiler before a guess. I prefer systems that are boring and correct to systems that are clever and fragile. Outside work I listen to Hans Zimmer scores loud enough that my neighbors have opinions, teach my mother math over video call, ski BC's slopes when there is snow, and play badminton when there is not.",
  ],
  skills: "C# · Unity · C++20 · Profiling & Optimization · .NET 8 · CMake · SignalR · CI",
  education: "M.S. Computer Science (Computing Systems), Georgia Tech OMSCS — in progress since Fall 2026 · Master of Digital Media, Centre for Digital Media (SFU)",
  archive: {
    label: "View early creative portfolio",
    url: "https://yuankunhuang.myportfolio.com/",
  },
};

export const contact = {
  message:
    "Open to conversations about real-time systems, engine performance, and physics simulation.",
  eligibility: "Canadian citizen, based in Metro Vancouver, open to relocation.",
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
