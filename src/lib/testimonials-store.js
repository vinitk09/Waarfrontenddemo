import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { publishBlockers, todayIso, videoEmbed } from "@/lib/testimonial-validation";

// Private, single-instance file store (same model as the LMS store in .data/).
const directory = path.join(process.cwd(), ".data");
const file = path.join(directory, "testimonials.json");
const photoDirectory = path.join(directory, "testimonial-photos");
const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
let queue = Promise.resolve();

async function readStore() {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return { testimonials: [] }; throw error; }
}

async function mutate(operation) {
  const result = queue.then(async () => {
    const store = await readStore();
    const value = await operation(store);
    await mkdir(directory, { recursive: true });
    const temporary = `${file}.${randomBytes(8).toString("hex")}.tmp`;
    await writeFile(temporary, JSON.stringify(store, null, 1), { mode: 0o600 });
    await rename(temporary, file);
    return value;
  });
  queue = result.catch(() => {});
  return result;
}

const validId = id => typeof id === "string" && /^[a-f0-9]{24}$/.test(id);

export async function listTestimonials() {
  const store = await readStore();
  return [...store.testimonials].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getTestimonial(id) {
  if (!validId(id)) return null;
  return (await readStore()).testimonials.find(item => item.id === id) ?? null;
}

async function storePhoto(id, photo) {
  await mkdir(photoDirectory, { recursive: true });
  const target = path.join(photoDirectory, `${id}.${extensions[photo.type]}`);
  await writeFile(target, photo.bytes, { mode: 0o600 });
}

async function removePhoto(item) {
  if (!item?.photoType) return;
  try { await unlink(path.join(photoDirectory, `${item.id}.${extensions[item.photoType]}`)); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
}

// `fields` must already be validated. `publish` is the requested state.
export async function saveTestimonial({ id, fields, photo, deletePhoto, publish }) {
  return mutate(async store => {
    const now = new Date().toISOString();
    let item = id ? store.testimonials.find(entry => entry.id === id) : null;
    if (id && !item) return { error: "This testimonial no longer exists." };
    const candidate = { ...(item ?? {}), ...fields };
    const blockers = publish ? publishBlockers(candidate, todayIso()) : [];
    if (blockers.length) return { blockers };
    if (!item) {
      item = { id: randomBytes(12).toString("hex"), createdAt: now, photoType: null, published: false, publishedAt: null };
      store.testimonials.push(item);
    }
    if ((photo || deletePhoto) && item.photoType) { await removePhoto(item); item.photoType = null; }
    if (photo) { await storePhoto(item.id, photo); item.photoType = photo.type; }
    Object.assign(item, fields, { updatedAt: now });
    if (publish && !item.published) item.publishedAt = now;
    item.published = Boolean(publish);
    return { id: item.id };
  });
}

export async function setPublished(id, publish) {
  return mutate(store => {
    const item = store.testimonials.find(entry => entry.id === id);
    if (!item) return { error: "This testimonial no longer exists." };
    if (publish) {
      const blockers = publishBlockers(item, todayIso());
      if (blockers.length) return { blockers };
      if (!item.published) item.publishedAt = new Date().toISOString();
    }
    item.published = Boolean(publish);
    item.updatedAt = new Date().toISOString();
    return { id };
  });
}

export async function deleteTestimonial(id) {
  return mutate(async store => {
    const item = store.testimonials.find(entry => entry.id === id);
    if (!item) return { error: "This testimonial no longer exists." };
    await removePhoto(item);
    store.testimonials = store.testimonials.filter(entry => entry.id !== id);
    return { id };
  });
}

export async function readTestimonialPhoto(id) {
  const item = await getTestimonial(id);
  if (!item?.photoType) return null;
  try {
    const bytes = await readFile(path.join(photoDirectory, `${id}.${extensions[item.photoType]}`));
    return { bytes, type: item.photoType, published: item.published && publishBlockers(item).length === 0 };
  } catch (error) { if (error.code === "ENOENT") return null; throw error; }
}

// Public view: only published testimonials that still pass every publishing rule,
// and only the fields shown on the website.
export async function publishedTestimonials() {
  const today = todayIso();
  return (await readStore()).testimonials
    .filter(item => item.published && publishBlockers(item, today).length === 0)
    .sort((a, b) => (b.resultMonth ?? "").localeCompare(a.resultMonth ?? "") || b.publishedAt.localeCompare(a.publishedAt))
    .map(item => ({
      id: item.id, name: item.name, course: item.course, duration: item.duration, entryDetails: item.entryDetails,
      result: item.result, resultMonth: item.resultMonth, courseType: item.courseType, quote: item.quote,
      video: videoEmbed(item.videoUrl),
      photo: item.photoType ? `/api/testimonials/${item.id}/photo?v=${encodeURIComponent(item.updatedAt)}` : null,
    }));
}
