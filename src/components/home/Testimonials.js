import { cacheLife, cacheTag } from "next/cache";
import { publishedTestimonials } from "@/lib/testimonials-store";
import TestimonialCarousel from "./TestimonialCarousel";

// Cached in the static shell; admin changes call updateTag("testimonials").
async function getPublished() {
  "use cache";
  cacheLife("hours");
  cacheTag("testimonials");
  return publishedTestimonials();
}

export default async function Testimonials() {
  return <TestimonialCarousel testimonials={await getPublished()} />;
}
