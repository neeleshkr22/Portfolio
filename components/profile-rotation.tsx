"use client"

import Image from "next/image"
import { useState } from "react"
import { RefreshCw } from "lucide-react"

const words = [
  ["開発者", "kaihatsusha", "Developer. Someone who builds software."],
  ["静寂", "seijaku", "Stillness. The quiet of a world at rest."],
  ["夜空", "yozora", "The night sky."],
  ["夢", "yume", "A dream, or something you hope to achieve."],
  ["夜明け", "yoake", "Daybreak. The first light of morning."],
  ["朝日", "asahi", "The morning sun."],
  ["始まり", "hajimari", "A beginning. The start of something new."],
  ["好奇心", "kōkishin", "Curiosity. The desire to find out more."],
  ["探求", "tankyū", "The pursuit of knowledge or understanding."],
  ["技術者", "gijutsusha", "Engineer. A specialist in technology."],
  ["設計", "sekkei", "Design. Planning how the parts fit together."],
  ["発想", "hassō", "An idea or a way of thinking."],
  ["創造", "sōzō", "Creation. Bringing something new into being."],
  ["集中", "shūchū", "Focus. Directing your attention to one thing."],
  ["挑戦", "chōsen", "A challenge. Taking on something difficult."],
  ["工夫", "kufū", "Ingenuity. Finding a clever way to do something."],
  ["職人", "shokunin", "An artisan who has mastered a craft."],
  ["成長", "seichō", "Growth. Developing over time."],
  ["夕暮れ", "yūgure", "Dusk. The time when daylight fades."],
  ["余白", "yohaku", "Negative space. The area left blank in a design."],
  ["情熱", "jōnetsu", "Passion. A deep enthusiasm for something."],
  ["冒険", "bōken", "An adventure into the unknown."],
  ["未来", "mirai", "The future. What lies ahead."],
  ["月光", "gekkō", "Moonlight. Light reflected by the moon."],
]

const avatars = [
  { src: "/Profilepic.jpg" },
  { src: "/avatars/messi-world-cup.jpg", position: "53% 50%" },
  { src: "/avatars/anime-focus.jpg" },
  { src: "/avatars/messi-number-ten.jpg" },
  { src: "/avatars/anime-freedom.jpg" },
  { src: "/avatars/golden-halo.jpg", position: "50% 75%" },
  { src: "/avatars/illustrated-portrait.jpg" },
  { src: "/avatars/messi-floodlights.jpg" },
  { src: "/avatars/anime-champion.jpg" },
  { src: "/avatars/messi-sun-rays.jpg" },
  { src: "/avatars/messi-champions-league.jpg" },
  { src: "/avatars/sunglasses.jpg" },
  { src: "/avatars/anime-get-up.jpg" },
  { src: "/avatars/clouds.jpg", position: "50% 44%" },
  { src: "/avatars/messi-amber.jpg" },
  { src: "/avatars/anime-victory.jpg" },
  { src: "/avatars/messi-stadium.jpg", position: "50% 49%" },
  { src: "/github-avatar.jpg" },
  { src: "/avatars/anime-discipline.jpg" },
  { src: "/avatars/monochrome.jpg" },
  { src: "/avatars/barcelona.webp", position: "50% 0%" },
  { src: "/avatars/anime-guard.jpg", position: "50% 0%" },
  { src: "/avatars/messi-ballon-dor.jpg" },
]

export function JapaneseBanner({ hour }: { hour: number }) {
  const [open, setOpen] = useState(false)
  const [offset, setOffset] = useState(0)
  const [word, reading, definition] = words[(hour + offset) % words.length]

  return (
    <div className="relative mb-8 flex flex-col items-center sm:mb-12">
      <button
        type="button"
        aria-label="Show next Japanese word"
        aria-describedby="word-definition"
        aria-controls="word-definition"
        aria-expanded={open}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(true) }}
        onPointerLeave={(event) => { if (event.pointerType === "mouse") setOpen(false) }}
        onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setOpen(true) }}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => { if (event.key === "Escape") setOpen(false) }}
        onClick={() => {
          setOffset((value) => (value + 1) % words.length)
          setOpen(true)
        }}
        className="w-[3.1em] select-none whitespace-nowrap rounded-xl text-[clamp(4rem,21vw,8rem)] font-bold leading-[1.12] text-zinc-500 transition-colors duration-300 hover:text-white focus-visible:text-white aria-expanded:text-white"
      >
        <span key={word} lang="ja" aria-hidden>
          {Array.from(word, (character, index) => (
            <span key={index} className="banner-character inline-block" style={{ animationDelay: index * 55 + "ms" }}>
              {character}
            </span>
          ))}
        </span>
        <span className="sr-only" aria-live="polite">{reading}. {definition}</span>
      </button>
      <div id="word-definition" hidden={!open}
        className="relative z-20 mt-3 w-64 max-w-full sm:absolute sm:top-full lg:left-[calc(50%+216px)] lg:top-0 lg:mt-0 rounded-xl border border-white/10 bg-[#1a1a1a] p-4 text-left shadow-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1">
        <div className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rotate-45 border-l border-t border-white/10 bg-[#1a1a1a] lg:left-0 lg:top-16 lg:-rotate-45" />
        <div className="mb-2 flex items-baseline justify-between">
          <span lang="ja" className="text-2xl font-bold text-white">{word}</span>
          <span className="text-sm italic text-zinc-400">/{reading}/</span>
        </div>
        <p className="mb-1 text-xs uppercase tracking-wider text-zinc-400">Noun</p>
        <p className="text-sm text-zinc-200">{definition}</p>
        <p className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2 text-xs text-emerald-200">
          <RefreshCw size={12} /> Click or tap for the next word
        </p>
      </div>
    </div>
  )
}

export function DailyAvatar({ day }: { day: number }) {
  const [offset, setOffset] = useState(0)
  const { src, position } = avatars[(day + offset) % avatars.length]

  return (
    <button type="button" title="Preview next profile picture" aria-label="Preview next profile picture"
      onClick={() => setOffset((value) => (value + 1) % avatars.length)}
      className="group relative shrink-0 rounded-full focus-visible:outline-offset-4">
      <span className="relative block size-32 overflow-hidden rounded-full border-[3px] border-gray-700 transition-colors duration-300 group-hover:border-emerald-300/60 sm:size-40 md:size-44">
        <Image key={src} src={src} alt="Neelesh Kumar’s avatar" fill sizes="176px" priority
          style={{ objectPosition: position }}
          className="object-cover motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500" />
      </span>
      <span className="absolute bottom-2 right-2 grid size-4 place-items-center rounded-full border-2 border-[#0a0a0a] bg-green-500 text-black sm:bottom-3 sm:right-3 sm:size-5 md:bottom-4 md:right-4">
        <RefreshCw size={12} className="opacity-0 transition-opacity [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100" />
      </span>
    </button>
  )
}
