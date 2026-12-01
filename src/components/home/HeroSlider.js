"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const interval = 6000;

function Chevron({ next = false }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={next ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function HeroSlider({ slides, children }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || paused) return;
    const timer = setTimeout(() => setActive(current => (current + 1) % slides.length), interval);
    return () => clearTimeout(timer);
  }, [active, playing, paused, slides.length]);

  const go = index => setActive((index + slides.length) % slides.length);
  const control = "grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#780c24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return <div className="relative isolate overflow-hidden bg-[#23131d]" onPointerEnter={e => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={e => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}>
    {slides.map((item, index) => <div key={item.src} aria-hidden={index !== active} className={`absolute inset-0 -z-20 transition-opacity duration-1000 ease-in-out ${index === active ? "opacity-100" : "opacity-0"}`}>
      <Image src={item.src} alt={index === active ? item.alt : ""} fill preload={index === 0} sizes="100vw" className={`object-cover ${item.position ?? ""} ${index === active ? "motion-safe:animate-hero-zoom" : ""}`} />
    </div>)}
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1d1016]/95 via-[#1d1016]/75 to-[#1d1016]/20" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1d1016]/80 via-transparent to-[#1d1016]/30" />
    <div className="mx-auto grid min-h-[640px] max-w-[1480px] gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:min-h-[720px] lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-12 lg:py-20">
      {children}
      <div role="group" aria-roledescription="carousel" aria-label="Academy photographs" className="flex items-end lg:justify-end">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(active - 1)} className={control} aria-label="Previous photo"><Chevron /></button>
          <ol className="flex items-center gap-1">{slides.map((item, index) => <li key={item.src}><button type="button" onClick={() => go(index)} aria-label={`Show photo ${index + 1} of ${slides.length}`} aria-current={index === active ? "true" : undefined} className="grid h-11 cursor-pointer place-items-center px-1 focus-visible:outline-2 focus-visible:outline-white"><span className={`block h-1.5 rounded-full transition-all duration-500 ${index === active ? "w-8 bg-white" : "w-3 bg-white/45"}`} /></button></li>)}</ol>
          <button type="button" onClick={() => go(active + 1)} className={control} aria-label="Next photo"><Chevron next /></button>
        </div>
      </div>
    </div>
  </div>;
}
