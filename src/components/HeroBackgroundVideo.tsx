"use client";

import React, { useEffect, useRef } from 'react';

interface HeroBackgroundVideoProps {
  shouldPlay?: boolean;
}

declare global {
  interface Window {
    YT: any;
  }
}

const VIDEO_ID = 'Bu7CtjLbHGA';
const LOOP_CHECK_INTERVAL_MS = 200;
const LOOP_RESET_THRESHOLD_SECONDS = 0.35;

export function HeroBackgroundVideo({ shouldPlay = true }: HeroBackgroundVideoProps) {
  const playerRef = useRef<any>(null);
  const intervalRef = useRef<number | null>(null);
  const apiCheckRef = useRef<number | null>(null);
  const initTimeoutRef = useRef<number | null>(null);
  const shouldPlayRef = useRef(shouldPlay);

  useEffect(() => {
    shouldPlayRef.current = shouldPlay;

    // Keep existing player in sync with shouldPlay.
    if (!playerRef.current) return;
    if (shouldPlay) playerRef.current.playVideo?.();
    else playerRef.current.pauseVideo?.();
  }, [shouldPlay]);

  useEffect(() => {
    const clearLoopTimer = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const loopBackToStart = () => {
      const player = playerRef.current;
      if (!player?.getCurrentTime || !player?.getDuration) return;

      const duration = player.getDuration();
      const currentTime = player.getCurrentTime();

      if (!Number.isFinite(duration) || duration <= 0) return;

      if (currentTime >= duration - LOOP_RESET_THRESHOLD_SECONDS) {
        player.seekTo(0, true);
        if (shouldPlayRef.current) {
          player.playVideo?.();
        }
      }
    };

    const initPlayer = () => {
      if (playerRef.current) return;

      const playerElement = document.getElementById('hero-background-player');
      if (!playerElement) {
        initTimeoutRef.current = window.setTimeout(initPlayer, 100);
        return;
      }

      playerRef.current = new window.YT.Player('hero-background-player', {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: shouldPlayRef.current ? 1 : 0,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          playsinline: 1,
          origin: window.location.origin,
          loop: 1,
          playlist: VIDEO_ID,
        },
        events: {
          onReady: (event: any) => {
            event.target.mute();
            event.target.setPlaybackQuality?.('hd1080');

            if (shouldPlayRef.current) {
              event.target.playVideo();
            } else {
              event.target.pauseVideo?.();
            }
          },
          onStateChange: (event: any) => {
            const playerState = window.YT?.PlayerState;
            if (!playerState) return;

            if (event.data === playerState.PLAYING) {
              clearLoopTimer();
              intervalRef.current = window.setInterval(loopBackToStart, LOOP_CHECK_INTERVAL_MS);
              return;
            }

            if (event.data === playerState.ENDED) {
              event.target.seekTo(0, true);
              if (shouldPlayRef.current) {
                event.target.playVideo();
              }
              return;
            }

            clearLoopTimer();
          },
          onError: () => {
            // Keep the page resilient if the embed briefly fails.
            clearLoopTimer();
          },
        },
      });
    };

    const timeoutId = setTimeout(() => {
      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        apiCheckRef.current = window.setInterval(() => {
          if (window.YT && window.YT.Player) {
            if (apiCheckRef.current) {
              window.clearInterval(apiCheckRef.current);
              apiCheckRef.current = null;
            }
            initPlayer();
          }
        }, 100);
      }
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (initTimeoutRef.current) {
        window.clearTimeout(initTimeoutRef.current);
        initTimeoutRef.current = null;
      }
      if (apiCheckRef.current) {
        window.clearInterval(apiCheckRef.current);
        apiCheckRef.current = null;
      }
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div style={{ filter: 'brightness(1.45) saturate(1.25) contrast(1.08)' }}
          id="hero-background-player" 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-[1.15]"
          style={{
            width: 'max(100%, 177.78vh)',
            height: 'max(100%, 56.25vw)',
            minWidth: '100%',
          minHeight: '100%',
            filter: 'brightness(1.35) saturate(1.15) contrast(1.12)',
          }}
        />
    </div>
  );
}
