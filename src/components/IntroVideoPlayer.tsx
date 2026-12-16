import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { UiLanguage } from '../types/atlas';
import { UI_STRINGS } from '../data/i18n';
import {
  getBundledOfficialPhotoUrl,
  getLocalDocumentaryVideoUrl,
  getLocalOfflinePhoto,
  resolveOfficialMedia,
} from './HeritageMediaBanner';

declare global {
  interface Window {
    AndroidTTS?: {
      isAvailable: () => boolean;
      speak: (text: string, langTag: string, utteranceId: string) => void;
      stop: () => void;
    };
    __atlasAndroidTtsDone?: (utteranceId: string) => void;
  }
}

export interface VideoChapter {
  title: string;
  caption: string;
  durationSec: number;
}

interface IntroVideoPlayerProps {
  title: string;
  subtitle?: string;
  siteId: string;
  countryIso2?: string;
  chapters: VideoChapter[];
  uiLang: UiLanguage;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function splitSpeechChunks(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const rawParts = normalized.split(/(?<=[.!?؟،;؛])\s+/);
  const chunks: string[] = [];
  let buf = '';
  for (const part of rawParts) {
    if ((buf + ' ' + part).trim().length <= 165) {
      buf = (buf + ' ' + part).trim();
    } else {
      if (buf) chunks.push(buf);
      buf = part.trim();
    }
  }
  if (buf) chunks.push(buf);
  return chunks.length > 0 ? chunks : [normalized];
}

export const IntroVideoPlayer: React.FC<IntroVideoPlayerProps> = ({
  title,
  subtitle,
  siteId,
  countryIso2,
  chapters,
  uiLang,
}) => {
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [narrate, setNarrate] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [photoStage, setPhotoStage] = useState<0 | 1 | 2 | 3>(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastSpokenChapterRef = useRef<number>(-1);
  const speechActiveRef = useRef<boolean>(false);
  const chunkWatchdogRef = useRef<number | null>(null);

  const safeChapters = useMemo(() => {
    const base =
      chapters.length > 0
        ? chapters
        : [
            {
              title,
              caption: subtitle || title,
              durationSec: 12,
            },
          ];
    return base.map((ch) => ({
      ...ch,
      durationSec: Math.max(ch.durationSec, Math.ceil(ch.caption.length / 12), 10),
    }));
  }, [chapters, title, subtitle]);

  const chapterStarts = useMemo(() => {
    const starts: number[] = [];
    let acc = 0;
    for (const ch of safeChapters) {
      starts.push(acc);
      acc += ch.durationSec;
    }
    return starts;
  }, [safeChapters]);

  const totalDuration = useMemo(() => {
    return safeChapters.reduce((sum, ch) => sum + ch.durationSec, 0);
  }, [safeChapters]);

  const activeChapterIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < chapterStarts.length; i++) {
      if (elapsed >= chapterStarts[i]) idx = i;
    }
    return idx;
  }, [elapsed, chapterStarts]);

  const activeChapter = safeChapters[activeChapterIdx] || safeChapters[0];

  const bundledUrl = getBundledOfficialPhotoUrl(siteId, countryIso2);
  const remoteUrl = resolveOfficialMedia(siteId, countryIso2)?.imageUrl;
  const localFallbackUrl = getLocalOfflinePhoto(siteId, countryIso2);
  const videoUrl = getLocalDocumentaryVideoUrl(siteId, countryIso2);

  const activePhotoSrc =
    photoStage === 0
      ? bundledUrl
      : photoStage === 1
        ? remoteUrl
        : photoStage === 2
          ? localFallbackUrl
          : undefined;

  const handlePhotoError = () => {
    setPhotoStage((prev) => {
      if (prev === 0) return remoteUrl ? 1 : 2;
      if (prev === 1) return 2;
      return 3;
    });
  };

  const clearWatchdog = useCallback(() => {
    if (chunkWatchdogRef.current !== null) {
      window.clearTimeout(chunkWatchdogRef.current);
      chunkWatchdogRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    speechActiveRef.current = false;
    clearWatchdog();
    if (typeof window !== 'undefined') {
      window.__atlasAndroidTtsDone = undefined;
      if (window.AndroidTTS) {
        try {
          window.AndroidTTS.stop();
        } catch {
          // ignore
        }
      }
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    }
  }, [clearWatchdog]);

  const primeMobileMedia = useCallback(() => {
    if (videoRef.current && !videoFailed) {
      try {
        videoRef.current.play().catch(() => {});
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && !window.AndroidTTS?.isAvailable?.()) {
      try {
        window.speechSynthesis.resume?.();
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        u.rate = 2;
        window.speechSynthesis.speak(u);
      } catch {
        // ignore
      }
    }
  }, [videoFailed]);

  // Escape key closes fullscreen theater
  useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isExpanded]);

  // Reset player whenever subject changes
  useEffect(() => {
    setIsPlaying(false);
    setElapsed(0);
    setVideoFailed(false);
    setPhotoStage(bundledUrl ? 0 : remoteUrl ? 1 : 2);
    lastSpokenChapterRef.current = -1;
    stopSpeech();
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch {
        // ignore
      }
    }
  }, [siteId, title, bundledUrl, remoteUrl, stopSpeech]);

  // Sync HTML5 <video> element with isPlaying
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, videoFailed, videoUrl]);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  // Playback timer — holds gracefully only while TTS is actively speaking, with watchdog safety
  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setElapsed((prev) => {
        const curStart = chapterStarts[activeChapterIdx] ?? 0;
        const curEnd = curStart + (safeChapters[activeChapterIdx]?.durationSec ?? 12);
        const next = prev + dt;

        if (narrate && speechActiveRef.current && next >= curEnd - 0.15) {
          return Math.max(prev, curEnd - 0.15);
        }

        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, totalDuration, narrate, activeChapterIdx, chapterStarts, safeChapters]);

  // Continuous voice narration via Android native TTS bridge OR Web SpeechSynthesis
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hasAndroidTts = Boolean(window.AndroidTTS && window.AndroidTTS.isAvailable());
    const hasWebSpeech = 'speechSynthesis' in window;

    if (!isPlaying || !narrate || (!hasAndroidTts && !hasWebSpeech)) {
      stopSpeech();
      if (!isPlaying) lastSpokenChapterRef.current = -1;
      return;
    }

    if (lastSpokenChapterRef.current === activeChapterIdx) return;
    lastSpokenChapterRef.current = activeChapterIdx;

    let cancelled = false;
    const chunks = splitSpeechChunks(`${activeChapter.title}. ${activeChapter.caption}`);
    if (chunks.length === 0) return;

    const advanceAfterChapter = () => {
      speechActiveRef.current = false;
      clearWatchdog();
      if (cancelled) return;
      if (activeChapterIdx < safeChapters.length - 1) {
        const nextStart = chapterStarts[activeChapterIdx + 1] ?? 0;
        setElapsed(nextStart);
      } else {
        setElapsed(totalDuration);
        setIsPlaying(false);
      }
    };

    if (hasAndroidTts && window.AndroidTTS) {
      try {
        window.AndroidTTS.stop();
        speechActiveRef.current = true;
        let chunkIdx = 0;

        const speakAndroidNext = () => {
          if (cancelled) return;
          if (chunkIdx >= chunks.length) {
            advanceAfterChapter();
            return;
          }
          const chunk = chunks[chunkIdx];
          const uttId = `atlas-${activeChapterIdx}-${chunkIdx}-${Date.now()}`;
          clearWatchdog();
          chunkWatchdogRef.current = window.setTimeout(() => {
            if (!cancelled) {
              chunkIdx += 1;
              speakAndroidNext();
            }
          }, Math.max(10000, chunk.length * 145));

          window.__atlasAndroidTtsDone = (doneId: string) => {
            if (cancelled || doneId !== uttId) return;
            clearWatchdog();
            chunkIdx += 1;
            speakAndroidNext();
          };

          window.AndroidTTS!.speak(chunk, uiLang === 'ar' ? 'ar-SA' : 'en-US', uttId);
        };

        speakAndroidNext();
      } catch {
        speechActiveRef.current = false;
      }

      return () => {
        cancelled = true;
        clearWatchdog();
        window.__atlasAndroidTtsDone = undefined;
      };
    }

    try {
      window.speechSynthesis.cancel();
      speechActiveRef.current = true;
      let chunkIdx = 0;

      const speakWebNext = () => {
        if (cancelled) return;
        if (chunkIdx >= chunks.length) {
          advanceAfterChapter();
          return;
        }
        const chunk = chunks[chunkIdx];
        clearWatchdog();
        chunkWatchdogRef.current = window.setTimeout(() => {
          if (!cancelled) {
            speechActiveRef.current = false;
          }
        }, Math.max(9000, chunk.length * 145));

        const utter = new SpeechSynthesisUtterance(chunk);
        utter.lang = uiLang === 'ar' ? 'ar-SA' : 'en-US';
        utter.rate = uiLang === 'ar' ? 0.96 : 1.0;
        utter.onend = () => {
          clearWatchdog();
          chunkIdx += 1;
          speakWebNext();
        };
        utter.onerror = () => {
          clearWatchdog();
          speechActiveRef.current = false;
        };
        window.speechSynthesis.speak(utter);
      };

      speakWebNext();
    } catch {
      speechActiveRef.current = false;
    }

    return () => {
      cancelled = true;
      clearWatchdog();
    };
  }, [
    isPlaying,
    narrate,
    activeChapterIdx,
    activeChapter,
    uiLang,
    safeChapters.length,
    chapterStarts,
    totalDuration,
    stopSpeech,
    clearWatchdog,
  ]);

  // Ambient cartographic canvas overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const tNorm = totalDuration > 0 ? elapsed / totalDuration : 0;
    const cx = w * (0.2 + 0.6 * tNorm);
    const cy = h * 0.4;

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.2)';
    ctx.lineWidth = 1.2;
    for (const r of [55, 105, 160]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r + ((elapsed * 6) % 18), 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(253, 230, 138, 0.4)';
    for (let i = 0; i < 16; i++) {
      const px = ((i * 73 + elapsed * (8 + (i % 4) * 3)) % (w + 20)) - 10;
      const py = ((i * 47 + Math.sin(elapsed * 0.7 + i) * 14) % h + h) % h;
      ctx.beginPath();
      ctx.arc(px, py, (i % 3) + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [elapsed, totalDuration]);

  const handleTogglePlay = () => {
    if (!isPlaying) {
      primeMobileMedia();
      if (elapsed >= totalDuration - 0.2) {
        setElapsed(0);
        lastSpokenChapterRef.current = -1;
      }
    }
    setIsPlaying((p) => !p);
  };

  const jumpToChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(safeChapters.length - 1, idx));
    stopSpeech();
    primeMobileMedia();
    lastSpokenChapterRef.current = -1;
    setElapsed(chapterStarts[clamped] || 0);
    setIsPlaying(true);
  };

  const handleRestart = () => {
    stopSpeech();
    primeMobileMedia();
    lastSpokenChapterRef.current = -1;
    setElapsed(0);
    setIsPlaying(true);
  };

  const progressPct = totalDuration > 0 ? Math.min(100, (elapsed / totalDuration) * 100) : 0;
  const chapterElapsed = Math.max(0, elapsed - (chapterStarts[activeChapterIdx] || 0));
  const chapterDur = Math.max(4, activeChapter.durationSec);
  const kenBurnsProgress = Math.min(1, Math.max(0, chapterElapsed / chapterDur));
  const scale =
    1.04 + (activeChapterIdx % 2 === 0 ? kenBurnsProgress * 0.1 : (1 - kenBurnsProgress) * 0.1);
  const panX = (activeChapterIdx % 2 === 0 ? -1 : 1) * (kenBurnsProgress * 18 - 9);

  return (
    <section
      dir={isRtl ? 'rtl' : 'ltr'}
      className={
        isExpanded
          ? 'fixed inset-0 z-50 flex flex-col bg-[#050912] text-slate-100 overflow-hidden'
          : 'rounded-2xl border overflow-hidden'
      }
      style={
        isExpanded
          ? undefined
          : { backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }
      }
    >
      {/* Player Header */}
      <div
        className="px-4 py-2.5 border-b flex items-center justify-between gap-2 text-xs font-bold shrink-0"
        style={
          isExpanded
            ? { backgroundColor: '#0b1120', borderColor: 'rgba(255,255,255,0.12)', color: '#2dd4bf' }
            : {
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-accent)',
              }
        }
      >
        <div className="flex items-center gap-2 min-w-0">
          <Film className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {t.civilizations.introVideoTitle} — {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setNarrate((n) => !n)}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg border shrink-0 transition-opacity hover:opacity-80"
            style={
              isExpanded
                ? {
                    backgroundColor: '#131d33',
                    borderColor: 'rgba(255,255,255,0.16)',
                    color: narrate ? '#2dd4bf' : '#94a3b8',
                  }
                : {
                    backgroundColor: 'var(--ui-surface)',
                    borderColor: 'var(--ui-border)',
                    color: narrate ? 'var(--ui-accent)' : 'var(--ui-muted)',
                  }
            }
            title={narrate ? t.civilizations.narrateOn : t.civilizations.narrateOff}
          >
            {narrate ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">
              {narrate ? t.civilizations.narrateOn : t.civilizations.narrateOff}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded((e) => !e)}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border shrink-0 transition-opacity hover:opacity-85"
            style={
              isExpanded
                ? {
                    backgroundColor: '#14b8a6',
                    borderColor: '#14b8a6',
                    color: '#020617',
                  }
                : {
                    backgroundColor: 'var(--ui-surface)',
                    borderColor: 'var(--ui-border)',
                    color: 'var(--ui-text)',
                  }
            }
            title={isExpanded ? t.civilizations.exitExpandVideo : t.civilizations.expandVideo}
            aria-label={isExpanded ? t.civilizations.exitExpandVideo : t.civilizations.expandVideo}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isExpanded ? t.civilizations.exitExpandVideo : t.civilizations.expandVideo}</span>
          </button>
        </div>
      </div>

      {/* Real HTML5 Video + Synchronized Local Real Photo Stage */}
      <div
        className={
          isExpanded
            ? 'relative flex-1 min-h-0 w-full overflow-hidden bg-[#04070f]'
            : 'relative aspect-[16/9] w-full overflow-hidden bg-[#060b16]'
        }
        style={{
          background: 'radial-gradient(circle at 50% 35%, #132542 0%, #070c17 75%, #04070f 100%)',
        }}
      >
        {!videoFailed && (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={activePhotoSrc || localFallbackUrl}
            playsInline
            muted
            loop
            preload="auto"
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover select-none pointer-events-none transition-opacity duration-700"
            style={{
              opacity: isPlaying ? 0.92 : 0.6,
              filter: 'brightness(0.68) contrast(1.06)',
            }}
          />
        )}

        {activePhotoSrc && (
          <img
            src={activePhotoSrc}
            alt={title}
            referrerPolicy="no-referrer"
            onError={handlePhotoError}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-all duration-700 ease-linear"
            style={{
              opacity: videoFailed ? 0.9 : !isPlaying ? 0.85 : activeChapterIdx % 2 === 0 ? 0.82 : 0.25,
              transform: `scale(${scale.toFixed(3)}) translate3d(${panX.toFixed(1)}px, 0, 0)`,
              filter: 'brightness(0.66) contrast(1.06)',
            }}
          />
        )}

        <canvas
          ref={canvasRef}
          width={640}
          height={360}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/30 pointer-events-none" />

        {/* Top documentary header */}
        <div className="absolute top-3 inset-x-3.5 flex items-center justify-between gap-2 text-white pointer-events-none">
          <div className="flex items-center gap-2 min-w-0">
            {countryIso2 && (
              <span className={`fi fi-${countryIso2} rounded-xs text-base shrink-0 shadow`} />
            )}
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold truncate drop-shadow">{title}</div>
              {subtitle && (
                <div className="text-[10px] sm:text-xs text-white/75 truncate">{subtitle}</div>
              )}
            </div>
          </div>
          <span className="text-[11px] font-mono tabular-nums text-amber-300 shrink-0 bg-black/55 px-2 py-0.5 rounded">
            {activeChapterIdx + 1} / {safeChapters.length}
          </span>
        </div>

        {/* Center Play overlay when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={handleTogglePlay}
            className="absolute inset-0 flex items-center justify-center group"
            aria-label={t.civilizations.playVideo}
          >
            <span
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl border border-white/25 transition-transform group-hover:scale-105"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <Play className="w-7 h-7 ms-0.5 fill-current" />
            </span>
          </button>
        )}

        {/* Complete Un-truncated Subtitle Caption Box */}
        <div
          className={`absolute bottom-2.5 inset-x-3.5 rounded-xl bg-black/55 backdrop-blur-sm border border-white/10 p-3 space-y-1 ${
            isExpanded ? 'max-h-[42%] overflow-y-auto max-w-4xl mx-auto' : 'max-h-[48%] overflow-y-auto'
          }`}
        >
          <div className="text-[11px] sm:text-xs font-bold text-amber-300 drop-shadow">
            {activeChapter.title}
          </div>
          <p className="text-xs sm:text-sm text-white/95 leading-relaxed drop-shadow whitespace-pre-line">
            {activeChapter.caption}
          </p>
        </div>
      </div>

      {/* Controls & Full Chapter Timeline */}
      <div
        className="p-3 space-y-2.5 shrink-0"
        style={
          isExpanded
            ? { backgroundColor: '#0b1120', borderTop: '1px solid rgba(255,255,255,0.1)' }
            : { backgroundColor: 'var(--ui-surface)' }
        }
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="min-w-[38px] min-h-[38px] px-3 rounded-lg inline-flex items-center justify-center gap-1.5 text-xs font-semibold shrink-0"
            style={{
              backgroundColor: 'var(--ui-accent)',
              color: 'var(--ui-accent-contrast)',
            }}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? t.civilizations.pauseVideo : t.civilizations.playVideo}</span>
          </button>

          <button
            type="button"
            onClick={() => jumpToChapter(activeChapterIdx - 1)}
            disabled={activeChapterIdx === 0}
            className="w-9 h-9 rounded-lg border flex items-center justify-center disabled:opacity-40 shrink-0"
            style={{
              backgroundColor: isExpanded ? '#131d33' : 'var(--ui-surface-2)',
              borderColor: isExpanded ? 'rgba(255,255,255,0.14)' : 'var(--ui-border)',
            }}
            aria-label="Previous chapter"
          >
            {isRtl ? <SkipForward className="w-4 h-4" /> : <SkipBack className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => jumpToChapter(activeChapterIdx + 1)}
            disabled={activeChapterIdx >= safeChapters.length - 1}
            className="w-9 h-9 rounded-lg border flex items-center justify-center disabled:opacity-40 shrink-0"
            style={{
              backgroundColor: isExpanded ? '#131d33' : 'var(--ui-surface-2)',
              borderColor: isExpanded ? 'rgba(255,255,255,0.14)' : 'var(--ui-border)',
            }}
            aria-label="Next chapter"
          >
            {isRtl ? <SkipBack className="w-4 h-4" /> : <SkipForward className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
            style={{
              backgroundColor: isExpanded ? '#131d33' : 'var(--ui-surface-2)',
              borderColor: isExpanded ? 'rgba(255,255,255,0.14)' : 'var(--ui-border)',
            }}
            aria-label="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="flex-1" />
          <span
            className="text-[11px] font-mono tabular-nums shrink-0"
            style={{ color: isExpanded ? '#94a3b8' : 'var(--ui-muted)' }}
            dir="ltr"
          >
            {formatTime(elapsed)} / {formatTime(totalDuration)}
          </span>
        </div>

        {/* Scrubber Bar */}
        <input
          type="range"
          min={0}
          max={totalDuration}
          step={0.1}
          value={elapsed}
          onChange={(e) => {
            stopSpeech();
            lastSpokenChapterRef.current = -1;
            setElapsed(parseFloat(e.target.value));
          }}
          className="w-full h-1.5 rounded-full cursor-pointer accent-amber-400"
          aria-label="Timeline"
        />

        {/* Clickable chapter selector */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {safeChapters.map((ch, idx) => {
            const active = idx === activeChapterIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors"
                style={{
                  backgroundColor: active
                    ? isExpanded
                      ? '#131d33'
                      : 'var(--ui-surface-2)'
                    : 'transparent',
                  borderColor: active
                    ? 'var(--ui-accent)'
                    : isExpanded
                      ? 'rgba(255,255,255,0.14)'
                      : 'var(--ui-border)',
                  color: active ? 'var(--ui-accent)' : isExpanded ? '#cbd5e1' : 'var(--ui-muted)',
                }}
              >
                {idx + 1}. {ch.title}
              </button>
            );
          })}
        </div>
        <div
          className="h-0.5 rounded-full overflow-hidden"
          style={{ backgroundColor: isExpanded ? '#131d33' : 'var(--ui-surface-2)' }}
        >
          <div
            className="h-full transition-all duration-100"
            style={{ width: `${progressPct}%`, backgroundColor: 'var(--ui-accent)' }}
          />
        </div>
      </div>
    </section>
  );
};
