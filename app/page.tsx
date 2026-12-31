"use client"
import { motion } from "framer-motion"
import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/projects"
import { ExperienceList } from "@/components/experience"
import { Contact } from "@/components/contact"
import { useDelhiClock } from "@/lib/use-delhi-clock"
import { SiteNav } from "@/components/site-nav"
import { Skills } from "@/components/skills"
import { DailyAvatar, JapaneseBanner } from "@/components/profile-rotation"
import Link from "next/link"
import { useState, useEffect } from "react"
import { FaTwitter, FaLinkedin, FaGithub, FaExternalLinkAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa"
import { SiGmail } from "react-icons/si"

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

export default function Portfolio() {
  const { time, year, hour, day } = useDelhiClock()
  const [contributions, setContributions] = useState<{total: number, days: {count: number, date: string, level: number}[]}>({ total: 0, days: [] })

  // Fetch real GitHub contribution data
  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const response = await fetch('https://github-contributions-api.jogruber.de/v4/neeleshkr22?y=last')
        const data = await response.json()
        setContributions({
          total: data.total?.lastYear || 0,
          days: data.contributions || []
        })
      } catch (error) {
        console.error('Failed to fetch GitHub contributions:', error)
      }
    }
    fetchContributions()
  }, [])

  // Group contributions by weeks (7 days each)
  const getWeeks = () => {
    const weeks: {count: number, date: string, level: number}[][] = []
    for (let i = 0; i < contributions.days.length; i += 7) {
      weeks.push(contributions.days.slice(i, i + 7))
    }
    return weeks
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: '"Saira", sans-serif' }}>
      <SiteNav />

      <div className="home-content mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-10">
        <JapaneseBanner hour={hour} />

        {/* Profile Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-16"
        >
          {/* Profile Header */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mb-8 text-center sm:text-left">
            <DailyAvatar key={day} day={day} />
            <div className="flex-1">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: '"Domine", serif' }}>Neelesh Kumar</h1>
                <svg className="w-6 h-6" viewBox="0 0 22 22" fill="none">
                  <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" fill="#1d9bf0"/>
                </svg>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mb-4" style={{ fontFamily: '"Roboto Mono", monospace' }}>20 · Engineer · Developer · Builder</p>
              <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-5 social-links">
                <a href="mailto:neeleshrana22@gmail.com" className="text-gray-400 hover:text-white transition-colors" title="Email">
                  <SiGmail className="w-5 h-5" />
                </a>
                <a href="https://github.com/neeleshkr22" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="GitHub">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/neelesh-kumar-rana-a7b903290/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="LinkedIn">
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a href="https://x.com/neeleshkr22" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Twitter">
                  <FaTwitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* About */}
          <motion.div variants={fadeInUp} className="mb-10">
            <h2 className="text-base sm:text-lg font-bold text-white mb-3" style={{ fontFamily: '"Roboto Mono", monospace' }}>About</h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed" style={{ fontFamily: '"Saira", sans-serif' }}>
              I turn ideas into production-ready applications. Whether it’s designing intuitive UIs, building solid backends, or shipping it. I enjoy owning the full development lifecycle. Focused on real-world problem solving, with an eye for clean design, performance, and reliability.
            </p>
          </motion.div>

          {/* Location & Time */}
          <motion.div variants={fadeInUp} className="flex items-center justify-center sm:justify-start gap-4 sm:gap-6 text-sm sm:text-base text-gray-500" style={{ fontFamily: '"Saira", sans-serif' }}>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="w-3 h-3" />
              <span>Delhi, India</span>
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="w-3 h-3" />
              <span>{time}</span>
            </div>
          </motion.div>
        </motion.section>

        {/* Work Experience */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-base sm:text-lg font-bold text-white mb-6" style={{ fontFamily: '"Roboto Mono", monospace' }}>
            Experience
          </motion.h2>
          <motion.div variants={fadeInUp}>
            <ExperienceList preview />
          </motion.div>
        </motion.section>

        {/* Projects */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-base sm:text-lg font-bold text-white mb-6" style={{ fontFamily: '"Roboto Mono", monospace' }}>
            Projects
          </motion.h2>

          <div className="space-y-4">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.repo} project={project} index={index} />
            ))}
          </div>

          <motion.div variants={fadeInUp} className="mt-6 text-center">
            <Link 
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white transition-all font-mono group"
            >
              Show All Projects
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-base sm:text-lg font-bold text-white mb-6" style={{ fontFamily: '"Roboto Mono", monospace' }}>
            Skills
          </motion.h2>

          <motion.div variants={fadeInUp}>
            <Skills />
          </motion.div>
        </motion.section>

        {/* GitHub Activity Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-base sm:text-lg font-bold text-white mb-6" style={{ fontFamily: '"Roboto Mono", monospace' }}>
            GitHub Activity
          </motion.h2>

          <motion.div variants={fadeInUp}>
            {/* Month labels - hidden on mobile */}
            <div className="hidden sm:flex mb-2 text-xs text-gray-500 pl-8">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
                <div key={month} className="flex-1 text-center">{month}</div>
              ))}
            </div>

            {/* Contribution grid - scrollable on mobile, full width on desktop */}
            <div className="flex gap-[3px] overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0">
              {/* Weeks */}
              {contributions.days.length > 0 ? (
                getWeeks().map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[3px] flex-shrink-0 sm:flex-1">
                    {week.map((day, dayIdx) => (
                      <div
                        key={dayIdx}
                        title={`${day.count} contributions on ${day.date}`}
                        className={`w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] rounded-[2px] cursor-pointer transition-all hover:ring-1 hover:ring-white/50 ${
                          day.level === 0 ? 'bg-[#1a1a1a]' :
                          day.level === 1 ? 'bg-[#3a3a3a]' :
                          day.level === 2 ? 'bg-[#5a5a5a]' :
                          day.level === 3 ? 'bg-[#8a8a8a]' :
                          'bg-[#ffffff]'
                        }`}
                      />
                    ))}
                  </div>
                ))
              ) : (
                // Placeholder while loading
                Array.from({ length: 52 }).map((_, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[3px] flex-shrink-0 sm:flex-1">
                    {Array.from({ length: 7 }).map((_, dayIdx) => (
                      <div
                        key={dayIdx}
                        className="w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] rounded-[2px] bg-[#1a1a1a] animate-pulse"
                      />
                    ))}
                  </div>
                ))
              )}
            </div>

            {/* Legend and stats */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-2">
              <p className="text-xs sm:text-sm text-gray-400 font-mono text-center sm:text-left">
                {contributions.total > 0 ? `${contributions.total} contributions in the last year` : 'Loading contributions...'}
              </p>
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs text-zinc-400 font-mono">Less</span>
                <div className="flex gap-1">
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-[#1a1a1a]"></div>
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-[#3a3a3a]"></div>
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-[#5a5a5a]"></div>
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-[#8a8a8a]"></div>
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-[#ffffff]"></div>
                </div>
                <span className="text-xs text-gray-500 font-mono">More</span>
              </div>
            </div>

            {/* Follow link */}
            <div className="mt-4 text-right">
              <a 
                href="https://github.com/neeleshkr22" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-white transition-colors font-mono inline-flex items-center gap-2"
              >
                Follow me on GitHub
                <FaExternalLinkAlt className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </motion.section>

        <Contact />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 font-mono">
            <div className="text-center sm:text-left">
              Designed & Developed by <span className="text-white">Neelesh</span>
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> · </span>
              © {year}. All rights reserved.
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="w-3 h-3" />
              <span>Delhi, India · {time}</span>
            </div>
          </div>
        </motion.footer>
      </div>
    </main>
  )
}
