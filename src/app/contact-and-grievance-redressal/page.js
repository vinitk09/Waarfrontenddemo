import Link from "next/link";
import PolicyPage, { Fill, Section } from "@/components/legal/PolicyPage";
import { company, correspondenceAddress, customerCare, grievanceOfficer } from "@/data/legal";
import { policies } from "@/lib/policies";

export const metadata = {
  title: "Contact and Grievance Redressal | WAARR",
  description: "How to contact WAARR customer care and the Grievance Officer, what to include in a complaint, and response timelines.",
};

const sections = [
  ["customer-care", "Customer care"],
  ["grievance-officer", "Grievance Officer"],
  ["how-to", "How to raise a grievance"],
  ["timelines", "Response timelines"],
  ["escalation", "If you are not satisfied"],
];

export default function GrievancePage() {
  return <PolicyPage current={policies.grievance.href} title="Contact and Grievance Redressal" sections={sections}
    summary={`How to reach ${company.legalName} for questions, complaints about a programme or payment, and requests about your personal data.`}>

    <Section id="customer-care" title="1. Customer care">
      <p>For admissions, batch, fee, payment, refund or learner-portal questions, contact customer care first:</p>
      <ul>
        <li>Email: <Fill value={customerCare.email} label="customer-care email" type="email" /></li>
        <li>Phone: <Fill value={customerCare.phone} label="customer-care phone" type="phone" /></li>
        <li>Hours: <Fill value={customerCare.hours} label="working hours" /></li>
        <li>Correspondence address: {company.legalName}, <Fill value={correspondenceAddress()} label="correspondence address" /></li>
      </ul>
      <p>You can also send an enquiry through our <Link href="/contact" className="font-medium text-[#780c24] underline underline-offset-2">contact form</Link>.</p>
    </Section>

    <Section id="grievance-officer" title="2. Grievance Officer">
      <p>If your issue is not resolved by customer care, or your complaint concerns your personal data, contact our Grievance Officer:</p>
      <ul>
        <li>Name: <Fill value={grievanceOfficer.name} label="Grievance Officer name" /></li>
        <li>Designation: {grievanceOfficer.designation}</li>
        <li>Email: <Fill value={grievanceOfficer.email} label="Grievance Officer email" type="email" /></li>
        <li>Phone: <Fill value={grievanceOfficer.phone} label="Grievance Officer phone" type="phone" /></li>
        <li>Hours: <Fill value={grievanceOfficer.hours ?? customerCare.hours} label="working hours" /></li>
        <li>Address: {company.legalName}, <Fill value={correspondenceAddress()} label="correspondence address" /></li>
      </ul>
    </Section>

    <Section id="how-to" title="3. How to raise a grievance">
      <p>Please write from your registered email address (or call and follow up in writing) and include:</p>
      <ul>
        <li>your name, registered email and phone number (and the participant’s name, if you are a parent or guardian);</li>
        <li>the programme and batch, and the order or transaction ID if the issue concerns a payment;</li>
        <li>a clear description of the issue, the dates involved and the resolution you are seeking; and</li>
        <li>any supporting screenshots or documents.</li>
      </ul>
      <p>Please do not send card numbers, OTPs, PINs or passwords.</p>
    </Section>

    <Section id="timelines" title="4. Response timelines">
      <ul>
        <li>We acknowledge every grievance <strong>within 48 hours</strong> of receipt, with a reference number.</li>
        <li>We aim to resolve grievances <strong>within one month</strong> of receipt and will keep you informed if we need more information.</li>
        <li>Requests about personal data (access, correction, deletion or withdrawal of consent) are handled as set out in our <Link href={policies.privacy.href} className="font-medium text-[#780c24] underline underline-offset-2">{policies.privacy.title}</Link>.</li>
      </ul>
    </Section>

    <Section id="escalation" title="5. If you are not satisfied">
      <p>If you are not satisfied with our resolution, you may:</p>
      <ul>
        <li>contact the National Consumer Helpline on <a href="tel:1915" className="font-medium text-[#780c24] underline underline-offset-2">1915</a> or at <a href="https://consumerhelpline.gov.in" rel="noopener noreferrer" target="_blank" className="font-medium text-[#780c24] underline underline-offset-2">consumerhelpline.gov.in</a>;</li>
        <li>file a complaint before the appropriate Consumer Disputes Redressal Commission, including online through <a href="https://e-jagriti.gov.in" rel="noopener noreferrer" target="_blank" className="font-medium text-[#780c24] underline underline-offset-2">e-jagriti.gov.in</a>; or</li>
        <li>for personal-data complaints, approach the Data Protection Board of India after first raising the grievance with us.</li>
      </ul>
    </Section>
  </PolicyPage>;
}
