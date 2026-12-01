import PolicyPage, { Fill, PolicyLink, Section } from "@/components/legal/PolicyPage";
import { company, customerCare, paymentDetails } from "@/data/legal";
import { policies } from "@/lib/policies";

export const metadata = {
  title: "Payment Policy | WAARR",
  description: "How fees, GST and charges are shown, accepted payment modes, invoices, and what to do about failed, pending or duplicate payments to WAARR.",
};

const sections = [
  ["pricing", "Fees, GST and charges"],
  ["modes", "Payment modes and gateway"],
  ["confirmation", "Confirmation, invoice and receipt"],
  ["failed", "Failed transactions"],
  ["pending", "Pending transactions"],
  ["duplicate", "Duplicate payments"],
  ["refunds", "Refunds"],
  ["security", "Payment security"],
  ["support", "Payment support"],
];

export default function PaymentPolicyPage() {
  const modes = paymentDetails.modes?.length ? paymentDetails.modes.join(", ") : null;
  return <PolicyPage current={policies.payment.href} title="Payment Policy" sections={sections}
    summary={`This policy explains how fees for ${company.brandName} programmes are shown and paid, how you receive your invoice, and what happens if a payment fails, is pending or is made twice.`}>

    <Section id="pricing" title="1. Fees, GST and compulsory charges">
      <ul>
        <li>Before you pay, the checkout page shows the <strong>programme fee, GST at the applicable rate, every other compulsory charge, and the total amount payable</strong>, together with the batch details and refund conditions.</li>
        <li>There are no hidden charges. We will not add any compulsory charge that was not shown before checkout.</li>
        <li>All amounts are in Indian Rupees (INR). Fees are payable in full at checkout unless an instalment plan is clearly offered for that batch.</li>
        <li>Optional items (for example, printed material or travel to an outdoor activity), if any, are shown separately and charged only if you choose them.</li>
        <li>Any discount or scholarship must be applied before payment; it cannot be applied retrospectively.</li>
      </ul>
    </Section>

    <Section id="modes" title="2. Accepted payment modes and payment gateway">
      <p>Online payments are processed by our payment gateway, <strong><Fill value={paymentDetails.gateway} label="payment gateway name" /></strong>. Accepted modes: <Fill value={modes} label="accepted payment modes" />. Availability of a particular mode may depend on your bank.</p>
      <p>If we accept a bank transfer, it must be made only to a current account in the name of <strong>{company.legalName}</strong>, with details confirmed in writing by our official email address. <strong>Never pay into a personal bank account or UPI ID</strong>, and contact customer care if anyone asks you to.</p>
    </Section>

    <Section id="confirmation" title="3. Payment confirmation, invoice and receipt">
      <ul>
        <li>After a successful payment, a confirmation is shown on screen and your enrolment appears under <strong>My purchases</strong> in the learner portal.</li>
        <li>We send a payment confirmation to your registered email address, and where enabled, by SMS or WhatsApp.</li>
        <li>A GST tax invoice / receipt showing the fee, GST and total, along with our GSTIN <Fill value={company.gstin} label="GSTIN" />, is issued to your registered email within 2 working days. If you need the invoice in a business name with its GSTIN, tell us before paying.</li>
        <li>Your course is unlocked only after the payment is verified with the gateway. A screenshot of a payment is not treated as proof of payment until verified.</li>
      </ul>
    </Section>

    <Section id="failed" title="4. Failed transactions">
      <p>If a payment fails but money has been debited from your account, the amount is normally reversed automatically to the same account by your bank or the payment gateway within 5–7 working days. You do not need to apply for a refund. If it is not reversed within that period, contact customer care with the transaction ID and we will follow up with the gateway.</p>
    </Section>

    <Section id="pending" title="5. Pending transactions">
      <p>Sometimes a payment shows as “pending” or “processing” because of a delay at the bank. <strong>Do not pay again immediately.</strong> We reconcile pending payments with the gateway, usually within 48 hours. If the payment succeeds, your enrolment is confirmed; if it fails, any amount debited is reversed as in section 4.</p>
    </Section>

    <Section id="duplicate" title="6. Duplicate payments">
      <p>If you are charged more than once for the same enrolment, the extra amount will be refunded in full, without deductions, to the original payment method within 7–10 working days of verification. Contact customer care with both transaction IDs to speed this up.</p>
    </Section>

    <Section id="refunds" title="7. Refunds">
      <p>All approved refunds are made <strong>to the original payment method only</strong>. Eligibility, cancellation and timelines are explained in the <PolicyLink policy={policies.refund} />.</p>
    </Section>

    <Section id="security" title="8. Payment security">
      <ul>
        <li>Card, UPI and net-banking details are entered only on the payment gateway’s secure pages and are processed under applicable Reserve Bank of India and card-network security standards.</li>
        <li><strong>WAARR does not see or store your card number, CVV, expiry date, UPI PIN, net-banking password or OTP.</strong></li>
        <li>Our website uses encrypted HTTPS connections.</li>
        <li>WAARR staff will never ask for your OTP, PIN, CVV or password by phone, email or message. Do not share these with anyone.</li>
      </ul>
    </Section>

    <Section id="support" title="9. Payment support">
      <p>For any payment question, contact customer care with your order or transaction ID:</p>
      <ul>
        <li>Email: <Fill value={customerCare.email} label="customer-care email" type="email" /></li>
        <li>Phone: <Fill value={customerCare.phone} label="customer-care phone" type="phone" /></li>
        <li>Hours: <Fill value={customerCare.hours} label="working hours" /></li>
      </ul>
      <p>Unresolved complaints can be escalated as described on the <PolicyLink policy={policies.grievance} /> page.</p>
    </Section>
  </PolicyPage>;
}
