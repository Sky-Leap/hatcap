"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Music2, Pause, Play, SkipBack, SkipForward } from "lucide-react";

const tracks = [
  { title: "Ae Saali Zindagi — Jeetkar", artist: "MC GULKAAK", src: "/audio/ae-saali-zindagi.mp3" },
  { title: "BHARAM 2 — Jise Haqeeqat Samjha", artist: "MC GULKAAK", src: "/audio/bharam-2.mp3" },
  { title: "MAIN BADAL GAYA — Dard Ne Badal Diya", artist: "MC GULKAAK", src: "/audio/main-badal-gaya.mp3" },
  { title: "Panchi", artist: "MEMIXYZ", src: "/audio/panchi.mp3" },
  { title: "KHAALI KAMRA — Jis Ke Liye Ghar Tha", artist: "MC GULKAAK ft. SHARMILI", src: "/audio/khaali-kamra.mp3" },
  { title: "DILRUBA — Tu Mera Kal Thi", artist: "MC GULKAAK", src: "/audio/dilruba.mp3" },
  { title: "BE-NAAM", artist: "Jakariya Hasan Shuvo", src: "/audio/be-naam.mp3" },
  { title: "NALAYAK — When You Can’t Live Up to Their Dreams", artist: "ZAYIXYZ", src: "/audio/nalayak.mp3" },
];

type MusicPlayerContextValue = { playTrack: (index?: number) => void };
const MusicPlayerContext = createContext<MusicPlayerContextValue | null>(null);

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (!context) throw new Error("Music controls must be inside the site player.");
  return context;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function MusicAlbumPlayer({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState(false);
  const activeTrack = tracks[activeIndex];

  const playTrack = useCallback((index = activeIndex) => {
    setPlaybackError(false);
    setActiveIndex((index + tracks.length) % tracks.length);
    setIsPlaying(true);
  }, [activeIndex]);
  const moveTrack = (step: number) => playTrack(activeIndex + step);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false);
        setPlaybackError(true);
      });
    } else {
      audio.pause();
    }
  }, [activeIndex, isPlaying]);

  return (
    <MusicPlayerContext.Provider value={{ playTrack }}>
      {children}
      <audio
        ref={audioRef}
        src={activeTrack.src}
        preload="none"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => moveTrack(1)}
        onError={() => {
          if (isPlaying) {
            setIsPlaying(false);
            setPlaybackError(true);
          }
        }}
      />
      <aside className="album-dock" aria-label="HatCap soundtrack player">
        <div className="album-dock-icon" aria-hidden="true"><Music2 /></div>
        <div className="album-dock-track">
          <span className="album-dock-eyebrow">HATCAP SOUNDTRACK · {activeIndex + 1}/{tracks.length}</span>
          <label className="sr-only" htmlFor="album-track">Choose a track</label>
          <select id="album-track" value={activeIndex} onChange={(event) => playTrack(Number(event.target.value))}>
            {tracks.map((track, index) => <option value={index} key={track.src}>{track.title} · {track.artist}</option>)}
          </select>
          <div className="album-dock-progress-row">
            <span>{formatTime(currentTime)}</span>
            <input aria-label="Seek through track" type="range" min={0} max={duration || 0} step={1} value={Math.min(currentTime, duration || 0)} onChange={(event) => { if (audioRef.current) audioRef.current.currentTime = Number(event.target.value); }} disabled={!duration} />
            <span>{formatTime(duration)}</span>
          </div>
          {playbackError && <span className="album-dock-error" role="status">This track couldn&apos;t be loaded.</span>}
        </div>
        <div className="album-dock-controls">
          <button type="button" aria-label="Previous track" onClick={() => moveTrack(-1)}><SkipBack /></button>
          <button type="button" className="album-dock-toggle" aria-label={isPlaying ? "Pause music" : "Play music"} onClick={() => { setPlaybackError(false); setIsPlaying((playing) => !playing); }}>
            {isPlaying ? <Pause /> : <Play fill="currentColor" />}
          </button>
          <button type="button" aria-label="Next track" onClick={() => moveTrack(1)}><SkipForward /></button>
        </div>
      </aside>
    </MusicPlayerContext.Provider>
  );
}

export function MusicImageButton({ trackIndex }: { trackIndex?: number }) {
  const { playTrack } = useMusicPlayer();
  return (
    <button type="button" className="image-music-button" aria-label="Play HatCap soundtrack" onClick={() => playTrack(trackIndex)}>
      <Play fill="currentColor" aria-hidden="true" />
      <span>PLAY SOUNDTRACK</span>
    </button>
  );
}
