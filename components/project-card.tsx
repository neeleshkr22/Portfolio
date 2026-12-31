"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Maximize2, X } from "lucide-react"
import Image from "next/image"
import { FaGithub } from "react-icons/fa"
import type { Project } from "@/lib/projects"

function ProjectPreview({ project }: { project: Project }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={`Enlarge ${project.title} screenshot`}
        className="group/preview relative block w-full cursor-zoom-in rounded-xl focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
      >
        <span
          className={`grid place-items-center rounded-xl ring-1 ring-inset ring-white/10 ${project.backdrop ? "aspect-[8/5] p-[6%]" : ""}`}
          style={{ background: project.backdrop }}
        >
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            className={`h-auto w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out ${project.backdrop
              ? "rounded-[6px] shadow-[0_8px_24px_#0005] motion-safe:group-hover/preview:scale-[1.045]"
              : "rounded-xl motion-safe:group-hover/preview:scale-[1.025]"}`}
          />
        </span>
        <span className="absolute right-2 top-2 rounded-[8px] border border-white/15 bg-black/70 p-2 text-white backdrop-blur-sm transition-opacity group-focus-visible/preview:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/preview:opacity-100">
          <Maximize2 size={14} aria-hidden />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md motion-safe:animate-in motion-safe:fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[61] m-auto h-fit w-fit max-w-[94vw] outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-200"
        >
          <div className="mb-3 flex items-center justify-between gap-4 text-white">
            <Dialog.Title className="text-base font-semibold sm:text-lg">{project.title}</Dialog.Title>
            <Dialog.Close aria-label="Close preview" className="rounded-full bg-white/10 p-2 hover:bg-white/20">
              <X size={20} />
            </Dialog.Close>
          </div>
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            className="h-auto max-h-[calc(94dvh-4rem)] w-auto max-w-[min(94vw,1280px)] rounded-[8px] object-contain"
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

type ProjectCardProps = {
  project: Project
  index: number
  heading?: "h2" | "h3"
}

export function ProjectCard({ project, index, heading: Heading = "h3" }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 50px" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.42, delay: Math.min(index, 2) * 0.06, ease: "easeOut" }}
      className="grid items-center gap-5 motion-reduce:!transform-none motion-reduce:!opacity-100 rounded-2xl border border-white/10 bg-[#111112] p-3 transition-colors duration-300 hover:border-emerald-200/25 hover:bg-[#151516] motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:hover:shadow-[0_10px_32px_rgba(0,0,0,0.25)] focus-within:border-white/25 sm:grid-cols-[38%_1fr] sm:p-4 lg:gap-7"
    >
      <ProjectPreview project={project} />
      <div className="min-w-0 px-1 pb-2 sm:py-1 sm:pl-0 sm:pr-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Heading className="text-xl font-semibold leading-tight tracking-tight text-zinc-50 lg:text-2xl">
            {project.title}
          </Heading>
          <div className="flex items-center gap-3">
            <a
              href={`https://github.com/neeleshkr22/${project.repo}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              title="View on GitHub"
              className="motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 inline-flex h-9 items-center gap-2 px-1 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              <FaGithub size={18} />
              {!project.live && "GitHub"}
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live`}
                className="group/live inline-flex items-center gap-1 rounded-[8px] border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-1.5 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-300 hover:text-black"
              >
                Live
                <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover/live:-translate-y-0.5 motion-safe:group-hover/live:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400 lg:text-[15px]">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((name) => (
            <li key={name} className="rounded-[6px] border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}
