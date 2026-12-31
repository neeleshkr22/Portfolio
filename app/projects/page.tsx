"use client"

import { useDelhiClock } from "@/lib/use-delhi-clock"
import { useState } from "react"
import { SiteNav } from "@/components/site-nav"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/projects"

const filters = [
  { label: "All", items: projects },
  { label: "Live", items: projects.filter((project) => project.live) },
  { label: "GitHub only", items: projects.filter((project) => !project.live) },
]

function ProjectsFooter() {
  const { time, year } = useDelhiClock()

  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-400">
      <span>Designed &amp; developed by <span className="text-white">Neelesh</span> · © {year}</span>
      <span>Delhi, India · {time}</span>
    </footer>
  )
}

export default function Projects() {
  const [active, setActive] = useState(filters[0])
  const reduceMotion = useReducedMotion()

  return (
    <main className="min-h-screen bg-[#0a0a0a] font-mono text-white">
      <SiteNav />

      <div className="mx-auto max-w-[960px] px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
        <header className="page-intro mb-6 flex flex-wrap items-center justify-between gap-5 sm:mb-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ fontFamily: "Domine, serif" }}>
            Projects<span className="text-emerald-300" aria-hidden>.</span>
          </h1>
          <div role="group" aria-label="Filter projects" className="flex rounded-xl border border-white/10 bg-white/[0.02] p-1 text-xs sm:text-sm">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.label}
                aria-pressed={filter === active}
                onClick={() => setActive(filter)}
                className="relative isolate flex items-center gap-1.5 rounded-[8px] px-2.5 py-2 text-zinc-400 transition-colors hover:text-white aria-pressed:text-white sm:px-3.5"
              >
                {filter === active && (
                  <motion.span
                    layoutId="selected-filter"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 440, damping: 35 }}
                    className="absolute inset-0 -z-10 rounded-[8px] bg-zinc-800 shadow-sm"
                  />
                )}
                {filter.label}
                <span className="text-xs tabular-nums text-zinc-400">{filter.items.length}</span>
              </button>
            ))}
          </div>
        </header>

        <section aria-label="Projects" className="grid gap-5">
          <p className="sr-only" role="status">{active.items.length} projects shown</p>
          {active.items.map((project, index) => (
            <ProjectCard key={project.repo} project={project} index={index} heading="h2" />
          ))}
        </section>

        <div className="my-10 text-center">
          <a
            href="https://github.com/neeleshkr22"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            <FaGithub size={16} />
            More on GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

        <ProjectsFooter />
      </div>
    </main>
  )
}
