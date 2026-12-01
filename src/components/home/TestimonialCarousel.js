"use client";

import { useEffect, useRef, useState } from "react";
import { formatMonth } from "@/lib/testimonial-validation";

const container = "mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-12";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#780c24]";
const arrow = `grid size-12 cursor-pointer place-items-center rounded-full border border-[#780c24] text-xl text-[#780c24] transition-colors hover:bg-[#f5e9ee] disabled:cursor-default disabled:border-[#e3d5db] disabled:text-[#b9aab1] ${focus}`;
const GAP = 24;
const AUTOPLAY_MS = 6000;

function initials(name) {
  return name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase();
}

// Testimonials come only from the admin panel (published, verified, with written consent).
export default function TestimonialCarousel({ testimonials }) {
  const track = useRef(null);
  const [position, setPosition] = useState({ first: 0, visible: 1, atStart: true, atEnd: false });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function measure() {
      const firstCard = element.firstElementChild;
      if (!firstCard) return;
      const step = firstCard.getBoundingClientRect().width + GAP;
      setPosition({
        first: Math.round(element.scrollLeft / step),
        visible: Math.max(1, Math.round((element.clientWidth + GAP) / step)),
        atStart: element.scrollLeft <= 2,
        atEnd: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      });
    }
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => { element.removeEventListener("scroll", measure); observer.disconnect(); };
  }, []);

  function behavior() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  }

  function move(direction) {
    const element = track.current;
    const step = element.firstElementChild.getBoundingClientRect().width + GAP;
    element.scrollBy({ left: direction * step, behavior: behavior() });
  }

  function goTo(index) {
    const element = track.current;
    const step = element.firstElementChild.getBoundingClientRect().width + GAP;
    element.scrollTo({ left: index * step, behavior: behavior() });
  }

  // Auto-advance, looping back to the start; pauses on hover/focus and for reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const element = track.current;
      if (!element) return;
      if (element.scrollLeft + element.clientWidth >= element.scrollWidth - 2) element.scrollTo({ left: 0, behavior: "smooth" });
      else move(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  if (!testimonials.length) return null;
  const pages = Math.max(1, testimonials.length - position.visible + 1);

  return <section id="testimonials" aria-labelledby="testimonials-heading" aria-roledescription="carousel" className="overflow-hidden bg-[#faf7f5]">
    <div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div data-scroll-reveal className="max-w-[720px]">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-[#780c24] uppercase"><span aria-hidden="true" className="h-0.5 w-6 bg-[#780c24]" />Student voices</p>
          <h2 id="testimonials-heading" className="text-3xl leading-[1.15] font-semibold tracking-[-0.035em] text-[#232025] sm:text-4xl lg:text-[44px]">What our aspirants <span className="text-[#780c24]">say.</span></h2>
          <p className="mt-4 text-sm leading-7 text-[#70616a]">Experiences from students preparing for written examinations and the SSB with WAARR.</p>
        </div>
        <div className="flex gap-3">
          <button type="button" aria-label="Previous testimonial" aria-controls="testimonial-track" disabled={position.atStart} onClick={() => move(-1)} className={arrow}>←</button>
          <button type="button" aria-label="Next testimonial" aria-controls="testimonial-track" disabled={position.atEnd} onClick={() => move(1)} className={arrow}>→</button>
        </div>
      </div>

      <ul
        id="testimonial-track"
        ref={track}
        aria-label="Testimonials; swipe or use the arrow buttons to browse"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        className="mt-10 grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-6 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:auto-cols-[calc((100%-24px)/2)] lg:auto-cols-[calc((100%-48px)/3)]"
      >
        {testimonials.map((item, index) => <li key={item.id} aria-roledescription="slide" aria-label={`${index + 1} of ${testimonials.length}`} className="min-w-0 snap-start">
          <figure className="relative flex h-full flex-col rounded-2xl border border-[#e9e1e4] bg-white p-7 sm:p-8">
            <span aria-hidden="true" className="font-serif text-6xl leading-none text-[#e0a8b9]">“</span>
            <span className="absolute top-6 right-6 rounded bg-[#f5e9ee] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#780c24] uppercase">{item.courseType === "free" ? "Free course" : "Paid course"}</span>
            <div className="mt-2 flex-1 space-y-4">
              {item.video?.kind === "youtube" && <div className="aspect-video overflow-hidden rounded-xl bg-black"><iframe src={`https://www.youtube-nocookie.com/embed/${item.video.id}`} title={`Video testimonial from ${item.name}`} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="size-full" /></div>}
              {item.quote && <blockquote className="text-base leading-7 whitespace-pre-line text-[#3d3239]">{item.quote}</blockquote>}
              {item.video?.kind === "link" && <a href={item.video.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#780c24] underline underline-offset-4">Watch video testimonial<span aria-hidden="true">↗</span></a>}
            </div>
            <figcaption className="mt-7 border-t border-[#e9e1e4] pt-6">
              <span className="flex items-center gap-4">
                {item.photo
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={item.photo} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-full object-cover" />
                  : <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#780c24] text-sm font-semibold text-white">{initials(item.name)}</span>}
                <span>
                  <span className="block font-semibold text-[#302830]">{item.name}</span>
                  <span className="mt-1 block text-xs leading-5 font-semibold text-[#780c24]">{item.result} · {formatMonth(item.resultMonth)}</span>
                </span>
              </span>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs leading-5 text-[#59454e]">
                <dt className="font-semibold">Course</dt><dd>{item.course} ({item.duration}, {item.courseType === "free" ? "free" : "paid"})</dd>
                <dt className="font-semibold">Entry</dt><dd>{item.entryDetails}</dd>
              </dl>
            </figcaption>
          </figure>
        </li>)}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="group" aria-label="Choose testimonial">
          {Array.from({ length: pages }, (_, index) => <button key={index} type="button" aria-label={`Show testimonial ${index + 1}`} aria-current={position.first === index ? "true" : undefined} onClick={() => goTo(index)} className={`h-2.5 cursor-pointer rounded-full transition-all ${position.first === index ? "w-8 bg-[#780c24]" : "w-2.5 bg-[#d9c6ce] hover:bg-[#b98094]"} ${focus}`} />)}
        </div>
        <p aria-live="polite" aria-atomic="true" className="text-xs leading-6 text-[#70616a]">Showing {position.first + 1}–{Math.min(testimonials.length, position.first + position.visible)} of {testimonials.length}</p>
      </div>

      <p className="mt-3 text-xs leading-6 text-[#70616a]">Published with each candidate’s written consent, given after their result. Individual results depend on each candidate’s effort and the selection process; WAARR does not guarantee selection.</p>
    </div>
  </section>;
}
