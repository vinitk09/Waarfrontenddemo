import { Suspense } from "react";
import AdminShell from "@/components/admin/AdminShell";
import TestimonialForm from "@/components/admin/TestimonialForm";
import { courses } from "@/data/courses";
import { requireAdmin } from "@/lib/admin-auth";
import { todayIso } from "@/lib/testimonial-validation";

async function NewForm() {
  await requireAdmin();
  return <TestimonialForm courseTitles={courses.map(course => course.title)} today={todayIso()} />;
}

export default function NewTestimonialPage() {
  return <AdminShell>
    <h1 className="mb-8 text-3xl font-semibold tracking-tight">Add testimonial</h1>
    <Suspense fallback={<p role="status" className="text-sm">Loading…</p>}><NewForm /></Suspense>
  </AdminShell>;
}
