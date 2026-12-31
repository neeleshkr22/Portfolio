"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useScroll } from "framer-motion"
import { FaGithub } from "react-icons/fa"

const links = [
  { href: "/", title: "Home" },
  { href: "/work", title: "Work" },
  { href: "/projects", title: "Projects" },
]

export function SiteNav() {
  const pathname = usePathname()
  const { scrollYProgress } = useScroll()
  const width = pathname === "/projects" ? "max-w-[960px]" : pathname === "/work" ? "max-w-[848px]" : "max-w-3xl"

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#0a0a0a]/85 backdrop-blur-xl">
      <div className={`${width} mx-auto flex items-center gap-4 px-4 py-4 text-[13px] text-zinc-400 sm:gap-8 sm:px-6 sm:text-sm`}>
        {links.map(({ href, title }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
            className="nav-link pb-0.5 transition-colors hover:text-white aria-[current=page]:font-medium aria-[current=page]:text-white">
            {title}
          </Link>
        ))}
        <a href="/neelesh.pdf" target="_blank" rel="noopener noreferrer" className="nav-link pb-0.5 transition-colors hover:text-white">Resume</a>
        <a href="https://github.com/neeleshkr22" target="_blank" rel="noopener noreferrer" aria-label="Neelesh on GitHub"
          className="ml-auto transition-colors hover:text-white">
          <FaGithub size={20} />
        </a>
      </div>
      <motion.div style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-emerald-300 motion-reduce:hidden" />
    </nav>
  )
}
