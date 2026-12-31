import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { SkillList, type Skill } from "@/components/skills"
import batterseaLogo from "@/public/battersea-web-expert.webp"

type Experience = {
  company: string
  role: string
  period: string
  location?: string
  current?: boolean
  site?: string
  logo?: StaticImageData
  tools: Skill[]
  points: string[]
}

const experiences: Experience[] = [
  {
    company: "Battersea Web Expert",
    role: "Backend Developer",
    current: true,
    period: "August 2026 – Present",
    location: "Delhi, India",
    site: "https://www.batterseawebexpert.com/",
    logo: batterseaLogo,
    tools: ["TypeScript", "Node.js", "Docker"],
    points: [
      "Built 10+ REST API endpoints in TypeScript and Node.js across 5+ client projects, handling authentication, input validation, and business logic.",
      "Cut setup time by 50% by using Docker to standardize client environments across development, staging, and production.",
      "Integrated 5+ third-party APIs and fixed backend bugs, reducing average response time by 25%.",
    ],
  },
  {
    company: "CricDex",
    role: "Co-Founder",
    current: true,
    period: "Present",
    site: "https://cricdex.com/",
    tools: ["Python", "SQL", "Discord", "Next.js", "React", "Tailwind CSS"],
    points: [
      "Co-founded CricDex and helped design and develop a cricket game for 2,500+ Discord users.",
      "Fans trade player cards, build a playing XI, and compete in simulated matches. Together they’ve collected over 350,000 cards from a roster of 1,000+ cricketers.",
    ],
  },
  {
    company: "Joget Inc.",
    role: "Software Engineering Intern",
    period: "September 2025 – December 2025",
    location: "Malaysia (Remote)",
    tools: ["Python", "FastAPI", "Streamlit", "OpenAI", "FFmpeg"],
    points: [
      "Shipped features for Joget’s enterprise low-code platform and reduced repeated API calls by improving caching and query handling.",
      "Built a vector database utility for semantic search and tested how accurately Weaviate and Elysia retrieved information for AI chat workflows.",
      "Built a tool that turns recorded demos into technical documentation with transcripts, screenshots, and chapters.",
    ],
  },
  {
    company: "Hashtag Coding Society",
    role: "Vice President",
    period: "March 2024 – October 2025",
    location: "On-site",
    tools: [],
    points: [
      "Led 10+ campus events, including hackathons, workshops, and speaker sessions.",
      "Increased participation by 40% through mentorship and coding competitions.",
      "Coordinated joint events with at least three other colleges.",
    ],
  },
  {
    company: "Deloitte",
    role: "Data Analysis Trainee",
    period: "December 2023 – January 2024",
    location: "Remote",
    tools: ["Tableau"],
    points: [
      "Analyzed business data and built a Tableau dashboard to help stakeholders track key performance metrics.",
    ],
  },
]

export function ExperienceList({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? "h3" : "h2"
  const roles = preview ? experiences.slice(0, 3) : experiences

  return (
    <div className={preview ? "space-y-5" : "space-y-10"}>
      {roles.map((job) => (
        <article key={job.company} className={preview ? "experience-summary" : "experience-details"}>
          <header className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Heading className="text-lg font-semibold leading-7 tracking-tight text-zinc-50 sm:text-xl">
                  {job.site ? (
                    <a href={job.site} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-300">
                      {job.company}
                    </a>
                  ) : job.company}
                </Heading>
                {job.current && (
                  <span className="working-status">
                    <span aria-hidden className="status-dot" /> Working
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-zinc-400 sm:text-base">{job.role}</p>
            </div>
            <div className="flex flex-wrap gap-x-2 text-xs leading-relaxed text-zinc-400 sm:block sm:text-right sm:text-[15px]">
              <p>{job.period}</p>
              {job.location && <p>{job.location}</p>}
            </div>
          </header>

          {!preview && (
            <div className="mt-4 space-y-5 border-t border-white/10 pt-5">
              {job.tools.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="mb-2.5 font-semibold">Technologies &amp; Tools</h3>
                    <SkillList items={job.tools} compact />
                  </div>
                  {job.logo && (
                    <Image src={job.logo} alt="" className="h-auto w-32 rounded-[8px] bg-zinc-100 px-2.5 py-2" />
                  )}
                </div>
              )}
              <div>
                <h3 className="mb-2 font-semibold">What I’ve done</h3>
                <ul className="list-[square] space-y-1.5 pl-4 text-[15px] leading-relaxed text-zinc-400 marker:text-zinc-600">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </div>
          )}
        </article>
      ))}
      {preview && (
        <div className="pt-1 text-center">
          <Link href="/work" className="inline-flex rounded-[10px] border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-white/20 hover:bg-white/10">
            Show all work experiences
          </Link>
        </div>
      )}
    </div>
  )
}
