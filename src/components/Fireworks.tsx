"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const Fireworks = () => {
  const reduceMotion = useReducedMotion();
  const embers = React.useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        left: `${(index * 17) % 100}%`,
        top: `${(index * 29) % 100}%`,
        drift: `${((index % 5) - 2) * 12}px`,
        size: 2 + (index % 4),
        duration: 7 + (index % 5),
        delay: index * 0.28,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,0,0,0.1),transparent_35%),radial-gradient(circle_at_30%_82%,rgba(245,196,0,0.05),transparent_25%),radial-gradient(circle_at_70%_35%,rgba(255,26,26,0.06),transparent_30%)]" />
      {!reduceMotion &&
        embers.map((ember, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,26,26,0.55)_45%,rgba(255,26,26,0)_72%)] shadow-[0_0_18px_rgba(255,26,26,0.3)]"
            style={{
              left: ember.left,
              top: ember.top,
              width: ember.size,
              height: ember.size,
              ["--ember-drift" as string]: ember.drift,
            } as React.CSSProperties}
            animate={{ opacity: [0, 1, 0], y: [0, -120], x: [0, 8, -6], scale: [0.75, 1, 0.75] }}
            transition={{
              duration: ember.duration,
              repeat: Infinity,
              delay: ember.delay,
              ease: "linear",
            }}
          />
        ))}
      <div className="absolute inset-0 crime-noise opacity-20" />
    </div>
  );
};
