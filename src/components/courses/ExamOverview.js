import { examOverviews } from "@/data/exam-overviews";

export default function ExamOverview({ slug }) {
  const exam = examOverviews[slug];
  if (!exam) return null;
  return <section aria-labelledby="course-exam" className="mt-6 rounded-2xl border border-[#e9e1e4] bg-white p-6 sm:p-8">
    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#780c24] uppercase">{exam.eyebrow}</p>
    <h2 id="course-exam" className="section-anchor mt-3 text-2xl font-semibold tracking-tight text-[#302830]">{exam.title}</h2>
    <p className="mt-3 max-w-[720px] text-sm leading-7 text-[#171717]">{exam.intro}</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">{exam.facts.map(([title, text]) => <article key={title} className="rounded-xl border border-[#e9e1e4] bg-[#fcfaf9] p-5">
      <span aria-hidden="true" className="block h-1 w-8 rounded-full bg-[#780c24]" />
      <h3 className="mt-4 text-base font-semibold text-[#302830]">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-[#171717]">{text}</p>
    </article>)}</div>

    <h3 className="mt-10 text-xl font-semibold tracking-tight text-[#302830]">{exam.structureTitle}</h3>
    <p className="mt-2 text-sm leading-7 text-[#171717]">{exam.structureIntro}</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{exam.papers.map(paper => <article key={paper.name} className="overflow-hidden rounded-xl border border-[#e9e1e4] bg-white">
      <div className="bg-[#780c24] px-5 py-4 text-white"><h4 className="text-sm leading-6 font-semibold">{paper.name}</h4><p className="mt-1 text-xs text-white/80">{paper.summary}</p></div>
      <dl className="divide-y divide-[#eee7e9] px-5 py-2 text-xs leading-5">{paper.rows.map(([label, value], index) => <div key={index} className="flex justify-between gap-4 py-2.5"><dt className="shrink-0 text-[#70616a]">{label}</dt><dd className="text-right font-semibold text-[#302830]">{value}</dd></div>)}</dl>
    </article>)}</div>
    <p className="mt-5 rounded-lg border border-[#ecd3dc] bg-[#faf1f4] px-4 py-3 text-xs leading-6 text-[#40323a]"><strong className="font-semibold text-[#780c24]">{exam.note[0]}</strong> {exam.note[1]}</p>
    <p className="mt-3 text-[11px] leading-5 text-[#70616a]">Based on recent official notifications. Marks, ages and eligibility can change; always confirm in the current notice.</p>
  </section>;
}
