"use client";

import React from "react";
import { motion } from "framer-motion";

export const GauntletAnimation = () => {
  return (
    <div className="relative mb-8 flex h-24 items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scaleX: 0.3, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative h-20 w-full max-w-3xl"
      >
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
        <motion.div
          className="absolute inset-x-[10%] top-1/2 h-1 -translate-y-1/2 bg-gradient-to-r from-transparent via-caution to-transparent shadow-[0_0_18px_rgba(245,196,0,0.35)]"
          animate={{ opacity: [0.4, 1, 0.4], scaleX: [0.85, 1, 0.85] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blood/50 bg-black/80 shadow-[0_0_28px_rgba(255,0,0,0.22)]"
        >
          <div className="h-8 w-8 rounded-full border border-caution/60" />
        </motion.div>
      </motion.div>

      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 0, x: 0 }}
          whileInView={{ opacity: [0, 1, 0], y: [0, -26, 0], x: (i - 2.5) * 12 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.06, duration: 0.9 }}
          className="absolute h-1 w-1 rounded-full bg-blood shadow-[0_0_10px_rgba(255,0,0,0.45)]"
        />
      ))}
    </div>
  );
};
