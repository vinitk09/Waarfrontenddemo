import test from "node:test";
import assert from "node:assert/strict";
import { detectImageType, publishBlockers, validateTestimonial, videoEmbed } from "../src/lib/testimonial-validation.js";

const courseTitles = ["SSB Preparation"];
const today = "2026-11-25";
const input = { name: "Candidate Name", course: "SSB Preparation", duration: "1 month", entryDetails: "CDS (I) 2026; 1 AFSB Dehradun", result: "Recommended", resultMonth: "2026-08", courseType: "paid", quote: "Useful mock interviews.", consentObtained: "on", consentDate: "2026-09-02", resultVerified: "on" };
const valid = () => validateTestimonial(input, { courseTitles, today }).fields;

test("testimonial fields are required and normalised", () => {
  assert.equal(valid().consentObtained, true);
  for (const change of [{ name: "" }, { course: "Unknown" }, { duration: "" }, { entryDetails: "" }, { result: "" }, { resultMonth: "2026-13" }, { resultMonth: "2027-01" }, { courseType: "trial" }, { quote: "", videoUrl: "" }, { videoUrl: "http://insecure.example" }, { consentDate: "2026-02-30" }, { consentDate: "" }]) {
    assert.ok(validateTestimonial({ ...input, ...change }, { courseTitles, today }).errors, JSON.stringify(change));
  }
});

test("only verified testimonials with written consent after the result can be published", () => {
  assert.deepEqual(publishBlockers(valid(), today), []);
  assert.equal(publishBlockers({ ...valid(), resultVerified: false }, today).length, 1);
  assert.equal(publishBlockers({ ...valid(), consentObtained: false }, today).length, 1);
  assert.match(publishBlockers({ ...valid(), consentDate: "2026-07-31" }, today)[0], /after the result/);
  assert.match(publishBlockers({ ...valid(), consentDate: "2026-12-01" }, today)[0], /future/);
  assert.match(publishBlockers({ ...valid(), minorAtConsent: true }, today)[0], /guardian/);
  assert.deepEqual(publishBlockers({ ...valid(), minorAtConsent: true, guardianConsentObtained: true }, today), []);
});

test("video links and photo types are recognised safely", () => {
  assert.deepEqual(videoEmbed("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), { kind: "youtube", id: "dQw4w9WgXcQ" });
  assert.deepEqual(videoEmbed("https://youtu.be/dQw4w9WgXcQ"), { kind: "youtube", id: "dQw4w9WgXcQ" });
  assert.deepEqual(videoEmbed("https://www.youtube.com/shorts/dQw4w9WgXcQ"), { kind: "youtube", id: "dQw4w9WgXcQ" });
  assert.equal(videoEmbed("https://youtube.com/watch?v=bad"), null);
  assert.equal(videoEmbed("javascript:alert(1)"), null);
  assert.equal(videoEmbed("https://example.com/video.mp4").kind, "link");
  assert.equal(detectImageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.equal(detectImageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0])), "image/png");
  assert.equal(detectImageType(new TextEncoder().encode("RIFF0000WEBPVP8 ")), "image/webp");
  assert.equal(detectImageType(new TextEncoder().encode("<svg onload=alert(1)>")), null);
});
