/**
 * Site-wide content. Everything here is plain data — edit this file to
 * update the Hero, Status, About, and Contact sections without touching
 * any component.
 */

export const site = {
  name: "Yuankun Huang",
  title: "Yuankun Huang — Game Systems & Performance",
  description:
    "Unity/C# engineer with 5+ years shipping game systems in production, including Mythic Heroes (10M+ downloads). Going deeper in C++20 on real-time engine and platform systems, hardware-aware performance engineering, and reproducible verification.",
  url: "https://yuankunhuang.com",
  ogImage: "/og-card-2026-12.png",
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
    "I build scalable game systems for a living: Mythic Heroes (10M+ downloads) from early development through global launch and live ops, and now the live-event client framework on Top Museum at IGG Canada — profiling low-end mobile bottlenecks, cutting build size, and moving heavy computation offline. After hours I work further down the stack in native C++20 on engine and platform performance: cache-friendly data layouts, memory and concurrency diagnosis, napkin-math cost modeling, and deterministic replay as a verification guardrail. Not a claim of expertise yet; a direction with evidence attached.",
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
      label: "Focus",
      value:
        "Native C++20 real-time systems and performance — hardware-aware profiling, cache locality, memory and concurrency bottleneck diagnosis, and reproducible verification harnesses",
    },
    {
      label: "Archived",
      value:
        "rhythm-fruit-shop-cpp — a native C++20 practice game whose CI replays a recorded run that must reproduce the recorded result exactly, with an allocation-free gameplay path checked by headless tests",
    },
    {
      label: "Learning",
      value:
        "OMSCS (Computing Systems) at Georgia Tech — Fall 2026 coursework wrapping up; operating systems, computer architecture, concurrency and HPC courses ahead",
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
    "As AI makes generating feature code cheaper, the bottleneck shifts down the stack. Shipping code that merely works is no longer scarce; keeping a live real-time engine fast, scalable, and diagnosable on real hardware under strict frame and memory budgets is. That means listening to what the machine is actually doing — cache lines, memory lifetimes, lock contention, profiling traces — and building automated verification guardrails so regressions cannot sneak into production.",
    "I know the kind of work I stay for. Systems other people actually rely on. Depth over width. A profiler before a guess, and a quality compulsion I will not talk myself out of. Those habits were formed shipping live games under tight mobile budgets, and they point straight to where I want to spend the next years: engine and platform real-time systems and performance engineering — architecture, hardware-aware optimization, and reproducible verification. A working conclusion. The map is not finished.",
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
    "Open to conversations about real-time systems, engine architecture, and performance engineering.",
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
