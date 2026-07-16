"use client";

import React from "react";
import { Instagram, Twitter, Facebook, Github, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CrimeEmblem } from "@/components/CrimeEmblem";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-blood/20 bg-black/90 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6 w-28">
              <CrimeEmblem variant="compact" />
            </div>
            <p className="mb-6 text-sm leading-relaxed text-white/60 font-space text-pretty">
              UPSURGE 2K26 is a noir-styled investigation ground where every clue, every case, and every reveal is built for a cinematic detective experience.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-blood/60 transition-colors hover:text-caution">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-lg text-blood font-cinzel">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60 font-space">
              {[
                { label: "Home", href: "/" },
                { label: "Case File", href: "#about" },
                { label: "Forensics Lab", href: "#workshops" },
                { label: "Timeline", href: "#hackathons" },
                { label: "Cases", href: "#events" },
                { label: "Task Force", href: "#team" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-caution">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-lg text-blood font-cinzel">Contact Us</h4>
            <ul className="space-y-4 text-sm text-white/60 font-space">
              <li className="flex items-center">
                <Mail className="mr-3 text-blood" size={16} />
                intel@upsurge2k26.com
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 text-blood" size={16} />
                +91 98765 43210
              </li>
              <li className="flex items-center">
                <MapPin className="mr-3 text-blood" size={16} />
                Evidence Hall, Mumbai
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-lg text-blood font-cinzel">Case Alerts</h4>
            <p className="mb-4 text-sm text-white/60 font-space">
              Subscribe for new clues, briefing drops, and registration alerts.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Email Address"
                className="border-blood/30 bg-white/5 text-white placeholder:text-white/30 focus:border-blood"
              />
              <Button className="bg-blood text-white hover:bg-crimson">
                ALERT ME
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-blood/10 pt-8 text-center">
          <p className="text-xs uppercase tracking-widest text-white/30 font-space">
            (c) 2026 UPSURGE 2K26. All Rights Reserved. Designed for the investigation.
          </p>
        </div>
      </div>
    </footer>
  );
};
