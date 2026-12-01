import { Suspense } from "react";
import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import TestimonialForm from "@/components/admin/TestimonialForm";
import { courses } from "@/data/courses";
import { requireAdmin } from "@/lib/admin-auth";
import { getTestimonial } from "@/lib/testimonials-store";
import { todayIso } from "@/lib/testimonial-validation";

// Admin-only page: render per request rather than prerendering a shell for the unknown [id].
export const instant = false;

async function EditForm({ params }) {
  await requireAdmin();
  const { id } = await params;
  const item = await getTestimonial(id);
  if (!item) notFound();
  return <TestimonialForm item={item} courseTitles={courses.map(course => course.title)} today={todayIso()} />;
}

export default function EditTestimonialPage({ params }) {
  return <AdminShell>
    <h1 className="mb-8 text-3xl font-semibold tracking-tight">Edit testimonial</h1>
    <Suspense fallback={<p role="status" className="text-sm">Loading…</p>}><EditForm params={params} /></Suspense>
  </AdminShell>;
}
