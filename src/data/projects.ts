import { IProjectItem, ProjectType, RepoType } from "@/types";
const projects: IProjectItem[] = [
  {
    id: "preconnect",
    title: "PreConnect",
    description:
      "Free, open-source app for BRAC University students: schedules, live seat status, CGPA and exam alerts. On iOS, Android, macOS, web, Chrome and Firefox. 5K+ Google Play downloads and 4.7★ from 200+ App Store ratings.",
    icon: "/projects/preconnect.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/sabbirba/preconnect",
    url: "https://preconnect.app",
    tags: ["Flutter", "Dart", "Swift", "Next.js"],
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
