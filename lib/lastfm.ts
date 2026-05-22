export interface NowPlayingTrack {
  isPlaying: boolean
  title: string
  artist: string
  album: string
  albumArt: string | null
  trackUrl: string
}

export async function getNowPlaying(): Promise<NowPlayingTrack> {
  const apiKey = process.env.LASTFM_API_KEY
  const username = process.env.LASTFM_USERNAME

  if (!apiKey || !username) {
    return { isPlaying: false, title: "", artist: "", album: "", albumArt: null, trackUrl: "" }
  }

  const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${username}&api_key=${apiKey}&format=json&limit=1`

  const res = await fetch(url, { next: { revalidate: 0 } })
  if (!res.ok) {
    return { isPlaying: false, title: "", artist: "", album: "", albumArt: null, trackUrl: "" }
  }

  const data = await res.json()
  const tracks = data?.recenttracks?.track
  if (!tracks || tracks.length === 0) {
    return { isPlaying: false, title: "", artist: "", album: "", albumArt: null, trackUrl: "" }
  }

  const track = Array.isArray(tracks) ? tracks[0] : tracks
  const isPlaying = track["@attr"]?.nowplaying === "true"

  const images: { size: string; "#text": string }[] = track.image ?? []
  const large = images.find((i) => i.size === "extralarge") ?? images.find((i) => i.size === "large")
  const albumArt = large?.["#text"] ?? null

  return {
    isPlaying,
    title: track.name ?? "",
    artist: track.artist?.["#text"] ?? "",
    album: track.album?.["#text"] ?? "",
    albumArt: albumArt && albumArt.length > 0 ? albumArt : null,
    trackUrl: track.url ?? "",
  }
}
