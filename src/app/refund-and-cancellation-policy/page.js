import PolicyPage, { Fill, PolicyLink, Section } from "@/components/legal/PolicyPage";
import { company, customerCare, grievanceOfficer } from "@/data/legal";
import { policies } from "@/lib/policies";

export const metadata = {
  title: "Refund and Cancellation Policy | WAARR",
  description: "When WAARR programme fees are refundable, how to cancel or reschedule, and how long approved refunds take.",
};

const sections = [
  ["summary", "At a glance"],
  ["waarr-cancels", "If WAARR cancels a programme"],
  ["learner-cancels", "If you cancel"],
  ["after-start", "After the batch starts"],
  ["exceptions", "Duplicate payment and deficient service"],
  ["not-refundable", "When fees are not refunded"],
  ["rescheduling", "Rescheduling one-to-one sessions"],
  ["how-to", "How to request a refund"],
  ["processing", "Refund processing time"],
  ["rights", "Your statutory rights"],
];

export default function RefundPolicyPage() {
  return <PolicyPage current={policies.refund.href} title="Refund and Cancellation Policy" sections={sections}
    summary={`This policy explains when fees paid to ${company.legalName} for ${company.brandName} programmes are refundable, how to cancel, and how refunds are processed. It forms part of our Terms & Conditions.`}>

    <Section id="summary" title="1. At a glance">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead><tr className="border-b border-[#e3d5db] text-[#40323a]"><th scope="col" className="py-3 pr-4 font-semibold">Situation</th><th scope="col" className="py-3 font-semibold">Refund</th></tr></thead>
          <tbody className="[&_td]:py-3 [&_td]:pr-4 [&_td]:align-top [&_tr]:border-b [&_tr]:border-[#f0e8eb]">
            <tr><td>WAARR cancels the programme and you do not accept an alternative batch</td><td>100% of fees paid</td></tr>
            <tr><td>You cancel within 48 hours of payment, before the batch starts and before substantial digital material is accessed</td><td>100% of fees paid</td></tr>
            <tr><td>Duplicate payment for the same enrolment</td><td>100% of the duplicate amount</td></tr>
            <tr><td>Service was deficient or not as described</td><td>Full or proportionate refund, depending on the deficiency</td></tr>
            <tr><td>Cancellation after the batch starts or after substantial content access</td><td>Normally not refundable</td></tr>
            <tr><td>Absence, voluntary discontinuation or not achieving the desired result</td><td>Not refundable</td></tr>
          </tbody>
        </table>
      </div>
    </Section>

    <Section id="waarr-cancels" title="2. If WAARR cancels a programme">
      <p>If we cancel a programme or batch before it starts, or cannot continue it after it starts, we will offer you a place in an alternative batch. If you do not accept the alternative, we will refund <strong>100% of the fees paid</strong>, including GST and any other charges collected. If we cancel after part of the programme has been delivered, we will refund the fees for the undelivered part unless you accept the alternative.</p>
      <p>A material change made by us to the start date, duration or delivery mode of a batch (for example, moving an in-person programme online) is treated the same way.</p>
    </Section>

    <Section id="learner-cancels" title="3. If you cancel">
      <p>You are eligible for a <strong>full refund</strong> if all of the following apply:</p>
      <ol>
        <li>you request cancellation within <strong>48 hours of making the payment</strong>;</li>
        <li>the batch has <strong>not started</strong>; and</li>
        <li>you have <strong>not accessed substantial digital material</strong> for the programme. “Substantial digital material” means downloading any study material, attempting any test in the programme’s test series, or viewing more than 10% of the programme’s recorded lessons.</li>
      </ol>
    </Section>

    <Section id="after-start" title="4. After the batch starts or content is accessed">
      <p>After the batch has started, or after you have accessed substantial digital material, fees are <strong>normally non-refundable</strong>, because a place in the batch has been reserved for you and the material cannot be returned. This is subject to the exceptions in section 5 and to any other rights you have under applicable law.</p>
    </Section>

    <Section id="exceptions" title="5. Duplicate payment and deficient service">
      <ul>
        <li><strong>Duplicate payment:</strong> if you are charged more than once for the same enrolment, the extra amount is refunded in full, whenever it is reported.</li>
        <li><strong>Deficient or misdescribed service:</strong> if the programme delivered is materially different from what was described at checkout, or a substantial part of it is not delivered, you may ask for a full or proportionate refund. We will review the complaint fairly and tell you our decision and reasons in writing.</li>
        <li><strong>Other legal rights:</strong> nothing in this policy limits any refund or remedy available to you under the Consumer Protection Act, 2019 or other applicable law.</li>
      </ul>
    </Section>

    <Section id="not-refundable" title="6. When fees are not refunded">
      <p>No refund is given merely because a candidate:</p>
      <ul>
        <li>remains absent from classes, sessions or tests;</li>
        <li>discontinues the programme voluntarily after the conditions in section 3 have lapsed;</li>
        <li>does not achieve the desired written-examination result, SSB or AFSB recommendation, medical fitness or final selection; or</li>
        <li>is found ineligible for an examination or entry under the official notification.</li>
      </ul>
      <p>Access suspended for a serious breach of our Terms & Conditions (such as sharing course material or misconduct) is not refundable, subject to applicable law.</p>
    </Section>

    <Section id="rescheduling" title="7. Rescheduling one-to-one sessions and assessments">
      <ul>
        <li>A one-to-one session, mentoring call, mock interview or individual assessment may be <strong>rescheduled once</strong>, if you give at least <strong>48 hours’ notice</strong> before the scheduled start.</li>
        <li>If you give less than 48 hours’ notice, ask to reschedule a second time, or do not attend, the session is treated as delivered. We may make an exception for a documented medical or family emergency.</li>
        <li>If WAARR cancels or reschedules a one-to-one session, we will offer a new slot at no extra cost; if no suitable slot can be agreed, the fee for that session is refunded.</li>
      </ul>
    </Section>

    <Section id="how-to" title="8. How to request a cancellation or refund">
      <p>Email <Fill value={customerCare.email} label="customer-care email" type="email" /> (or the Grievance Officer at <Fill value={grievanceOfficer.email} label="Grievance Officer email" type="email" />) from your registered email address, with:</p>
      <ul>
        <li>the participant’s name and registered phone number;</li>
        <li>the programme and batch;</li>
        <li>the order or transaction ID and payment date; and</li>
        <li>the reason for your request.</li>
      </ul>
      <p>We will acknowledge your request within 48 hours and tell you our decision within 7 working days. A parent or guardian may make the request for a participant below 18.</p>
    </Section>

    <Section id="processing" title="9. Refund processing time">
      <p>Approved refunds are processed within <strong>7–10 working days</strong> of approval, <strong>to the original payment method</strong> (the same card, UPI account or bank account used to pay). We cannot refund to a different account or in cash. After we initiate the refund, the time it takes to show in your account depends on your bank or card issuer. Bank and gateway charges are not deducted from refunds that are due because of our cancellation, a duplicate payment or a deficient service.</p>
      <p>See the <PolicyLink policy={policies.payment} /> for failed and pending transactions.</p>
    </Section>

    <Section id="rights" title="10. Your statutory rights">
      <p>This policy does not affect your rights as a consumer under Indian law. If you are not satisfied with a decision on your refund request, you may raise a grievance as described on the <PolicyLink policy={policies.grievance} /> page.</p>
    </Section>
  </PolicyPage>;
}
