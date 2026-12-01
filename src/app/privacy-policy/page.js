import PolicyPage, { Fill, PolicyLink, Section } from "@/components/legal/PolicyPage";
import { company, correspondenceAddress, customerCare, grievanceOfficer, paymentDetails } from "@/data/legal";
import { policies } from "@/lib/policies";

export const metadata = {
  title: "Privacy Policy | WAARR",
  description: `How ${company.legalName} collects, uses, protects and deletes personal data of learners, parents and enquirers.`,
};

const sections = [
  ["who-we-are", "Who we are"],
  ["data-we-collect", "Data we collect"],
  ["purposes", "Why we use your data"],
  ["consent", "Consent and withdrawal"],
  ["minors", "Participants below 18 years"],
  ["cookies", "Cookies, hosting and analytics"],
  ["sharing", "Authorised service providers"],
  ["payments", "Payment information"],
  ["testimonials", "Results and testimonials"],
  ["security", "Data security"],
  ["retention", "Retention and deletion"],
  ["rights", "Your rights"],
  ["changes", "Changes to this policy"],
  ["contact", "Grievances and data requests"],
];

export default function PrivacyPolicyPage() {
  return <PolicyPage current={policies.privacy.href} title="Privacy Policy" sections={sections}
    summary={`This policy explains what personal data ${company.legalName} collects through the ${company.brandName} website, learning portal and programmes, why we collect it, who we share it with, how long we keep it and how you can exercise your rights.`}>

    <Section id="who-we-are" title="1. Who we are">
      <p>The website <strong>{company.website}</strong> and the {company.brandName} programmes are operated by <strong>{company.legalName}</strong> (“WAARR”, “we”, “us”), a company incorporated in India, CIN <Fill value={company.cin} label="CIN" />, with its registered office at <Fill value={company.registeredAddress} label="registered office address" />.</p>
      <p>WAARR decides why and how your personal data is processed and is responsible for it as the “Data Fiduciary” under the Digital Personal Data Protection Act, 2023. We also follow the Information Technology Act, 2000 and the rules made under these laws, as applicable.</p>
      <p>This policy applies to visitors, people who send enquiries, learners, and the parents or guardians of learners below 18 years.</p>
    </Section>

    <Section id="data-we-collect" title="2. Data we collect">
      <p>We collect only the data needed for the purposes in section 3:</p>
      <ul>
        <li><strong>Identity and age:</strong> full name, date of birth or age.</li>
        <li><strong>Contact details:</strong> email address and phone number; for learners below 18, the parent or guardian’s name, relationship, email and phone number.</li>
        <li><strong>Location:</strong> city or location you enter on a form. We do not collect precise device location.</li>
        <li><strong>Account data:</strong> your login email and password. Passwords are stored only in salted, hashed form; we cannot read them.</li>
        <li><strong>Course records:</strong> programmes and batches you register for, enrolment and access dates, lessons completed, test attempts and scores, attendance, mentor feedback and course communications.</li>
        <li><strong>Payment reference:</strong> order and transaction IDs, amount, date, payment status and invoice details returned by our payment gateway. See section 8 — we do not receive or store card, UPI or net-banking credentials.</li>
        <li><strong>Enquiries and correspondence:</strong> details you write in enquiry forms, emails, calls or messages to us.</li>
        <li><strong>Technical data:</strong> IP address, browser and device type, pages requested and timestamps, recorded in server logs for security and troubleshooting.</li>
      </ul>
      <p>Please do not send us medical records, identity documents or other sensitive information unless we specifically ask for it for a stated purpose.</p>
    </Section>

    <Section id="purposes" title="3. Why we use your data">
      <ul>
        <li>To respond to enquiries and share batch dates, fees and programme details you ask for.</li>
        <li>To create and secure your learner account and verify who you are when you sign in.</li>
        <li>To register you for a programme, process payments, issue invoices and receipts, and handle refunds.</li>
        <li>To deliver classes, study material, tests, mentoring, timetables and progress tracking.</li>
        <li>To confirm parent or guardian consent for learners below 18 years.</li>
        <li>To send service messages about your enrolment, schedule changes, payments and account security.</li>
        <li>To answer complaints and grievances, prevent fraud and misuse, and keep our services secure.</li>
        <li>To meet legal, tax and accounting obligations and respond to lawful requests from authorities.</li>
      </ul>
      <p>We will not use your data for any unrelated purpose without telling you and, where the law requires, asking for your consent. We do not sell personal data.</p>
    </Section>

    <Section id="consent" title="4. Consent and withdrawal">
      <p>We process your personal data on the basis of the consent you give on our forms, or for legitimate uses permitted by law (for example, keeping tax records). Consent boxes on our website are never pre-ticked; you must tick them yourself.</p>
      <p>You may withdraw consent at any time by writing to the Grievance Officer (section 14). Withdrawal does not affect processing already carried out. If you withdraw consent needed to deliver a programme, we may be unable to continue providing it; any refund is governed by the <PolicyLink policy={policies.refund} />.</p>
    </Section>

    <Section id="minors" title="5. Participants below 18 years">
      <p>If a participant is below 18 years of age, a parent or lawful guardian must give consent before the participant creates an account, registers for a programme or makes a payment. Our forms ask for the participant’s date of birth and, for a participant below 18, collect the parent or guardian’s details and a separate consent declaration from them.</p>
      <p>We may contact the parent or guardian to verify their consent. We do not carry out tracking, behavioural monitoring or targeted advertising directed at participants below 18. A parent or guardian may exercise the rights in section 12 on the participant’s behalf.</p>
    </Section>

    <Section id="cookies" title="6. Cookies, hosting and analytics">
      <p><strong>Cookies.</strong> We use essential cookies only. When you sign in, a secure, HTTP-only session cookie keeps you signed in for up to 8 hours. It contains a random token, not your personal details. Blocking it prevents sign-in but not browsing of public pages.</p>
      <p><strong>Analytics.</strong> We do not currently use analytics or advertising cookies. If we introduce an analytics service, we will update this policy before doing so and ask for consent where the law requires it.</p>
      <p><strong>Hosting.</strong> The website and learner data are hosted with a third-party hosting provider that stores data on our behalf under contract and does not use it for its own purposes.</p>
      <p><strong>Embedded videos.</strong> Some pages may show videos from third-party platforms such as YouTube. These are loaded in privacy-enhanced mode where available; the platform’s own privacy policy applies when you play a video.</p>
    </Section>

    <Section id="sharing" title="7. Authorised service providers">
      <p>We share personal data only with service providers who need it to perform a service for us, under contracts that require them to protect it and use it only on our instructions:</p>
      <ul>
        <li>website and database hosting providers;</li>
        <li>our payment gateway, <Fill value={paymentDetails.gateway} label="payment gateway name" />, and banks involved in processing your payment or refund;</li>
        <li>email, SMS, WhatsApp and video-class providers used to send service messages or deliver classes;</li>
        <li>faculty, mentors and assessors engaged by WAARR, limited to the learners they teach;</li>
        <li>professional advisers such as auditors and lawyers, under a duty of confidentiality.</li>
      </ul>
      <p>We may also disclose data where required by law, court order or a lawful request from a government authority. Some service providers may store data outside India; any such transfer will comply with Indian law.</p>
    </Section>

    <Section id="payments" title="8. Payment information">
      <p><strong>WAARR does not collect or store your debit or credit card number, CVV, card expiry date, UPI PIN, net-banking password or OTP.</strong> These details are entered directly on the secure pages of our payment gateway, which processes them under applicable Reserve Bank of India and card-network security standards.</p>
      <p>We receive only the payment reference (order and transaction ID, amount, date, payment mode and status) needed to confirm your enrolment, issue an invoice and process refunds. WAARR staff will never ask you for an OTP, PIN or password. See the <PolicyLink policy={policies.payment} />.</p>
    </Section>

    <Section id="testimonials" title="9. Results and testimonials">
      <p>We publish a learner’s name, photograph, result, testimonial or video only after the learner has given separate written consent after the result or selection was declared (and, for learners below 18, their parent or guardian has also consented). Consent can be withdrawn at any time, after which we will remove the testimonial from our website.</p>
    </Section>

    <Section id="security" title="10. Data security">
      <p>We use reasonable security safeguards, including encrypted HTTPS connections, hashed passwords, access restricted to authorised staff, private server storage that is not publicly reachable, and server-side checks before any course content or record is shown.</p>
      <p>No system is completely secure. If a personal data breach affects you, we will notify you and the authorities as required by law.</p>
    </Section>

    <Section id="retention" title="11. Retention and deletion">
      <ul>
        <li><strong>Enquiries</strong> that do not lead to enrolment: up to 12 months after our last contact.</li>
        <li><strong>Learner accounts and course records:</strong> while your account is active and for up to 3 years after your last programme access ends, so that we can answer questions, issue duplicate certificates or records and handle disputes.</li>
        <li><strong>Payment, invoice and refund records:</strong> for the period required by tax and accounting laws, even if you ask us to delete your account.</li>
        <li><strong>Testimonials:</strong> until you withdraw consent.</li>
        <li><strong>Server logs:</strong> up to 180 days, unless needed to investigate a security incident.</li>
      </ul>
      <p>When the retention period ends, or when you withdraw consent and no legal obligation requires us to keep the data, we delete it or irreversibly anonymise it.</p>
    </Section>

    <Section id="rights" title="12. Your rights">
      <p>Subject to applicable law, you have the right to:</p>
      <ul>
        <li><strong>Access</strong> a summary of the personal data we hold about you and how we use it, and the identities of those we have shared it with;</li>
        <li><strong>Correct, complete or update</strong> inaccurate or incomplete data;</li>
        <li><strong>Withdraw consent</strong> at any time;</li>
        <li><strong>Seek deletion</strong> of data that is no longer needed for its purpose or that we are not legally required to keep;</li>
        <li><strong>Nominate</strong> another person to exercise your rights in the event of death or incapacity;</li>
        <li><strong>Raise a grievance</strong> with us and, if not satisfied with our response, approach the Data Protection Board of India.</li>
      </ul>
      <p>Send your request to the Grievance Officer from the email or phone number registered with us. We may need to verify your identity before acting on it. We aim to respond within 30 days.</p>
    </Section>

    <Section id="changes" title="13. Changes to this policy">
      <p>We may update this policy to reflect changes to our services or the law. The “last updated” date at the top shows the latest version. If a change materially affects how we use data you have already given us, we will inform you by email or on the learner portal and, where required, ask for fresh consent.</p>
    </Section>

    <Section id="contact" title="14. Grievances and data requests">
      <p>For any question, request or complaint about your personal data, contact our Grievance Officer:</p>
      <ul>
        <li>Name: <Fill value={grievanceOfficer.name} label="Grievance Officer name" />, {grievanceOfficer.designation}</li>
        <li>Email: <Fill value={grievanceOfficer.email} label="Grievance Officer email" type="email" /></li>
        <li>Phone: <Fill value={grievanceOfficer.phone} label="Grievance Officer phone" type="phone" /></li>
        <li>Address: {company.legalName}, <Fill value={correspondenceAddress()} label="correspondence address" /></li>
        <li>Customer care: <Fill value={customerCare.email} label="customer-care email" type="email" /> · <Fill value={customerCare.phone} label="customer-care phone" type="phone" /></li>
      </ul>
      <p>See <PolicyLink policy={policies.grievance} /> for timelines and escalation.</p>
    </Section>
  </PolicyPage>;
}
