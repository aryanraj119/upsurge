"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Fingerprint } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => {
  return (
    <div className="relative mb-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-block"
      >
        <div className="mb-2 flex items-center justify-center space-x-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-blood" />
          <Fingerprint className="h-4 w-4 text-caution" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-blood" />
        </div>
        <h2 className="crime-title mb-4 text-4xl font-black md:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto max-w-2xl text-sm uppercase text-white/60 font-space">
            {subtitle}
          </p>
        )}
        <div className="mt-4 flex items-center justify-center space-x-4">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-blood to-transparent" />
        </div>
      </motion.div>
    </div>
  );
};
