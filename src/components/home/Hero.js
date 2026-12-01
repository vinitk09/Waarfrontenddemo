import Link from "next/link";
import CourseMarquee from "./CourseMarquee";
import HeroSlider from "./HeroSlider";

const slides = [
  { src: "/images/nda/military.jpg", alt: "Cadets in camouflage during field training at the National Defence Academy" },
  { src: "/images/nda/leadership.jpg", alt: "Cadets kneeling with rifles and a field radio during a tactical exercise", position: "object-[center_60%]" },
  { src: "/images/nda/physical-training.jpg", alt: "A cadet vaulting through the air during physical training", position: "object-[center_35%]" },
  { src: "/images/ima/ima1.jpeg", alt: "Cadets marching past the Indian Military Academy building", position: "object-[center_55%]" },
  { src: "/images/nda/academics.jpg", alt: "The academic block and clock tower at the National Defence Academy" },
];

function Arrow() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[#faf7f5] font-sans">
      <CourseMarquee />
      <HeroSlider slides={slides}>
        <div className="self-center motion-safe:animate-hero-reveal">
          <p className="mb-6 text-[11px] font-semibold tracking-[0.18em] text-[#e0a8b9] uppercase sm:text-xs">WAARR Defence Academy</p>
          <h1 id="hero-heading" className="max-w-[700px] text-[clamp(2.35rem,3.9vw,4.2rem)] leading-[1.08] font-bold tracking-[-0.045em] text-white">Your ambition.<br /><span className="text-[#e0a8b9]">A life of service.</span><br />Prepare for it.</h1>
          <p className="mt-6 text-xs leading-6 font-semibold tracking-wide text-white/85 sm:text-sm">NDA | CDS | AFCAT | SSB | Physical Readiness</p>
          <div className="mt-6">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#e0a8b9] uppercase">Your defence preparation starts here</p>
            <p className="mt-2 max-w-[560px] text-sm leading-6 text-white/85">Build your knowledge for written examinations, prepare for the SSB interview and develop your physical readiness through WAARR’s structured preparation pathways.</p>
            <p className="mt-2 text-sm font-semibold text-white">Clear goals. Focused preparation. Learning with purpose.</p>
            <ul aria-label="Defence preparation pathways" className="mt-4 flex flex-wrap gap-2">
              {["NDA", "CDS", "SSB Interview", "AFCAT", "ACC", "NCC Entry Guidance", "Communication & Soft Skills", "SSB Mock Assessments", "In-service Guidance"].map((programme) => (
                <li key={programme} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">{programme}</li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/courses" className="group inline-flex min-h-12 items-center justify-center gap-5 rounded bg-[#780c24] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5d091b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore Defence Courses<span className="transition-transform motion-safe:group-hover:translate-x-1"><Arrow /></span></Link>
            <Link href="#upcoming-batches" className="group inline-flex min-h-12 items-center justify-center gap-5 rounded border border-white bg-white px-6 py-3.5 text-sm font-semibold text-[#780c24] transition-colors hover:bg-[#f4e8ed] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Upcoming Batches<span className="transition-transform motion-safe:group-hover:translate-x-1"><Arrow /></span></Link>
          </div>
        </div>
      </HeroSlider>
    </section>
  );
}


