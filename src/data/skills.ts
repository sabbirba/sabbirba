import { ISkillListItem } from "@/types";
const skills: ISkillListItem[] = [
  {
    title: "Programming Languages",
    items: [
      { title: "JavaScript", icon: "/skills/javascript.svg" },
      { title: "TypeScript", icon: "/skills/typescript.svg" },
      { title: "Python", icon: "/skills/python.svg" },
      { title: "Dart", icon: "/skills/dart.svg" },
      { title: "PHP", icon: "/skills/php.svg" },
      { title: "Rust", icon: "/skills/rust.svg" },
      { title: "Swift", icon: "/skills/swift.svg" },
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      { title: "HTML", icon: "/skills/html.svg" },
      { title: "CSS", icon: "/skills/css.svg" },
      { title: "React.js", icon: "/skills/react.svg" },
      { title: "Next.js", icon: "/skills/nextjs.svg" },
      { title: "Tailwind CSS", icon: "/skills/tailwind.svg" },
      { title: "Flutter", icon: "/skills/flutter.svg" },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { title: "Node.js", icon: "/skills/nodejs.svg" },
      { title: "Express.js", icon: "/skills/express.svg" },
      { title: "Hono", icon: "/skills/hono.svg" },
      { title: "MongoDB", icon: "/skills/mongodb.svg" },
      { title: "PostgreSQL", icon: "/skills/postgresql.svg" },
      { title: "MySQL", icon: "/skills/mysql.svg" },
      { title: "SQLite", icon: "/skills/sqlite.svg" },
      { title: "Redis", icon: "/skills/redis.svg" },
      { title: "Firebase", icon: "/skills/firebase.svg" },
    ],
  },
  {
    title: "Cloud & Tools",
    items: [
      { title: "Cloudflare", icon: "/skills/cloudflare.svg" },
      { title: "Docker", icon: "/skills/docker.svg" },
      { title: "Linux", icon: "/skills/linux.svg" },
      { title: "WordPress", icon: "/skills/wordpress.svg" },
      { title: "Git", icon: "/skills/git.svg" },
    ],
  },
];
export default skills;
