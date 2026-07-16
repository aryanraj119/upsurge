"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthPortal } from '@/components/AuthPortal';
import { CrimeEmblem } from '@/components/CrimeEmblem';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Case File', href: '#about' },
    { name: 'Cases', href: '#events' },
    { name: 'Timeline', href: '#hackathons' },
    { name: 'Forensics Lab', href: '#workshops' },
    { name: 'Intel Network', href: '#sponsors' },
    { name: 'Special Task Force', href: '#team' },
    { name: 'Evidence Archive', href: '#gallery' },
    { name: 'Briefing Room', href: '#faq' },
  ];

    return (
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-blood/20 shadow-[0_12px_30px_rgba(0,0,0,0.45)]' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-20 md:h-24">
                {/* Logo Area */}
                  <Link href="/" className="flex-shrink-0 z-50 group -ml-1">
                    <div className="relative w-24 sm:w-28 md:w-32 transition-transform duration-300 group-hover:scale-[1.02]">
                      <CrimeEmblem variant="compact" />
                    </div>
                </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm lg:text-base font-space uppercase tracking-widest text-white/75 hover:text-caution transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
                <AuthPortal>
                  <Button variant="outline" className="border-blood/40 text-white hover:bg-blood hover:text-black font-cinzel tracking-widest cursor-pointer px-4 py-4 text-base">
                    <FileText className="mr-2 h-4 w-4" />
                    OPEN FILE
                  </Button>
                </AuthPortal>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
                  className="text-white p-2 focus:outline-none"
                >
                  {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}

          <AnimatePresence>
            {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-black/95 backdrop-blur-xl border-b border-blood/20 overflow-hidden"
                >
                <div className="px-4 pt-2 pb-6 space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block text-lg font-space uppercase tracking-widest text-white/80 hover:text-caution"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                  <AuthPortal>
                    <Button className="w-full bg-blood text-white hover:bg-crimson font-cinzel tracking-widest">
                      OPEN CASE FILE
                    </Button>
                  </AuthPortal>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      );
    };
