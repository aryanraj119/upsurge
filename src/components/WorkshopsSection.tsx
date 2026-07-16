"use client";

import React, { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { GauntletAnimation } from "@/components/GauntletAnimation";
import { SectionHeader } from "@/components/SectionHeader";
import { WORKSHOPS_DATA as WORKSHOPS } from "@/lib/workshops-data";
import { cn } from "@/lib/utils";

const InteractiveGlobe = dynamic(() => import("@/components/InteractiveGlobe"), {
  ssr: false,
});

type Workshop = (typeof WORKSHOPS)[number];

export function WorkshopsSection() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [posterPreview, setPosterPreview] = useState<Workshop | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (selectedWorkshop && listRef.current) {
      const element = document.getElementById(`workshop-${selectedWorkshop.id}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [selectedWorkshop]);

  const filteredWorkshops = activeFilter === "All" ? WORKSHOPS : WORKSHOPS.filter((w) => w.domain === activeFilter);

  const handleWorkshopSelect = (workshop: Workshop | null) => {
    setSelectedWorkshop(workshop);
    if (workshop) {
      setActiveFilter(workshop.domain);
    }
  };

  const handlePosterPreview = (workshop: Workshop) => {
    setSelectedWorkshop(workshop);
    setPosterPreview(workshop);
  };

  const handleOpenPosterDetails = () => {
    if (selectedWorkshop) {
      setPosterPreview(selectedWorkshop);
    }
  };

  return (
    <section id="workshops" className="relative overflow-hidden bg-black/60 py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GauntletAnimation />
        <SectionHeader title="Forensics Lab" subtitle="Trace the evidence, map the clues, and decode the scene" />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="mb-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              {["All", "Technical", "Gaming", "Challenge"].map((filter) => (
                <Button
                  key={filter}
                  variant="outline"
                  onClick={() => {
                    setActiveFilter(filter);
                    if (filter !== "All" && selectedWorkshop?.domain !== filter) {
                      setSelectedWorkshop(null);
                    }
                  }}
                  className={`rounded-none border-blood/30 text-xs uppercase tracking-widest transition-all ${
                    activeFilter === filter
                      ? "border-blood bg-blood text-white"
                      : "text-white hover:bg-blood hover:text-black"
                  }`}
                >
                  {filter}
                </Button>
              ))}
            </div>

            <div
              ref={listRef}
              className="custom-scrollbar grid max-h-[600px] grid-cols-1 gap-6 overflow-y-auto pr-2 scroll-smooth sm:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {filteredWorkshops.map((workshop) => (
                  <motion.div
                    key={workshop.id}
                    id={`workshop-${workshop.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedWorkshop(selectedWorkshop?.id === workshop.id ? null : workshop)}
                    className={cn(
                      "group relative cursor-pointer overflow-hidden border bg-[#0b0b0b] transition-all duration-500",
                      selectedWorkshop?.id === workshop.id
                        ? "border-blood ring-2 ring-blood/40 shadow-[0_0_30px_rgba(255,0,0,0.32)]"
                        : "border-blood/20 hover:border-blood/60"
                    )}
                  >
                    <div className="relative aspect-[5/4] overflow-hidden bg-black">
                      <Image
                        src={workshop.image}
                        alt={workshop.title}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                      <div className="absolute right-2 top-2">
                        <Badge className="bg-caution px-1.5 py-0 text-[8px] min-h-0 leading-tight uppercase text-black">
                          {workshop.domain}
                        </Badge>
                      </div>
                      {selectedWorkshop?.id === workshop.id && (
                        <div className="absolute left-2 top-2">
                          <Badge className="animate-pulse bg-white px-1.5 py-0 text-[8px] min-h-0 leading-tight text-black">
                            SELECTED
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h4
                        className={cn(
                          "mb-1 text-base font-cinzel transition-colors",
                          selectedWorkshop?.id === workshop.id ? "text-caution" : "text-white group-hover:text-caution"
                        )}
                      >
                        {workshop.title}
                      </h4>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={(event) => {
                          event.stopPropagation();
                          handlePosterPreview(workshop);
                        }}
                        className={cn(
                          "w-full rounded-none py-2 text-xs transition-all",
                          selectedWorkshop?.id === workshop.id
                            ? "border-blood bg-blood text-white hover:bg-crimson"
                            : "border-blood/40 bg-transparent text-white hover:bg-blood hover:text-black"
                        )}
                      >
                        VIEW POSTER
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="relative order-1 h-[500px] lg:order-2 lg:h-[600px]">
            <div className="absolute inset-0 border border-blood/20 bg-black/20">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="animate-pulse text-sm text-caution font-space">Loading Evidence Map...</div>
                  </div>
                }
              >
                <InteractiveGlobe
                  onWorkshopSelect={handleWorkshopSelect}
                  selectedId={selectedWorkshop?.id || null}
                  activeFilter={activeFilter}
                />
              </Suspense>
            </div>

            <AnimatePresence>
              {selectedWorkshop && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-4 left-4 right-4 z-20 border border-blood/40 bg-black/80 p-4 backdrop-blur-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0">
                      <Image
                        src={selectedWorkshop.image}
                        alt={selectedWorkshop.title}
                        fill
                        className="object-contain bg-black"
                      />
                    </div>
                    <div className="flex-grow">
                      <Badge className="mb-1 bg-caution px-1.5 py-0 text-[8px] min-h-0 leading-tight uppercase text-black">
                        {selectedWorkshop.domain}
                      </Badge>
                      <h4 className="font-cinzel text-lg text-caution">{selectedWorkshop.title}</h4>
                      <p className="text-xs text-white/60 font-space">Matching poster highlighted on the globe.</p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleOpenPosterDetails}
                      className="rounded-none border-blood/40 text-white hover:bg-blood hover:text-black"
                    >
                      OPEN POSTER
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Sheet
        open={Boolean(posterPreview)}
        onOpenChange={(open) => {
          if (!open) {
            setPosterPreview(null);
          }
        }}
      >
        <SheetContent side="right" className="w-full overflow-y-auto border-blood/30 bg-[#050505] p-0 text-white sm:max-w-lg lg:max-w-2xl">
          {posterPreview && (
            <div className="flex h-full flex-col">
              <SheetHeader className="border-b border-blood/20 px-6 py-5 text-left">
                <Badge className="mb-3 w-fit bg-caution px-1.5 py-0 text-[8px] min-h-0 leading-tight text-black uppercase">
                  {posterPreview.domain}
                </Badge>
                <SheetTitle className="text-balance font-cinzel text-2xl text-caution">
                  {posterPreview.title}
                </SheetTitle>
                <SheetDescription className="text-pretty text-sm leading-6 text-white/60">
                  {posterPreview.brief}
                </SheetDescription>
              </SheetHeader>

              <div className="grid gap-5 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative aspect-[4/5] overflow-hidden border border-blood/20 bg-black">
                  <Image src={posterPreview.image} alt={posterPreview.title} fill className="object-contain p-2" />
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="rounded-none border border-blood/20 bg-white/5 p-4">
                      <p className="text-pretty text-sm leading-6 text-white/70">
                        Open the globe marker or close this panel to keep exploring the event board.
                      </p>
                    </div>
                  </div>

                  <SheetClose asChild>
                    <Button type="button" variant="outline" className="w-full rounded-none border-blood/40 text-white hover:bg-blood hover:text-black">
                      CLOSE PREVIEW
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}
