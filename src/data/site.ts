/**
 * Site-wide content. Everything here is plain data — edit this file to
 * update the Hero, Status, About, and Contact sections without touching
 * any component.
 */

export const site = {
  name: "Yuankun Huang",
  title: "Yuankun Huang — Game Systems & Performance",
  description:
    "Yuankun Huang is a Vancouver-based software engineer focused on real-time systems, performance, and reliability. His work spans Unity games, hand tracking for rehabilitation, and personal C++ projects.",
  url: "https://yuankunhuang.com",
  ogImage: "/og-card-2026-12.png",
  resumeHref: "/YuankunHuang-Resume.pdf",
  resumeDownloadName: "YuankunHuang-Resume.pdf",
};

export const hero = {
  name: "Yuankun Huang",
  headline:
    "I build real-time systems and investigate what keeps them from working as they should.",
  subline:
    "Vancouver, BC · Unity / C# in production · C++20 after hours · Canadian citizen",
  intro:
    "I've been building software since 2020, both professionally and through personal projects. My work spans live-service mobile games, hand-tracking rehabilitation systems, and native C++ simulations.",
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
        "Real-time performance and reliability in C++20. I study how memory access and concurrency affect frame times and use deterministic replay to check for regressions.",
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
    "What I enjoy most about engineering is the moment an unfamiliar system starts to make sense.",
    "I like tracing a symptom through layers of software, questioning my assumptions, and designing an experiment that can prove me wrong. Sometimes the problem is in the code. Sometimes it's in the data, the timing, the hardware, or the way those pieces interact.",
    "At UBC, I rebuilt a stroke rehabilitation game using Ultraleap hand tracking. I worked on everything from calibrating the tracking system to exporting movement data for researchers. That project got me interested in the boundary between software and the physical world.",
    "The engineer I want to become is someone people can turn to when a complex system stops behaving as expected. Someone who can find out why, restore it, and help prevent the same failure from happening again.",
    "Outside work I listen to Hans Zimmer scores loud enough that my neighbors have opinions, teach my mother math over video call, ski BC's slopes when there is snow, and play badminton when there is not.",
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
    "Open to conversations about real-time systems, performance engineering, simulation, and software that connects to physical devices.",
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
