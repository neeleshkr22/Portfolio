import { useEffect, useState } from "react"

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
})

export function useDelhiClock() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setNow(Date.now())
    update()
    const interval = setInterval(update, 1000)
    document.addEventListener("visibilitychange", update)
    return () => {
      clearInterval(interval)
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  // Keep the server and first client render identical, even across New Year's Eve.
  if (now === null) return { time: "", year: "", hour: 0, day: 0 }

  // Delhi observes UTC+05:30 year-round.
  const delhi = new Date(now + 330 * 60_000)
  return {
    time: clock.format(now),
    year: delhi.getUTCFullYear(),
    hour: delhi.getUTCHours(),
    day: Math.floor(delhi.getTime() / 86_400_000),
  }
}
