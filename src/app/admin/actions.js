"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { courses } from "@/data/courses";
import { checkAdminCredentials, endAdminSession, requireAdmin, startAdminSession } from "@/lib/admin-auth";
import { deleteTestimonial, saveTestimonial, setPublished } from "@/lib/testimonials-store";
import { detectImageType, PHOTO_MAX_BYTES, validateTestimonial } from "@/lib/testimonial-validation";

const loginAttempts = new Map();
const idPattern = /^[a-f0-9]{24}$/;

export async function loginAction(_state, formData) {
  const key = (await headers()).get("x-forwarded-for") ?? "local";
  const recent = (loginAttempts.get(key) ?? []).filter(time => time > Date.now() - 15 * 60000);
  if (recent.length >= 5) return { error: "Too many sign-in attempts. Try again in 15 minutes." };
  if (!checkAdminCredentials(formData.get("username"), formData.get("password"))) {
    loginAttempts.set(key, [...recent, Date.now()]);
    return { error: "Incorrect username or password." };
  }
  loginAttempts.delete(key);
  await startAdminSession();
  redirect("/admin/testimonials");
}

export async function logoutAction() {
  await endAdminSession();
  redirect("/admin/login");
}

export async function saveTestimonialAction(_state, formData) {
  await requireAdmin();
  const id = formData.get("id") || null;
  if (id && !idPattern.test(id)) return { error: "Invalid testimonial reference." };
  const validation = validateTestimonial(Object.fromEntries(formData), { courseTitles: courses.map(course => course.title) });
  if (validation.errors) return { error: "Please correct the highlighted fields.", errors: validation.errors };

  let photo = null;
  const upload = formData.get("photo");
  if (upload && typeof upload === "object" && upload.size > 0) {
    if (upload.size > PHOTO_MAX_BYTES) return { error: "Please correct the highlighted fields.", errors: { photo: "The photograph must be 2 MB or smaller." } };
    const bytes = new Uint8Array(await upload.arrayBuffer());
    const type = detectImageType(bytes);
    if (!type) return { error: "Please correct the highlighted fields.", errors: { photo: "Upload a JPEG, PNG or WebP image." } };
    photo = { bytes, type };
  }

  const result = await saveTestimonial({ id, fields: validation.fields, photo, deletePhoto: formData.get("deletePhoto") === "on", publish: formData.get("published") === "on" });
  if (result.error) return { error: result.error };
  if (result.blockers) return { error: "This testimonial cannot be published yet. Nothing was saved — fix the points below or untick “Publish”.", blockers: result.blockers };
  updateTag("testimonials");
  redirect(`/admin/testimonials?notice=saved`);
}

export async function setPublishedAction(formData) {
  await requireAdmin();
  const id = formData.get("id");
  if (!idPattern.test(id ?? "")) redirect("/admin/testimonials");
  const publish = formData.get("publish") === "true";
  const result = await setPublished(id, publish);
  if (!result.error && !result.blockers) updateTag("testimonials");
  redirect(`/admin/testimonials?notice=${result.blockers ? "blocked" : result.error ? "missing" : publish ? "published" : "unpublished"}`);
}

export async function deleteTestimonialAction(formData) {
  await requireAdmin();
  const id = formData.get("id");
  if (!idPattern.test(id ?? "")) redirect("/admin/testimonials");
  const result = await deleteTestimonial(id);
  if (!result.error) updateTag("testimonials");
  redirect(`/admin/testimonials?notice=${result.error ? "missing" : "deleted"}`);
}
