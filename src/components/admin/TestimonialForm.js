"use client";

import { startTransition, useActionState } from "react";
import Link from "next/link";
import { saveTestimonialAction } from "@/app/admin/actions";
import { QUOTE_MAX } from "@/lib/testimonial-validation";

const input = "mt-2 min-h-12 w-full rounded-lg border border-[#e3d5db] bg-white px-4 text-sm outline-none focus:border-[#780c24] focus:ring-2 focus:ring-[#780c24]/15 aria-invalid:border-[#780c24]";
const label = "text-sm font-semibold text-[#40323a]";
const hint = "mt-1.5 text-xs leading-5 text-[#70616a]";

function Field({ name, title, help, errors, children }) {
  return <div>
    <label htmlFor={`t-${name}`} className={label}>{title}</label>
    {children}
    {help && <p id={`t-${name}-help`} className={hint}>{help}</p>}
    {errors?.[name] && <p id={`t-${name}-error`} className="mt-1.5 text-xs text-[#780c24]">{errors[name]}</p>}
  </div>;
}

function Check({ name, title, help, defaultChecked, errors }) {
  return <div>
    <label className="flex items-start gap-3 text-sm leading-6 text-[#2b2328]">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-1 size-4 shrink-0 accent-[#780c24]" />
      <span><span className="font-semibold text-[#302830]">{title}</span>{help && <span className="block text-xs leading-5 text-[#70616a]">{help}</span>}</span>
    </label>
    {errors?.[name] && <p className="mt-1.5 text-xs text-[#780c24]">{errors[name]}</p>}
  </div>;
}

export default function TestimonialForm({ item, courseTitles, today }) {
  const [state, action, pending] = useActionState(saveTestimonialAction, {});
  const errors = state?.errors ?? {};
  const attrs = name => ({ id: `t-${name}`, name, "aria-invalid": Boolean(errors[name]) || undefined, "aria-describedby": errors[name] ? `t-${name}-error` : undefined });

  // Submit via a transition instead of the `action` prop so React does not reset the
  // fields when the server returns validation errors.
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  return <form onSubmit={submit} encType="multipart/form-data" className="space-y-8">
    {item && <input type="hidden" name="id" value={item.id} />}

    <fieldset className="grid gap-6 rounded-2xl border border-[#e3d5db] bg-white p-6 sm:grid-cols-2 sm:p-8">
      <legend className="px-2 text-lg font-semibold text-[#302830]">Candidate and course</legend>
      <Field name="name" title="Candidate name" errors={errors}><input {...attrs("name")} required maxLength={100} defaultValue={item?.name} className={input} /></Field>
      <Field name="photo" title="Photograph (optional)" help="JPEG, PNG or WebP, up to 2 MB. Use a photo the candidate supplied or approved." errors={errors}>
        <input {...attrs("photo")} type="file" accept="image/jpeg,image/png,image/webp" className={`${input} py-2.5`} />
        {item?.photoType && <span className="mt-3 flex items-center gap-3 text-xs text-[#40323a]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/api/testimonials/${item.id}/photo?v=${encodeURIComponent(item.updatedAt)}`} alt="Current photograph" width={48} height={48} className="size-12 rounded-full object-cover" />
          <label className="flex items-center gap-2"><input type="checkbox" name="deletePhoto" className="accent-[#780c24]" />Remove current photograph</label>
        </span>}
      </Field>
      <Field name="course" title="Course taken" errors={errors}>
        <select {...attrs("course")} required defaultValue={item?.course ?? ""} className={input}>
          <option value="" disabled>Choose a course</option>
          {courseTitles.map(title => <option key={title}>{title}</option>)}
        </select>
      </Field>
      <Field name="duration" title="Course duration" help="e.g. “6 months”, “10-day SSB batch”." errors={errors}><input {...attrs("duration")} required maxLength={60} defaultValue={item?.duration} className={input} /></Field>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Was the course paid or free?</legend>
        <div className="mt-3 flex gap-6 text-sm">
          {[["paid", "Paid"], ["free", "Free"]].map(([value, text]) => <label key={value} className="flex items-center gap-2"><input type="radio" name="courseType" value={value} required defaultChecked={item?.courseType === value} className="accent-[#780c24]" />{text}</label>)}
        </div>
        {errors.courseType && <p className="mt-1.5 text-xs text-[#780c24]">{errors.courseType}</p>}
      </fieldset>
    </fieldset>

    <fieldset className="grid gap-6 rounded-2xl border border-[#e3d5db] bg-white p-6 sm:grid-cols-2 sm:p-8">
      <legend className="px-2 text-lg font-semibold text-[#302830]">Result</legend>
      <div className="sm:col-span-2"><Field name="entryDetails" title="Entry / examination / SSB details" help="e.g. “NDA & NA (II) 2025 written; 12 SSB Allahabad”." errors={errors}><input {...attrs("entryDetails")} required maxLength={200} defaultValue={item?.entryDetails} className={input} /></Field></div>
      <Field name="result" title="Result, rank or recommendation" help="State exactly what was achieved, e.g. “Recommended”, “AIR 45 (final merit list)”." errors={errors}><input {...attrs("result")} required maxLength={160} defaultValue={item?.result} className={input} /></Field>
      <Field name="resultMonth" title="Result month and year" errors={errors}><input {...attrs("resultMonth")} type="month" required max={today.slice(0, 7)} defaultValue={item?.resultMonth} className={input} /></Field>
    </fieldset>

    <fieldset className="grid gap-6 rounded-2xl border border-[#e3d5db] bg-white p-6 sm:p-8">
      <legend className="px-2 text-lg font-semibold text-[#302830]">Testimonial</legend>
      <Field name="quote" title="Testimonial text" help={`In the candidate’s own words, exactly as approved. Up to ${QUOTE_MAX} characters. Text, video or both.`} errors={errors}><textarea {...attrs("quote")} rows={6} maxLength={QUOTE_MAX} defaultValue={item?.quote} className={`${input} py-3`} /></Field>
      <Field name="videoUrl" title="Video link (optional)" help="https link. YouTube videos (including unlisted) are embedded; other links show a “Watch video” link." errors={errors}><input {...attrs("videoUrl")} type="url" maxLength={500} placeholder="https://www.youtube.com/watch?v=…" defaultValue={item?.videoUrl} className={input} /></Field>
    </fieldset>

    <fieldset className="grid gap-6 rounded-2xl border border-[#e3d5db] bg-white p-6 sm:grid-cols-2 sm:p-8">
      <legend className="px-2 text-lg font-semibold text-[#302830]">Verification and written consent</legend>
      <div className="space-y-4 sm:col-span-2">
        <Check name="resultVerified" title="Result verified" help="I have checked the result against an official document (e.g. SSB recommendation letter, UPSC result or merit list)." defaultChecked={item?.resultVerified} errors={errors} />
        <Check name="consentObtained" title="Written consent obtained" help="The candidate signed written consent, after the result/selection, to publish their name, photograph, result and testimonial." defaultChecked={item?.consentObtained} errors={errors} />
        <Check name="minorAtConsent" title="Candidate was below 18 on the consent date" defaultChecked={item?.minorAtConsent} errors={errors} />
        <Check name="guardianConsentObtained" title="Parent/guardian written consent obtained" help="Required when the candidate was below 18 on the consent date." defaultChecked={item?.guardianConsentObtained} errors={errors} />
      </div>
      <Field name="consentDate" title="Date written consent was signed" help="Must be on or after the result month." errors={errors}><input {...attrs("consentDate")} type="date" max={today} defaultValue={item?.consentDate} className={input} /></Field>
      <Field name="consentReference" title="Consent record reference (optional)" help="Where the signed consent is filed, e.g. “Consent form #2026-014, admissions drive”." errors={errors}><input {...attrs("consentReference")} maxLength={200} defaultValue={item?.consentReference} className={input} /></Field>
      <div className="sm:col-span-2"><Field name="notes" title="Internal notes (never shown on the website)" errors={errors}><textarea {...attrs("notes")} rows={3} maxLength={1000} defaultValue={item?.notes} className={`${input} py-3`} /></Field></div>
    </fieldset>

    <div className="rounded-2xl border border-[#780c24]/30 bg-[#faf3f5] p-6 sm:p-8">
      <Check name="published" title="Publish on the website" help="Only possible when the result is verified and dated written consent (and guardian consent for minors) was obtained after the result. Untick to unpublish." defaultChecked={item?.published} errors={errors} />
    </div>

    {state?.error && <div role="alert" className="rounded-lg bg-[#fff0f2] p-4 text-sm leading-6 text-[#780c24]">
      <p className="font-semibold">{state.error}</p>
      {state.blockers && <ul className="mt-2 list-disc space-y-1 pl-5">{state.blockers.map(reason => <li key={reason}>{reason}</li>)}</ul>}
    </div>}

    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" disabled={pending} className="inline-flex min-h-12 cursor-pointer items-center rounded-lg bg-[#780c24] px-6 text-sm font-semibold text-white hover:bg-[#5d091b] disabled:cursor-wait disabled:opacity-60">{pending ? "Saving…" : "Save testimonial"}</button>
      <Link href="/admin/testimonials" className="text-sm font-semibold text-[#59454e] hover:text-[#780c24]">Cancel</Link>
    </div>
  </form>;
}
