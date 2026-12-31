import type { StaticImageData } from "next/image"
import cricdex from "@/public/projects/cricdex.webp"
import hiyori from "@/public/projects/hiyori.webp"
import quickinvo from "@/public/projects/quickinvo.webp"
import pixelCss from "@/public/projects/pixel-css.webp"
import layerforge from "@/public/projects/layerforge.webp"
import doctool from "@/public/projects/doctool.webp"
import moviefind from "@/public/projects/moviefind.webp"
import sketch from "@/public/projects/sketch.webp"
import inroute from "@/public/projects/inroute.webp"
import npmpack from "@/public/projects/npmpack.webp"
import restify from "@/public/projects/restify.webp"

export type Project = {
  title: string
  description: string
  image: StaticImageData
  tech: string[]
  repo: string
  live?: string
  backdrop?: string
}

const portfolio: Project[] = [
  {
    title: "CricDex",
    description: "A Discord bot where 2,500+ cricket fans collect and trade player cards, pick their playing XI, and compete in simulated matches.",
    image: cricdex,
    tech: ["Python", "SQL", "Discord", "Next.js", "React", "Tailwind CSS"],
    repo: "cricdex-site",
    live: "https://cricdex.com/",
    backdrop: "linear-gradient(135deg, #493310, #eab63f 38%, #ffdb83 60%, #78501a)",
  },
  {
    title: "Hiyori",
    description: "A private daily journal that brings reflections, mood ratings, and habits together in a color-coded calendar.",
    image: hiyori,
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    repo: "Hiyori",
    live: "https://hiyori-two.vercel.app/",
    backdrop: "linear-gradient(150deg, #0b353f, #48938b 32%, #f8bf74 70%, #9a6035)",
  },
  {
    title: "QuickInvo",
    description: "Create branded invoices, preview changes as you type, and export a PDF. Your billing details stay on your device.",
    image: quickinvo,
    tech: ["Next.js", "React", "Tailwind CSS", "jsPDF"],
    repo: "QuickInvo",
    live: "https://quick-invo.vercel.app/",
    backdrop: "radial-gradient(ellipse at 80% 90%, #bda5ff, transparent 60%), linear-gradient(130deg, #282164, #7266f8 48%, #2b2259)",
  },
  {
    title: "PIXEL.CSS",
    description: "Turn an image into pixel art, adjust the resolution and palette, then copy the generated HTML and CSS.",
    image: pixelCss,
    tech: ["Next.js", "React", "Tailwind CSS", "CSS"],
    repo: "PIXEL.CSS",
    live: "https://pixel-css.vercel.app/",
    backdrop: "linear-gradient(135deg, #296fa7, #83cbf1 35%, #d0c6ff 75%, #8073be)",
  },
  {
    title: "LayerForge",
    description: "Design posters with type tucked behind the subject of a photo. Fine-tune the mask and export the result as a PNG.",
    image: layerforge,
    tech: ["Next.js", "TypeScript", "GSAP", "IMG.LY"],
    repo: "Layer-Forge",
    live: "https://layer-forge-iota.vercel.app/",
    backdrop: "linear-gradient(125deg, #de7447, #ffc494 37%, #ffe1cf 60%, #599ed2)",
  },
  {
    title: "AI Auto Documentation Tool",
    description: "Turn a demo video into technical documentation with transcripts, screenshots, and automatically organized chapters.",
    image: doctool,
    tech: ["Python", "FastAPI", "Streamlit", "OpenAI", "FFmpeg"],
    repo: "auto-documentation-tool",
    live: "https://auto-documentation-tool-frontend.onrender.com/",
  },
  {
    title: "Movie Finder",
    description: "Search the TMDB catalog, explore trending films, and see popular picks based on searches tracked in Appwrite.",
    image: moviefind,
    tech: ["React", "Node.js", "Appwrite", "TMDB API"],
    repo: "Movie-Finder",
    live: "https://movieeefinderr.netlify.app/",
  },
  {
    title: "AI Criminal Sketch Matching",
    description: "Generate facial sketches from text with Stable Diffusion and compare them against over 10,000 records using CNN and SVM models.",
    image: sketch,
    tech: ["Python", "Flask", "React", "TensorFlow", "OpenCV"],
    repo: "AI-forensic-sketching",
  },
  {
    title: "InRoute",
    description: "A voice-enabled route finder that helps people with disabilities navigate cities using community reports of obstacles.",
    image: inroute,
    tech: ["React", "Express", "MongoDB", "Gemini API"],
    repo: "InRoute",
  },
  {
    title: "Project-Launcher",
    description: "Start a full-stack hackathon project with a single command that sets up React, Express, Tailwind, and Zod.",
    image: npmpack,
    tech: ["React", "Express", "Node.js", "Zod", "Tailwind CSS"],
    repo: "Project-Launcher",
  },
  {
    title: "Restify – REST Client",
    description: "A REST client built for Warewe Consultancy to compose requests, inspect responses, and revisit request history stored in PostgreSQL.",
    image: restify,
    tech: ["Next.js", "MikroORM", "PostgreSQL", "TypeScript"],
    repo: "Restify",
  },
]

export const projects = portfolio.sort((a, b) => Number(!!b.live) - Number(!!a.live))
