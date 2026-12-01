// Builds the checkout order summary from a course's pricing entry.
const money = value => Math.round(value * 100) / 100;
const isAmount = value => typeof value === "number" && Number.isFinite(value) && value >= 0;

export function orderSummary(pricing) {
  const missing = [];
  const batch = pricing?.batch ?? {};
  for (const [key, label] of [["name", "Batch name"], ["startDate", "Start date"], ["schedule", "Schedule"], ["duration", "Duration"], ["accessUntil", "Access period"], ["mode", "Delivery mode"]]) {
    if (!batch[key]) missing.push(label);
  }
  if (!isAmount(pricing?.fee) || pricing.fee <= 0) missing.push("Course fee");
  if (!isAmount(pricing?.gstRate)) missing.push("GST rate");
  const charges = Array.isArray(pricing?.charges) ? pricing.charges : [];
  if (charges.some(charge => !charge?.label || !isAmount(charge.amount))) missing.push("Compulsory charge details");
  if (missing.length) return { ready: false, missing, batch };

  const lines = [{ label: "Course fee", amount: money(pricing.fee) }, ...charges.map(charge => ({ label: charge.label, amount: money(charge.amount) }))];
  const subtotal = money(lines.reduce((sum, line) => sum + line.amount, 0));
  const gst = money(subtotal * pricing.gstRate / 100);
  return { ready: true, missing: [], batch, lines, subtotal, gstRate: pricing.gstRate, gst, total: money(subtotal + gst) };
}

export function formatInr(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount);
}
