"use client"

import { useEffect, useState } from "react"
import { Loader, Music2 } from "lucide-react"
import Image from "next/image"

interface Track {
  isPlaying: boolean
  title: string
  artist: string
  album: string
  albumArt: string | null
  trackUrl: string
}

function SoundBars() {
  return (
    <span className="flex items-end gap-px h-3 shrink-0">
      {[0, 150, 75, 225].map((delay) => (
        <span
          key={delay}
          className="w-0.5 rounded-full bg-emerald-500"
          style={{
            height: "3px",
            animation: `sound-bar 0.9s ease-in-out ${delay}ms infinite`,
          }}
        />
      ))}
    </span>
  )
}

export function MusicWidget() {
  const [track, setTrack] = useState<Track | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const fetchTrack = async () => {
      try {
        const res = await fetch("/api/now-playing")
        if (res.ok) {
          const data: Track = await res.json()
          setTrack(data)
        }
      } catch {
        // silently fail
      } finally {
        setLoaded(true)
      }
    }
    fetchTrack()
    const interval = setInterval(fetchTrack, 30_000)
    return () => clearInterval(interval)
  }, [])

  if (!loaded) {
    return (
      <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
        <Loader className="size-3 shrink-0 animate-spin" />
        <span className="font-mono">loading</span>
      </div>
    )
  }

  const isPlaying = track?.isPlaying
  const title = track?.title
  const artist = track?.artist
  const albumArt = track?.albumArt

  if (!isPlaying && !title) {
    return (
      <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
        <Music2 className="size-3 shrink-0" />
        <span className="font-mono">not playing</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2.5">
      {isPlaying ? <SoundBars /> : <Music2 className="size-3 shrink-0 text-muted-foreground/50" />}

      {albumArt && (
        <Image
          src={albumArt}
          alt={title ?? "album art"}
          width={16}
          height={16}
          className="rounded-sm shrink-0"
          unoptimized
        />
      )}

      <div className="text-xs font-mono text-muted-foreground leading-none">
        <span className="text-foreground/80">{title}</span>
        {artist && <span className="text-muted-foreground"> — {artist}</span>}
      </div>
    </div>
  )
}
