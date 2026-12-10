import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { VideoControls } from "../VideoControls";
import "./VideoPlayer.css";

export interface VideoPlayerTrack {
  src: string;
  /** Código do idioma, ex.: `pt-BR`. */
  lang: string;
  label: string;
}

export interface VideoPlayerProps extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  src: string;
  /** Nome do vídeo. */
  label: string;
  poster?: string;
  /** Legendas WebVTT. */
  tracks?: VideoPlayerTrack[];
  className?: string;
}

/** `<video>` já ligado aos controles do Sonido: busca, volume, velocidade, legendas, PiP, tela cheia e atalhos. */
export function VideoPlayer({ src, label, poster, tracks = [], className, ...rest }: VideoPlayerProps) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"playing" | "paused" | "buffering">("paused");
  const [time, setTime] = useState({ current: 0, duration: 0 });
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [caption, setCaption] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  // Com vários players na tela, o teclado vale só para o que está sob o ponteiro ou o foco.
  const [engaged, setEngaged] = useState(false);
  const [canPip, setCanPip] = useState(false);
  useEffect(() => setCanPip("pictureInPictureEnabled" in document), []);

  useEffect(() => {
    const change = () => setFullscreen(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);

  const sync = () => {
    const el = video.current;
    if (!el) return;
    setTime({ current: el.currentTime, duration: Number.isFinite(el.duration) ? el.duration : 0 });
    setBuffered(el.buffered.length ? el.buffered.end(el.buffered.length - 1) : 0);
  };
  const toggle = () => {
    const el = video.current;
    if (!el) return;
    // `play()` rejeita quando o navegador bloqueia ou a fonte falha: o estado fica em pausa.
    if (el.paused) el.play()?.catch(() => setStatus("paused"));
    else el.pause();
  };

  return (
    <div
      ref={root}
      data-slot="video-player"
      className={cx("sn-player", className)}
      role="group"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: com o foco no player, os atalhos de teclado valem
      tabIndex={0}
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setEngaged(false);
      }}
      {...rest}
    >
      {/* biome-ignore lint/a11y/useMediaCaption: as legendas vêm de quem usa, pela prop tracks */}
      <video
        ref={video}
        className="sn-player__video"
        src={src}
        poster={poster}
        aria-label={label}
        playsInline
        preload="metadata"
        onClick={toggle}
        onPlay={() => setStatus("playing")}
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus("paused")}
        onWaiting={() => setStatus("buffering")}
        onTimeUpdate={sync}
        onDurationChange={sync}
        onProgress={sync}
        onVolumeChange={(e) => {
          setVolume(e.currentTarget.volume);
          setMuted(e.currentTarget.muted);
        }}
        onRateChange={(e) => setRate(e.currentTarget.playbackRate)}
      >
        {tracks.map((t) => (
          <track key={t.lang} kind="captions" src={t.src} srcLang={t.lang} label={t.label} />
        ))}
      </video>
      <VideoControls
        shortcuts={engaged}
        status={status}
        time={time}
        buffered={buffered}
        onPlayPause={toggle}
        onSeek={(s) => {
          if (video.current) video.current.currentTime = s;
          setTime((prev) => ({ ...prev, current: s }));
        }}
        volume={volume}
        onVolumeChange={(v) => {
          if (video.current) video.current.volume = v;
          setVolume(v);
        }}
        muted={muted}
        onMuteToggle={() => {
          if (video.current) video.current.muted = !muted;
          setMuted(!muted);
        }}
        rate={rate}
        onRateChange={(r) => {
          if (video.current) video.current.playbackRate = r;
          setRate(r);
        }}
        captionTracks={tracks.map((t) => ({ key: t.lang, label: t.label }))}
        captionKey={caption}
        onCaptionsChange={(key) => {
          for (const t of Array.from(video.current?.textTracks ?? [])) {
            t.mode = t.language === key ? "showing" : "disabled";
          }
          setCaption(key);
        }}
        fullscreen={fullscreen}
        onFullscreenToggle={() => {
          if (document.fullscreenElement) void document.exitFullscreen?.();
          else void root.current?.requestFullscreen?.();
        }}
        onPictureInPictureToggle={
          canPip
            ? () => {
                if (document.pictureInPictureElement) void document.exitPictureInPicture();
                else video.current?.requestPictureInPicture?.().catch(() => {});
              }
            : undefined
        }
      />
    </div>
  );
}
