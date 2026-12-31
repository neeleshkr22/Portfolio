"use client"

import { ArrowUpRight, FileText, Mail, Plus } from "lucide-react"
import { motion } from "framer-motion"

function ContactArtwork() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="contact-grid absolute inset-0" />
      <svg viewBox="0 0 720 300" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="wave-color">
            <stop stopColor="#6ee7b7" stopOpacity=".52" />
            <stop offset=".48" stopColor="#2dd4bf" stopOpacity=".09" />
            <stop offset="1" stopColor="#7dd3fc" stopOpacity=".48" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#wave-color)" strokeWidth=".8" className="contact-waves">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i}
              d={`M-20 ${147 + i * 6} C135 ${177 - i * 4}, 120 ${329 + i}, 350 ${279 + i * 3} S590 ${160 - i * 5}, 740 ${214 + i * 6}`} />
          ))}
        </g>
      </svg>
    </div>
  )
}

export function Contact() {
  return (
    <motion.section
      aria-labelledby="contact-title"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="contact-panel relative mx-2 mb-16 border border-dashed border-emerald-100/20 px-5 py-12 text-center sm:py-16"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return
        const panel = event.currentTarget
        const bounds = panel.getBoundingClientRect()
        panel.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`)
        panel.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`)
      }}
    >
      <ContactArtwork />
      {["-left-2 -top-2", "-right-2 -top-2", "-bottom-2 -left-2", "-bottom-2 -right-2"].map(position => (
        <Plus key={position} aria-hidden className={`absolute size-4 text-emerald-200/70 ${position}`} />
      ))}
      <div className="relative">
        <h2 id="contact-title" className="roboto-mono text-[clamp(1.2rem,5.4vw,2rem)] font-bold tracking-tight">
          Let’s work <span className="bg-gradient-to-r from-emerald-100 to-teal-300 bg-clip-text text-transparent">together</span>
        </h2>
        <p className="mb-7 mt-3 text-sm text-zinc-400 sm:text-base">Have a project in mind? I’d love to hear about it.</p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="mailto:neeleshrana22@gmail.com"
            className="contact-action bg-white text-zinc-950 hover:bg-emerald-100 hover:shadow-[0_0_28px_#6ee7b733]">
            <Mail size={16} /> Email Me
          </a>
          <a href="/neelesh.pdf" target="_blank" rel="noopener noreferrer"
            className="contact-action group border border-white/15 bg-zinc-900 text-zinc-200 hover:border-emerald-200/40 hover:text-white">
            <FileText size={16} /> Resume
            <ArrowUpRight size={14} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.section>
  )
}
