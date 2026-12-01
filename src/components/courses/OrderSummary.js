import Link from "next/link";
import { formatInr } from "@/lib/pricing";
import { policies } from "@/lib/policies";

const formatDate = iso => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const link = "font-semibold text-[#780c24] underline underline-offset-2";

export default function OrderSummary({ course, summary }) {
  const { batch } = summary;
  return <aside aria-labelledby="order-summary-heading" className="h-fit space-y-6 rounded-2xl border border-[#e9e1e4] bg-white p-6">
    <div>
      <p className="text-xs font-semibold tracking-wider text-[#780c24] uppercase">Order summary</p>
      <h2 id="order-summary-heading" className="mt-3 text-xl font-semibold text-[#302830]">{course.title}</h2>
    </div>

    <section aria-labelledby="batch-heading">
      <h3 id="batch-heading" className="text-sm font-semibold text-[#40323a]">Batch details</h3>
      {summary.ready ? <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm leading-6 text-[#171717]">
        <dt className="text-[#59454e]">Batch</dt><dd>{batch.name}</dd>
        <dt className="text-[#59454e]">Starts</dt><dd>{formatDate(batch.startDate)}</dd>
        <dt className="text-[#59454e]">Schedule</dt><dd>{batch.schedule}</dd>
        <dt className="text-[#59454e]">Duration</dt><dd>{batch.duration}</dd>
        <dt className="text-[#59454e]">Access until</dt><dd>{formatDate(batch.accessUntil)}</dd>
        <dt className="text-[#59454e]">Mode</dt><dd>{batch.mode}</dd>
        {batch.venue && <><dt className="text-[#59454e]">Venue</dt><dd>{batch.venue}</dd></>}
      </dl> : <p className="mt-3 rounded-lg bg-[#fff8e1] p-3 text-sm leading-6 text-[#5c4300]">Batch dates, schedule and access period will be shown here before payment opens.</p>}
    </section>

    <section aria-labelledby="price-heading">
      <h3 id="price-heading" className="text-sm font-semibold text-[#40323a]">Price</h3>
      {summary.ready ? <table className="mt-3 w-full text-sm leading-6 text-[#171717]">
        <tbody>
          {summary.lines.map(line => <tr key={line.label}><th scope="row" className="py-1 pr-3 text-left font-normal text-[#59454e]">{line.label}</th><td className="py-1 text-right tabular-nums">{formatInr(line.amount)}</td></tr>)}
          <tr><th scope="row" className="py-1 pr-3 text-left font-normal text-[#59454e]">GST @ {summary.gstRate}%</th><td className="py-1 text-right tabular-nums">{formatInr(summary.gst)}</td></tr>
          <tr className="border-t border-[#e3d5db]"><th scope="row" className="pt-2 pr-3 text-left font-semibold text-[#302830]">Total payable</th><td className="pt-2 text-right font-semibold tabular-nums text-[#302830]">{formatInr(summary.total)}</td></tr>
        </tbody>
      </table> : <p className="mt-3 rounded-lg bg-[#fff8e1] p-3 text-sm leading-6 text-[#5c4300]">The course fee, GST and any compulsory charges will be shown here before payment opens. No payment can be made until then.</p>}
      {summary.ready && <p className="mt-2 text-xs leading-5 text-[#59454e]">Includes every compulsory charge. No other fees are added at payment.</p>}
    </section>

    <section aria-labelledby="refund-heading">
      <h3 id="refund-heading" className="text-sm font-semibold text-[#40323a]">Refund conditions</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-5 text-[#171717]">
        <li>Full refund if you cancel within 48 hours of payment, before the batch starts and before substantial course material is accessed.</li>
        <li>Full refund if WAARR cancels the programme and you do not accept an alternative batch; duplicate payments are always refunded.</li>
        <li>After the batch starts or material is accessed, fees are normally non-refundable, except for deficient or misdescribed service or as required by law.</li>
        <li>No refund for absence, voluntary discontinuation or not achieving the desired result.</li>
        <li>Approved refunds go to the original payment method within 7–10 working days.</li>
      </ul>
      <p className="mt-3 text-xs leading-5"><Link href={policies.refund.href} target="_blank" className={link}>Full {policies.refund.title}</Link></p>
    </section>

    <p className="border-t border-[#e9e1e4] pt-4 text-xs leading-6 text-[#59454e]">
      <Link href={policies.terms.href} target="_blank" className={link}>Terms</Link> · <Link href={policies.privacy.href} target="_blank" className={link}>Privacy</Link> · <Link href={policies.payment.href} target="_blank" className={link}>Payment</Link>
    </p>
  </aside>;
}
