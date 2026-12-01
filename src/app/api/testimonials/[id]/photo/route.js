import { isAdmin } from "@/lib/admin-auth";
import { readTestimonialPhoto } from "@/lib/testimonials-store";

// Serves a testimonial photograph. Unpublished photographs are visible to admins only.
export async function GET(_request, { params }) {
  const { id } = await params;
  const photo = await readTestimonialPhoto(id);
  if (!photo) return new Response("Not found", { status: 404 });
  const admin = photo.published ? false : await isAdmin();
  if (!photo.published && !admin) return new Response("Not found", { status: 404 });
  return new Response(photo.bytes, {
    headers: {
      "Content-Type": photo.type,
      "Cache-Control": photo.published ? "public, max-age=3600" : "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
