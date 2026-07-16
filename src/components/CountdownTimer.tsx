"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-12-26T00:00:00");

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      if (difference < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-4 md:gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.08 }}
          className="relative flex flex-col items-center"
        >
          <div className="crime-panel relative flex h-16 w-16 items-center justify-center overflow-hidden border border-blood/30 md:h-24 md:w-24">
            <div className="absolute inset-x-0 top-0 h-1 bg-caution/70" />
            <span className="tabular-nums font-cinzel text-2xl font-black text-white md:text-4xl">
              {String(item.value).padStart(2, "0")}
            </span>
            <div className="absolute inset-0 pointer-events-none crime-vignette" />
          </div>
          <span className="mt-2 text-[10px] uppercase text-white/60 font-space md:text-xs">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};
