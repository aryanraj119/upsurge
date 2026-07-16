"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  FileText,
  Fingerprint,
  MapPinned,
  ScanSearch,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Fireworks } from "@/components/Fireworks";
import { CountdownTimer } from "@/components/CountdownTimer";
import { SectionHeader } from "@/components/SectionHeader";
import { AuthPortal } from "@/components/AuthPortal";
import { Badge } from "@/components/ui/badge";
import { WorkshopsSection } from "@/components/WorkshopsSection";
import { CinematicSponsorsSection } from "@/components/CinematicSponsorsSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { IntroVideo } from "@/components/IntroVideo";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { CrimeEmblem } from "@/components/CrimeEmblem";

export default function HomePage() {
  const [mounted, setMounted] = React.useState(false);
  const [showIntro, setShowIntro] = React.useState(true);
  const [activeCategory, setActiveCategory] = React.useState("All Cases");
  const [currentTimelineIndex, setCurrentTimelineIndex] = React.useState(0);

  // Force cybernetic-valo-crime font across this page (quick styling pass)
  const cyberFontClass = "font-cybernetic-valo-crime";

  const timeline = [
    {
      id: 1,
      title: "INITIAL SWEEP",
      subtitle: "00:01",
      description:
        "A red-lit scene, a set of fresh prints, and the first list of names that do not quite line up with the story.",
      prize: "CASE VALUE: Rs 5,00,000",
      team: "2-4 Detectives",
      location: "Evidence Room",
      image:
        "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?auto=format&fit=crop&q=80&w=1200",
      icon: <Fingerprint size={120} className="text-gold" />,
      smallIcon: <Fingerprint size={24} />,
    },
    {
      id: 2,
      title: "WITNESS LOCK",
      subtitle: "00:12",
      description:
        "The cameras are live, the hallway is sealed, and every testimony is being cross-checked against the cold evidence board.",
      prize: "CASE VALUE: Rs 2,00,000",
      team: "2-3 Detectives",
      location: "Camera Grid",
      image:
        "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200",
      icon: <Camera size={120} className="text-gold" />,
      smallIcon: <Camera size={24} />,
    },
    {
      id: 3,
      title: "PATTERN REVEAL",
      subtitle: "00:34",
      description:
        "Threads, maps, and timestamps begin to converge. The shape of the conspiracy finally shows its outline.",
      prize: "CASE VALUE: Rs 3,00,000",
      team: "3-5 Detectives",
      location: "Forensics Lab",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200",
      icon: <FileText size={120} className="text-gold" />,
      smallIcon: <FileText size={24} />,
    },
    {
      id: 4,
      title: "CASE CLOSED",
      subtitle: "01:00",
      description:
        "The final trace is matched, the culprit is unmasked, and the city's dark file is stamped shut.",
      prize: "CASE VALUE: Rs 1,50,000",
      team: "1-2 Detectives",
      location: "Interrogation Desk",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200",
      icon: <Search size={120} className="text-gold" />,
      smallIcon: <Search size={24} />,
    },
  ];

  const nextTimeline = () => setCurrentTimelineIndex((prev) => (prev + 1) % timeline.length);
  const prevTimeline = () => setCurrentTimelineIndex((prev) => (prev - 1 + timeline.length) % timeline.length);

  React.useEffect(() => {
    const interval = setInterval(nextTimeline, 5000);
    return () => clearInterval(interval);
  }, []);

  const categories = ["All Cases", "Surveillance", "Forensics", "Cyber", "Field Notes", "Witness Logs"];

  const caseFiles = [
    {
      id: 1,
      category: "All Cases",
      title: "Silent Witness",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
      prize: "CONFIDENTIAL",
      description: "A hush falls over the scene when the only person who saw everything refuses to speak.",
    },
    {
      id: 2,
      category: "Forensics",
      title: "Red Corridor",
      image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 40,000",
      description: "A hallway of blood-red light, scattered evidence, and one clue that does not belong.",
    },
    {
      id: 3,
      category: "Surveillance",
      title: "Closed Circuit",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 50,000",
      description: "A live feed catches a shadow moving where nobody should have been.",
    },
    {
      id: 4,
      category: "Field Notes",
      title: "Missing File",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 15,000",
      description: "The paperwork vanished, the witness vanished, and the case got darker than the room.",
    },
    {
      id: 5,
      category: "Cyber",
      title: "Dead Drop",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 25,000",
      description: "Encrypted messages bounce through the dark web, waiting for the right detective to intercept them.",
    },
    {
      id: 6,
      category: "Cyber",
      title: "Digital Footprint",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 30,000",
      description: "Every keystroke leaves a trace, and every trace points to the same hidden hand.",
    },
    {
      id: 7,
      category: "Witness Logs",
      title: "Chain of Custody",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 35,000",
      description: "Pass the evidence without breaking the chain, and the truth survives the room.",
    },
    {
      id: 8,
      category: "Forensics",
      title: "Evidence Board",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      prize: "Rs 20,000",
      description: "Pins, threads, and photographs connect the whole story once the pattern reveals itself.",
    },
  ];

  const filteredCases =
    activeCategory === "All Cases" ? caseFiles : caseFiles.filter((caseFile) => caseFile.category === activeCategory);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,0,0,0.0),transparent_26%),radial-gradient(circle_at_80%_0%,rgba(245,196,0,0.08),transparent_18%),radial-gradient(circle_at_50%_95%,rgba(255,26,26,0.0),transparent_28%)]" />
        <div className="absolute inset-x-0 top-24 h-16 -rotate-6 crime-tape opacity-60" />
        <div className="absolute inset-x-0 bottom-24 h-16 rotate-6 crime-tape opacity-35" />
        <div className="absolute inset-0 crime-noise opacity-15" />
      </div>

      <Fireworks />
      <Navbar />

      <AnimatePresence>
        {showIntro && <IntroVideo onVideoEnd={() => setShowIntro(false)} />}
      </AnimatePresence>

      <section className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-[160px]">
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 transition-opacity duration-1000 ${showIntro ? "opacity-0" : "opacity-100"}`}>
            <HeroBackgroundVideo shouldPlay={!showIntro} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/45 to-transparent" />
          <div className="absolute inset-0 crime-vignette" />
        </div>

        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="absolute left-6 top-28 h-40 w-40 border-l border-t border-blood/40 md:left-12 md:top-56" />
          <div className="absolute left-[60px] top-[150px] text-[12px] uppercase text-blood/60 font-space md:top-[250px]">
            System: Active // Sector: Crime Scene
          </div>
          <div className="absolute bottom-12 right-8 h-2 w-48 border-b border-r border-blood/40" />
          <div className="absolute bottom-16 right-10 text-right text-[10px] uppercase text-blood/60 font-space">
            Protocol: UPSURGE_2K26<br />
            Status: Initializing...
          </div>
          <div className="absolute left-1/4 top-0 bottom-0 hidden w-px bg-blood/10 lg:block" />
          <div className="absolute right-1/4 top-0 bottom-0 hidden w-px bg-blood/10 lg:block" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="text-left"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px w-12 bg-blood" />
                <span className={`text-xs uppercase text-caution ${cyberFontClass}`}>
                  TRACE. ANALYZE. SOLVE.
                </span>
              </div>

              <h1 className="crime-title mb-4 text-6xl font-black uppercase leading-[0.82] md:text-8xl lg:text-9xl">
                UPSURGE 2K26
              </h1>

              <div className="mb-8 flex items-center gap-4">
                <Badge className="rounded-none bg-blood px-4 py-1 text-xs font-bold text-white font-space">
                  CASE BOARD // UPSURGE
                </Badge>
                <div className="text-xs uppercase text-white/60 font-space">
                  Field protocol active
                </div>
              </div>

              <p className="mb-10 max-w-xl border-l-4 border-blood/40 pl-6 text-xl font-medium italic leading-tight text-white/85 font-space md:text-2xl text-pretty">
                "Trace every footprint. Interrogate every shadow. Solve the case before the clock runs out."
              </p>

              <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="flex flex-col">
                  <div className="mb-1 flex items-center text-xs uppercase text-white font-space">
                    <CalendarDays className="mr-2 text-caution" size={16} />
                    Incident Date
                  </div>
                  <div className="text-2xl font-black text-caution font-space">DEC 26, 2026</div>
                </div>
                <div className="flex flex-col">
                  <div className="mb-1 flex items-center text-xs uppercase text-white font-space">
                    <MapPinned className="mr-2 text-caution" size={16} />
                    Field Base
                  </div>
                  <div className="text-2xl font-black text-caution font-space">EVIDENCE HALL</div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <AuthPortal>
                  <Button size="lg" className="group relative overflow-hidden border-blood/70 px-12 py-10 text-xl font-black text-white font-space">
                    <span className="relative z-10 flex items-center">
                      <ScanSearch className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
                      OPEN CASE FILE
                    </span>
                    <div className="absolute inset-0 translate-y-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0" />
                  </Button>
                </AuthPortal>
                <Button size="lg" variant="outline" className="group border-blood/50 px-12 py-10 text-xl font-bold text-white font-space">
                  <span className="flex items-center">
                    <Camera className="mr-3 h-6 w-6" />
                    WATCH CASE REEL
                  </span>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
              className="relative hidden items-center justify-center lg:flex"
            >
              <div className="relative z-10 w-full max-w-[560px]">
                <CrimeEmblem variant="hero" />
                <div className="mt-12 w-full">
                  <CountdownTimer />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {mounted &&
          Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-blood/70 pointer-events-none"
              style={{
                left: `${(i * 9) % 100}%`,
                top: `${(i * 17) % 100}%`,
                width: 2 + (i % 3),
                height: 2 + (i % 3),
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0.1, 0.6, 0.1],
                scale: [0.7, 1.2, 0.7],
                y: [0, -60, 0],
              }}
              transition={{
                duration: 5 + (i % 4),
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
      </section>

      <section id="about" className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Case Overview"
            subtitle="A cinematic investigation built from clues, witnesses, and final reveals."
          />

          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0 }}
              whileInView={{ clipPath: "circle(150% at 50% 50%)", opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="ornate-frame group p-0"
            >
              <div className="relative aspect-video overflow-hidden border border-blood/40">
                <Image
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2070"
                  alt="Investigation Board"
                  fill
                  className="object-cover opacity-70 grayscale transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <Badge className="bg-caution px-1.5 py-0 text-[8px] min-h-0 leading-tight text-black">
                    ACTIVE CASE
                  </Badge>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.2,
                    delayChildren: 0.2,
                  },
                },
              }}
              className="space-y-6"
            >
              <motion.h3
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="crime-title text-3xl font-cinzel"
              >
                The city is under review
              </motion.h3>
              <motion.p
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="text-lg leading-relaxed text-white/70 font-space text-pretty"
              >
                UPSURGE 2K26 transforms the usual fest into a dark investigation where every section reads like a case file, every interaction feels like evidence handling, and every reveal lands like a scene from a detective thriller.
              </motion.p>
              <motion.p
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="text-lg leading-relaxed text-white/70 font-space text-pretty"
              >
                From the opening scan to the final witness statement, the experience is built to feel immersive, cinematic, and just a little dangerous.
              </motion.p>

              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
                className="grid grid-cols-2 gap-8 pt-8"
              >
                <div>
                  <h4 className="mb-2 text-4xl font-bold text-caution font-cinzel">50+</h4>
                  <p className="text-xs uppercase text-white/50 font-space">Cases & Briefings</p>
                </div>
                <div>
                  <h4 className="mb-2 text-4xl font-bold text-caution font-cinzel">10K+</h4>
                  <p className="text-xs uppercase text-white/50 font-space">Investigators</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="events" className="relative bg-[#0a0a0a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Cases" subtitle="Open files from the city that never stays quiet." />

          <div className="mb-12 flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`border-2 px-8 py-3 font-cinzel text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? "border-blood bg-blood text-white shadow-[0_0_15px_rgba(255,0,0,0.4)]"
                    : "border-blood/30 text-white hover:border-blood hover:bg-blood/10"
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredCases.map((caseFile) => (
                <motion.div
                  key={caseFile.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-[400px] overflow-hidden border border-blood/20 bg-[#090909] transition-colors hover:border-blood/50"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={caseFile.image}
                      alt={caseFile.title}
                      fill
                      className="object-cover opacity-60 grayscale transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                  </div>

                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <Badge className="mb-3 w-fit border-blood/30 bg-blood/20 px-2 py-0 text-[10px] text-caution">
                      {caseFile.category.toUpperCase()}
                    </Badge>
                    <h4 className="mb-2 text-2xl text-white transition-colors group-hover:text-caution font-cinzel">
                      {caseFile.title}
                    </h4>
                    <p className="mb-4 line-clamp-2 text-sm text-white/60 transition-all duration-300 font-space">
                      {caseFile.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase text-caution font-cinzel">Reward</p>
                        <p className="font-bold text-white">{caseFile.prize}</p>
                      </div>
                      <AuthPortal>
                        <Button variant="outline" className="rounded-none border-blood/40 px-4 py-2 text-xs text-white">
                          OPEN FILE
                        </Button>
                      </AuthPortal>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-2 border border-blood/10" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="hackathons" className="relative overflow-hidden bg-black py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #ff1a1a 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Investigation Timeline"
            subtitle="Each step is a new layer of the case, each clue pushes the story forward."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="relative lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTimelineIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.45 }}
                  className="crime-panel relative flex min-h-[500px] flex-col justify-center overflow-hidden border border-blood/30 p-8 md:p-12 group"
                >
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={timeline[currentTimelineIndex].image}
                      alt={timeline[currentTimelineIndex].title}
                      fill
                      className="object-cover opacity-20 transition-opacity duration-700 group-hover:opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black" />
                    <div className="absolute inset-x-0 top-0 h-1 bg-blood/50 shadow-[0_0_15px_rgba(255,0,0,0.55)] animate-[scan_6s_linear_infinite]" />
                  </div>

                  <div className="absolute right-0 top-0 z-10 p-4 opacity-10 transition-opacity group-hover:opacity-20">
                    {timeline[currentTimelineIndex].icon}
                  </div>

                  <div className="relative z-10">
                    <Badge className="mb-4 bg-blood px-3 py-1 text-[10px] uppercase text-white font-space">
                      {timeline[currentTimelineIndex].subtitle}
                    </Badge>
                    <h3 className="crime-title mb-6 text-4xl md:text-5xl font-cinzel">
                      {timeline[currentTimelineIndex].title}
                    </h3>
                    <p className="mb-8 max-w-2xl text-lg leading-relaxed text-white/80 font-space text-pretty">
                      {timeline[currentTimelineIndex].description}
                    </p>

                    <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
                      <div className="border border-blood/20 bg-white/5 p-6 backdrop-blur-sm">
                        <Search className="mb-3 text-caution" size={24} />
                        <h5 className="mb-1 text-xs uppercase text-caution font-space">Case Value</h5>
                        <p className="text-2xl font-bold text-white">{timeline[currentTimelineIndex].prize}</p>
                      </div>
                      <div className="border border-blood/20 bg-white/5 p-6 backdrop-blur-sm">
                        <Fingerprint className="mb-3 text-caution" size={24} />
                        <h5 className="mb-1 text-xs uppercase text-caution font-space">Unit Size</h5>
                        <p className="text-2xl font-bold text-white">{timeline[currentTimelineIndex].team}</p>
                      </div>
                      <div className="border border-blood/20 bg-white/5 p-6 backdrop-blur-sm">
                        <MapPinned className="mb-3 text-caution" size={24} />
                        <h5 className="mb-1 text-xs uppercase text-caution font-space">Location</h5>
                        <p className="text-2xl font-bold text-white">{timeline[currentTimelineIndex].location}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <AuthPortal>
                        <Button className="border-blood/70 px-10 py-7 text-lg font-cinzel text-white">
                          INITIALIZE DEPLOYMENT
                        </Button>
                      </AuthPortal>
                      <Button variant="outline" className="border-blood/30 px-10 py-7 text-lg font-cinzel text-white">
                        VIEW SCHEMATICS
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-4 right-4 z-20 flex gap-2">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevTimeline();
                  }}
                  variant="outline"
                  size="icon"
                  className="rounded-none border-blood/30 text-white hover:bg-blood hover:text-black"
                >
                  <ChevronLeft size={20} />
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextTimeline();
                  }}
                  variant="outline"
                  size="icon"
                  className="rounded-none border-blood/30 text-white hover:bg-blood hover:text-black"
                >
                  <ChevronRight size={20} />
                </Button>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-1">
              <div className="flex h-full flex-col border border-blood/20 bg-black p-8">
                <h4 className="mb-6 flex items-center border-b border-blood/20 pb-4 text-2xl text-caution font-cinzel">
                  <ScanSearch className="mr-3" size={24} />
                  Case Log
                </h4>

                <div className="flex-grow space-y-4">
                  {timeline.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => setCurrentTimelineIndex(index)}
                      className={`group relative w-full overflow-hidden border transition-all duration-300 ${
                        currentTimelineIndex === index
                          ? "border-blood bg-blood/10"
                          : "border-blood/10 hover:border-blood/30"
                      }`}
                    >
                      <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-10">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                      </div>
                      <div className="relative z-10 flex items-center space-x-4 p-4">
                        <div
                          className={`p-2 transition-all duration-300 ${
                            currentTimelineIndex === index
                              ? "bg-blood text-white"
                              : "bg-blood/10 text-white group-hover:bg-blood group-hover:text-black"
                          }`}
                        >
                          {React.cloneElement(item.smallIcon as React.ReactElement, { size: 18 })}
                        </div>
                        <div>
                          <p
                            className={`text-sm tracking-wide transition-colors font-cinzel ${
                              currentTimelineIndex === index ? "text-caution" : "text-white group-hover:text-caution"
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="mt-1 text-[10px] uppercase leading-tight tracking-widest text-white/40 font-space">
                            {item.subtitle}
                          </p>
                        </div>
                        {currentTimelineIndex === index && <motion.div layoutId="active-indicator" className="ml-auto h-8 w-1 bg-blood" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 border-t border-blood/10 pt-8">
                  <div className="mb-4 flex items-center justify-between text-[10px] tracking-widest text-white/40 font-space">
                    <span>SYSTEM STATUS</span>
                    <span className="animate-pulse uppercase text-caution">ACTIVE: {timeline[currentTimelineIndex].title}</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      key={currentTimelineIndex}
                      className="h-full bg-blood"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkshopsSection />
      <CinematicSponsorsSection />

      <section id="team" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Special Task Force" subtitle="The detectives behind the operation" />

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              {
                name: "UPSURGE Lead Detective",
                role: "UPSURGE Case Commander",
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
              },
              {
                name: "EVIDENCE Forensic Analyst",
                role: "EVIDENCE Pattern Specialist",
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
              },
              {
                name: "UPSURGE Surveillance Chief",
                role: "EVIDENCE Camera Operator",
                img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
              },
              {
                name: "EVIDENCE Operations Lead",
                role: "UPSURGE Briefing Coordinator",
                img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=800",
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative mb-4 aspect-[3/4] overflow-hidden border border-blood/20 ornate-frame p-0">
                  <Image src={member.img} alt={member.name} fill className="object-cover transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <h4 className="text-xl text-white transition-colors group-hover:text-caution font-cinzel">{member.name}</h4>
                <p className="text-sm uppercase text-white/40 font-space">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="relative overflow-hidden bg-black py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Evidence Archive" subtitle="Recovered fragments from the city's darkest nights" />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="group relative aspect-square overflow-hidden border border-blood/20"
              >
                <Image
                  src={`https://images.unsplash.com/photo-${1500000000000 + index * 1000000}?auto=format&fit=crop&q=80&w=800`}
                  alt={`Evidence ${index}`}
                  fill
                  className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-blood/20 opacity-0 transition-opacity group-hover:opacity-100">
                  <ScanSearch className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Briefing Room" subtitle="Answers investigators ask before they enter the scene" />

          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                q: "Who can join the investigation?",
                a: "UPSURGE 2K26 is open to all college students (UG/PG) across the country. Bring a valid ID and a sharp eye.",
              },
              {
                q: "Is there a registration fee?",
                a: "Fees vary by case. Workshops and the timeline events have their own access requirements, while the main cases follow separate entry rules.",
              },
              {
                q: "Where is the evidence hall?",
                a: "The evidence hall is based in Mumbai. Registered participants receive the precise location and briefing notes.",
              },
              {
                q: "Can I join more than one case?",
                a: "Yes, as long as the schedules do not overlap. Keep the case board in check before you lock in your choices.",
              },
            ].map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-blood/20 bg-black/40 px-6">
                <AccordionTrigger className="text-caution font-cinzel hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-white/60 font-space">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="contact" className="bg-black/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Join The Investigation" subtitle="Send your details, ask for access, or report a lead" />

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="ornate-frame p-8">
                <h4 className="mb-6 text-2xl text-caution font-cinzel">Send a Report</h4>
                <form className="space-y-4">
                  <input placeholder="Your Name" className="w-full border border-blood/30 bg-white/5 p-4 text-white placeholder:text-white/30 focus:border-blood focus:outline-none font-space" />
                  <input placeholder="Your Email" className="w-full border border-blood/30 bg-white/5 p-4 text-white placeholder:text-white/30 focus:border-blood focus:outline-none font-space" />
                  <textarea placeholder="Case Summary" rows={4} className="w-full border border-blood/30 bg-white/5 p-4 text-white placeholder:text-white/30 focus:border-blood focus:outline-none font-space" />
                  <Button className="w-full rounded-none border-blood/70 py-6 text-lg font-cinzel text-white">
                    DISPATCH REPORT
                  </Button>
                </form>
              </div>
            </div>

            <div className="space-y-8">
              <div className="relative h-[400px] border border-blood/30">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15083.5658604739!2d72.844754!3d19.068424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91130392c07%3A0x3c4ae8f3498939c3!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
                  allowFullScreen
                  loading="lazy"
                />
                <div className="absolute left-4 top-4">
                  <Badge className="bg-caution px-1.5 py-0 text-[8px] min-h-0 leading-tight text-black">LOCATION</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
