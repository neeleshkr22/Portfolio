import { ExperienceList } from "@/components/experience"
import { SiteNav } from "@/components/site-nav"

export const metadata = {
  title: "Work Experience | Neelesh Kumar",
  description: "Neelesh’s work at Battersea Web Expert, CricDex, Joget, Hashtag Coding Society, and Deloitte.",
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] font-sans text-white">
      <SiteNav />
      <div className="mx-auto max-w-[848px] px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <header className="page-intro mb-10 sm:mb-14">
          <h1 className="text-3xl font-semibold tracking-tight">Work Experience</h1>
          <p className="mt-1.5 text-zinc-400 sm:text-lg">My roles, the tools I’ve used, and what I’ve built along the way.</p>
        </header>
        <ExperienceList />
      </div>
    </main>
  )
}
