import { Suspense } from "react";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import { deleteTestimonialAction, setPublishedAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";
import { listTestimonials } from "@/lib/testimonials-store";
import { formatMonth, publishBlockers } from "@/lib/testimonial-validation";

const notices = {
  saved: ["Testimonial saved.", false],
  published: ["Testimonial published. It now appears on the home page.", false],
  unpublished: ["Testimonial unpublished. It no longer appears on the website.", false],
  deleted: ["Testimonial and photograph deleted.", false],
  blocked: ["That testimonial cannot be published until the listed requirements are met.", true],
  missing: ["That testimonial no longer exists.", true],
};

const button = "inline-flex min-h-9 cursor-pointer items-center rounded-lg border px-3 text-xs font-semibold";

async function TestimonialList({ searchParams }) {
  await requireAdmin();
  const [items, query] = await Promise.all([listTestimonials(), searchParams]);
  const notice = notices[query?.notice];
  return <>
    {notice && <p role={notice[1] ? "alert" : "status"} className={`mb-6 rounded-lg p-4 text-sm ${notice[1] ? "bg-[#fff0f2] text-[#780c24]" : "bg-[#eef8f0] text-[#1f5a2c]"}`}>{notice[0]}</p>}
    {!items.length ? <div className="rounded-2xl border border-dashed border-[#d9c6ce] bg-white p-10 text-center">
      <p className="text-sm leading-7 text-[#40323a]">No testimonials yet. The home-page testimonial section stays hidden until at least one is published.</p>
    </div> : <div className="overflow-x-auto rounded-2xl border border-[#e3d5db] bg-white">
      <table className="w-full min-w-[920px] text-left text-sm">
        <thead className="border-b border-[#e3d5db] bg-[#fcfaf9] text-xs tracking-wide text-[#59454e] uppercase">
          <tr><th scope="col" className="p-4">Candidate</th><th scope="col" className="p-4">Course</th><th scope="col" className="p-4">Result</th><th scope="col" className="p-4">Consent</th><th scope="col" className="p-4">Status</th><th scope="col" className="p-4"><span className="sr-only">Actions</span></th></tr>
        </thead>
        <tbody>
          {items.map(item => {
            const blockers = publishBlockers(item);
            const live = item.published && !blockers.length;
            return <tr key={item.id} className="border-b border-[#f0e8eb] align-top last:border-0">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  {item.photoType
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={`/api/testimonials/${item.id}/photo?v=${encodeURIComponent(item.updatedAt)}`} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                    : <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-[#f5e9ee] text-xs font-semibold text-[#780c24]">—</span>}
                  <span className="font-semibold text-[#302830]">{item.name}</span>
                </div>
              </td>
              <td className="p-4">{item.course}<span className="block text-xs text-[#70616a]">{item.duration} · {item.courseType === "free" ? "Free" : "Paid"}</span></td>
              <td className="p-4">{item.result}<span className="block text-xs text-[#70616a]">{formatMonth(item.resultMonth)} · {item.entryDetails}</span></td>
              <td className="p-4">{item.consentObtained ? `Signed ${item.consentDate}` : <span className="text-[#780c24]">Not recorded</span>}<span className="block text-xs text-[#70616a]">{item.resultVerified ? "Result verified" : "Result not verified"}</span></td>
              <td className="p-4">
                <span className={`inline-block rounded px-2 py-1 text-xs font-semibold ${live ? "bg-[#e3f4e6] text-[#1f5a2c]" : "bg-[#f3eef0] text-[#59454e]"}`}>{live ? "Published" : "Not published"}</span>
                {blockers.length > 0 && <ul className="mt-2 max-w-[260px] list-disc space-y-1 pl-4 text-xs leading-5 text-[#780c24]">{blockers.map(reason => <li key={reason}>{reason}</li>)}</ul>}
              </td>
              <td className="p-4">
                <div className="flex flex-wrap justify-end gap-2">
                  <Link href={`/admin/testimonials/${item.id}`} className={`${button} border-[#e3d5db] text-[#40323a] hover:bg-[#faf3f5]`}>Edit</Link>
                  <form action={setPublishedAction}>
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="publish" value={String(!item.published)} />
                    <button type="submit" disabled={!item.published && blockers.length > 0} className={`${button} border-[#780c24] text-[#780c24] hover:bg-[#faf3f5] disabled:cursor-not-allowed disabled:border-[#e3d5db] disabled:text-[#b9aab1]`}>{item.published ? "Unpublish" : "Publish"}</button>
                  </form>
                  <form action={deleteTestimonialAction}>
                    <input type="hidden" name="id" value={item.id} />
                    <ConfirmSubmit message={`Delete the testimonial from ${item.name}? This also deletes the photograph and cannot be undone.`} className={`${button} border-transparent text-[#780c24] hover:bg-[#fff0f2]`}>Delete</ConfirmSubmit>
                  </form>
                </div>
              </td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>}
  </>;
}

export default function AdminTestimonialsPage({ searchParams }) {
  return <AdminShell>
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Testimonials</h1>
        <p className="mt-2 max-w-[720px] text-sm leading-7 text-[#59454e]">Publish only real, verified testimonials for which the candidate (and a parent/guardian, if below 18) gave written consent after the result or selection. Never add fictional, dummy or stock testimonials.</p>
      </div>
      <Link href="/admin/testimonials/new" className="inline-flex min-h-11 items-center rounded-lg bg-[#780c24] px-5 text-sm font-semibold text-white hover:bg-[#5d091b]">Add testimonial</Link>
    </div>
    <Suspense fallback={<p role="status" className="text-sm">Loading testimonials…</p>}><TestimonialList searchParams={searchParams} /></Suspense>
  </AdminShell>;
}
