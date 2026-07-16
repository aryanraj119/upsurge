"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScanSearch, SkipForward, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CrimeEmblem } from "@/components/CrimeEmblem";

interface IntroVideoProps {
  onVideoEnd: () => void;
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

export function IntroVideo({ onVideoEnd }: IntroVideoProps) {
  const playerRef = useRef<any>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isApiReady, setIsApiReady] = useState(false);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        setIsApiReady(true);
      };
    } else {
      setIsApiReady(true);
    }

    const timer = setTimeout(() => setShowSkip(true), 3000);
    return () => {
      clearTimeout(timer);
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (isApiReady && !playerRef.current) {
      playerRef.current = new window.YT.Player("intro-video-player", {
        videoId: "lUB6mdpU2lk",
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          showinfo: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          mute: 0,
          playsinline: 1,
          vq: "hd1080",
        },
        events: {
          onReady: (event: any) => {
            event.target.setPlaybackQuality("hd1080");
            event.target.unMute();
            event.target.playVideo();
          },
          onStateChange: (event: any) => {
            if (event.data === 1) {
              setHasStarted(true);
            }

            if (event.data === 0) {
              onVideoEnd();
            }
          },
        },
      });
    }
  }, [isApiReady, onVideoEnd]);

  const startExperience = () => {
    if (playerRef.current) {
      playerRef.current.unMute();
      playerRef.current.playVideo();
      setHasStarted(true);
    }
  };

  const toggleMute = () => {
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          id="intro-video-player"
          className="absolute left-1/2 top-1/2 scale-[1.15] -translate-x-1/2 -translate-y-1/2"
          style={{
            width: "max(100%, 177.78vh)",
            height: "max(100%, 56.25vw)",
            minWidth: "100%",
            minHeight: "100%",
          }}
        />
      </div>

      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.32),transparent_44%),linear-gradient(180deg,rgba(0,0,0,0.28),rgba(0,0,0,0.72))]" />
      <div className="absolute inset-0 z-20 pointer-events-none crime-noise opacity-20" />

      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="text-center"
            >
              <div className="mx-auto mb-8 w-48">
                <CrimeEmblem variant="compact" />
              </div>

              <p className="mb-2 text-sm uppercase text-caution font-space">
                Case file initialization
              </p>
              <h2 className="crime-title mb-8 text-3xl font-cinzel md:text-5xl">
                Access the investigation
              </h2>

              <Button
                onClick={startExperience}
                className="group cursor-pointer border-blood/70 px-12 py-8 font-cinzel text-xl text-white shadow-[0_0_24px_rgba(255,0,0,0.32)]"
              >
                <ScanSearch className="h-5 w-5 transition-transform group-hover:scale-110" />
                OPEN CASE FILE
              </Button>

              <p className="mt-6 animate-pulse text-sm uppercase text-white/55 font-space">
                Tap to begin the cinematic briefing
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-12 right-12 z-20 flex items-center gap-8">
        <AnimatePresence>
          {showSkip && hasStarted && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Button
                variant="outline"
                onClick={onVideoEnd}
                className="group bg-black/50 px-12 py-10 text-2xl text-white backdrop-blur-md hover:text-caution"
              >
                <span>SKIP BRIEFING</span>
                <SkipForward className="ml-4 h-8 w-8 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {hasStarted && (
          <Button
            variant="outline"
            onClick={toggleMute}
            className="h-auto rounded-none bg-black/50 p-8 text-white backdrop-blur-md hover:text-caution"
          >
            {isMuted ? <VolumeX className="h-10 w-10" /> : <Volume2 className="h-10 w-10" />}
          </Button>
        )}
      </div>

      <div className="absolute inset-0 z-15 pointer-events-none bg-[radial-gradient(circle,transparent_56%,black_100%)] opacity-55" />
    </motion.div>
  );
}
