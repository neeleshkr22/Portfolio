import type { IconType } from "react-icons"
import { FaDatabase, FaExchangeAlt } from "react-icons/fa"
import {
  SiAmazonwebservices, SiC, SiCplusplus, SiDiscord, SiDjango, SiDocker, SiDrizzle, SiExpress,
  SiFastapi, SiFfmpeg, SiFlask, SiFramer, SiGit, SiGooglecloud, SiGreensock, SiHono,
  SiJavascript, SiLangchain, SiLinux, SiMongodb, SiNextdotjs, SiNodedotjs, SiNumpy,
  SiOpenai, SiOpencv, SiPandas, SiPostgresql, SiPrisma, SiPython, SiReact, SiScikitlearn,
  SiStreamlit, SiTableau, SiTailwindcss, SiTensorflow, SiTypescript,
} from "react-icons/si"

const icons = {
  TypeScript: [SiTypescript, "#459af7"],
  JavaScript: [SiJavascript, "#f7df1e"],
  Python: [SiPython, "#67aae0"],
  C: [SiC, "#aac6ea"],
  "C++": [SiCplusplus, "#559ced"],
  SQL: [FaDatabase, "#90b9de"],
  React: [SiReact, "#61dafb"],
  "Next.js": [SiNextdotjs, "#fff"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  "Framer Motion": [SiFramer, "#f48fce"],
  GSAP: [SiGreensock, "#a3e635"],
  "Node.js": [SiNodedotjs, "#68ba55"],
  Express: [SiExpress, "#fff"],
  WebSockets: [FaExchangeAlt, "#c4b5fd"],
  Django: [SiDjango, "#44b78b"],
  FastAPI: [SiFastapi, "#2dd4bf"],
  Flask: [SiFlask, "#fff"],
  Hono: [SiHono, "#ff7435"],
  PostgreSQL: [SiPostgresql, "#7aafe9"],
  MongoDB: [SiMongodb, "#47a248"],
  Prisma: [SiPrisma, "#d9e2f0"],
  Drizzle: [SiDrizzle, "#c5f74f"],
  Pandas: [SiPandas, "#bbadff"],
  NumPy: [SiNumpy, "#70b8ec"],
  "Scikit-learn": [SiScikitlearn, "#f7931e"],
  TensorFlow: [SiTensorflow, "#ff8d23"],
  OpenCV: [SiOpencv, "#64bcff"],
  LangChain: [SiLangchain, "#93e2d4"],
  Tableau: [SiTableau, "#ea944d"],
  Docker: [SiDocker, "#2496ed"],
  AWS: [SiAmazonwebservices, "#ff9900"],
  "Google Cloud": [SiGooglecloud, "#5799ff"],
  Git: [SiGit, "#f05032"],
  Linux: [SiLinux, "#f5d75e"],
  Discord: [SiDiscord, "#818cf8"],
  Streamlit: [SiStreamlit, "#ff6060"],
  OpenAI: [SiOpenai, "#eee"],
  FFmpeg: [SiFfmpeg, "#6bc577"],
} satisfies Record<string, [IconType, string]>

export type Skill = keyof typeof icons

const groups = {
  Languages: ["TypeScript", "JavaScript", "Python", "C", "C++", "SQL"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
  Backend: ["Node.js", "Express", "WebSockets", "Django", "FastAPI", "Flask", "Hono"],
  Databases: ["PostgreSQL", "MongoDB", "Prisma", "Drizzle"],
  "Data & AI": ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "OpenCV", "LangChain", "Tableau"],
  "Cloud & tools": ["Docker", "AWS", "Google Cloud", "Git", "Linux"],
} satisfies Record<string, Skill[]>

export function SkillList({ items, compact = false }: { items: Skill[]; compact?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((name) => {
        const [Icon, color] = icons[name]
        return (
          <li key={name} title={compact ? name : undefined}
            className={`skill-item flex items-center justify-center gap-2 rounded-[7px] border border-white/10 bg-white/[0.04] text-[13px] text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] ${compact ? "h-9 border-dashed px-2.5 sm:w-10 sm:px-0" : "px-2.5 py-1.5"}`}>
            <Icon size={compact ? 18 : 15} style={{ color }} aria-hidden />
            <span className={compact ? "sm:sr-only" : undefined}>{name}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function Skills() {
  return (
    <div className="space-y-4">
      {Object.entries(groups).map(([label, items]) => (
        <div key={label} className="grid gap-2 sm:grid-cols-[104px_1fr]">
          <h3 className="text-sm font-medium text-zinc-400 sm:pt-1.5">{label}</h3>
          <SkillList items={items} />
        </div>
      ))}
    </div>
  )
}
