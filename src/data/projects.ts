import {
  faAppStoreIos,
  faChrome,
  faFirefoxBrowser,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";
import { IProjectItem, ProjectType, RepoType } from "@/types";
const projects: IProjectItem[] = [
  {
    id: "preconnect-app",
    title: "PreConnect App",
    description:
      "Free, open-source app for BRAC University students: schedules, live seat status, CGPA and exam alerts. 5K+ Google Play downloads and 4.7★ from 200+ App Store ratings.",
    icon: "/projects/preconnect.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/sabbirba/preconnect",
    stores: [
      {
        name: "App Store (iPhone, iPad and Mac)",
        url: "https://apps.apple.com/app/id6791423431",
        icon: faAppStoreIos,
      },
      {
        name: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.sabbirba.preconnect",
        icon: faGooglePlay,
      },
      {
        name: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/preconnect/fcfkbdogaciifaihbfhnaijfhdcjokca",
        icon: faChrome,
      },
      {
        name: "Firefox Add-ons",
        url: "https://addons.mozilla.org/firefox/addon/preconnect/",
        icon: faFirefoxBrowser,
      },
    ],
    tags: ["Flutter", "Dart", "Swift", "Kotlin"],
  },
  {
    id: "preconnect-web",
    title: "PreConnect Web",
    description:
      "Student portal that works in any browser: live seat status, routine planner, class and exam schedules, and a CGPA calculator.",
    icon: "/projects/preconnect.png",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    url: "https://preconnect.app",
    tags: ["Next.js", "React", "TypeScript", "Bun"],
  },
  {
    id: "preconnect-api",
    title: "PreConnect API",
    description:
      "The service behind PreConnect: live seat updates, bus times, academic calendar, notifications and campus printing.",
    icon: "/projects/preconnect.png",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    url: "https://api.preconnect.app",
    tags: ["Bun", "Hono", "TypeScript", "Docker"],
  },
  {
    id: "lamppost",
    title: "Lamppost",
    description:
      "Website and in-house tools for a government-registered, youth-led non-profit in Pirganj, Thakurgaon.",
    icon: "/projects/lamppost.png",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    url: "https://lamppost.org.bd",
    tags: ["WordPress", "PHP", "JavaScript", "MySQL"],
  },
  {
    id: "agami",
    title: "Agami",
    description:
      "Online shop for digital subscriptions in Bangladesh, with bKash payment, running on Cloudflare Workers.",
    icon: "/projects/agami.png",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    url: "https://agami.bd",
    tags: ["React", "TypeScript", "Cloudflare Workers", "D1"],
  },
  {
    id: "freelabs",
    title: "FreeLabs",
    description:
      "Finds empty computer labs at BRAC University by day and time slot, for practice or study.",
    icon: "/projects/freelabs.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    url: "https://freelabs.sabbirba.com",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "preprinttui",
    title: "preprinttui",
    description:
      "Terminal dashboard in Rust that shows PreConnect's printers live.",
    icon: "/skills/rust.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/sabbirba/preprinttui",
    tags: ["Rust", "Ratatui"],
  },
];
export default projects;
