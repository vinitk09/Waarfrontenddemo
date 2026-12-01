import PolicyPage, { Fill, PolicyLink, Section } from "@/components/legal/PolicyPage";
import { company, jurisdiction } from "@/data/legal";
import { policies } from "@/lib/policies";

export const metadata = {
  title: "Terms & Conditions | WAARR",
  description: "Terms for using the WAARR website, learner portal and defence-preparation programmes, including eligibility, course access, conduct and disclaimers.",
};

const sections = [
  ["about", "About these terms"],
  ["independent", "Independent preparation provider"],
  ["eligibility", "Eligibility and registration"],
  ["account", "Account security"],
  ["programmes", "Duration, access and delivery"],
  ["schedule", "Schedule and faculty changes"],
  ["fees", "Fees, payments and refunds"],
  ["ip", "Intellectual property"],
  ["conduct", "Code of conduct"],
  ["medical", "Physical training and medical disclaimer"],
  ["no-guarantee", "No guarantee of selection"],
  ["liability", "Limitation of liability"],
  ["termination", "Suspension and termination"],
  ["changes", "Changes to these terms"],
  ["grievance", "Grievance redressal"],
  ["law", "Governing law and jurisdiction"],
];

export default function TermsPage() {
  return <PolicyPage current={policies.terms.href} title="Terms & Conditions" sections={sections}
    summary={`These terms apply when you use the ${company.brandName} website or learner portal, or register for any WAARR programme. Please read them with our Privacy, Refund and Cancellation, and Payment policies before you create an account or pay.`}>

    <Section id="about" title="1. About these terms">
      <p>The website, learner portal and programmes are provided by <strong>{company.legalName}</strong> (“WAARR”, “we”, “us”). “You” means the person using the website or registering for a programme. If the participant is below 18 years, “you” also includes the parent or lawful guardian who accepts these terms on the participant’s behalf.</p>
      <p>By creating an account, registering or paying for a programme, you agree to these terms, the <PolicyLink policy={policies.privacy} />, the <PolicyLink policy={policies.refund} /> and the <PolicyLink policy={policies.payment} />. Programme-specific details shown at checkout (batch, fee, duration, access period and delivery mode) form part of your agreement.</p>
    </Section>

    <Section id="independent" title="2. Independent preparation provider">
      <p><strong>WAARR is an independent coaching and preparation provider.</strong> We are not affiliated with, endorsed by or acting on behalf of the Union Public Service Commission (UPSC), any Services Selection Board (SSB) or Air Force Selection Board (AFSB), the Ministry of Defence, the Indian Army, Indian Navy, Indian Air Force or any other government body.</p>
      <p>Names of examinations, entries and selection boards are used only to describe what our programmes prepare for. Faculty who have previously served in the Armed Forces or as assessors teach in their personal capacity and do not represent any Service or selection board.</p>
      <p>Official notifications, eligibility criteria, syllabi, examination dates and results are published only by the relevant authorities. Always rely on the official notification.</p>
    </Section>

    <Section id="eligibility" title="3. Eligibility and registration">
      <ul>
        <li>Each programme page describes who it is designed for. Enrolling in a programme does not make you eligible for any examination or entry. You are responsible for checking your own eligibility (age, education, nationality, marital status, physical and medical standards and other conditions) against the official notification.</li>
        <li>Some programmes, such as ACC and in-service guidance, are open only to the persons described on the programme page.</li>
        <li>You must provide accurate, complete and current information when registering and keep it updated. We may cancel a registration made with false information.</li>
        <li>A participant below 18 years may register only with the consent of a parent or lawful guardian, who must complete the guardian consent section and accept these terms on the participant’s behalf.</li>
        <li>A registration is confirmed only after payment is received and we confirm the enrolment.</li>
      </ul>
    </Section>

    <Section id="account" title="4. Account security">
      <ul>
        <li>Your account is personal to you. Do not share your login, password or course access with anyone, and do not let others attend sessions in your place.</li>
        <li>Keep your password confidential and use a strong password that you do not use elsewhere.</li>
        <li>Tell us immediately at customer care if you suspect unauthorised use of your account. You are responsible for activity on your account until you inform us.</li>
        <li>We may suspend access if we detect shared logins, simultaneous use from unusual locations or other misuse.</li>
      </ul>
    </Section>

    <Section id="programmes" title="5. Course duration, access period and delivery mode">
      <ul>
        <li><strong>Duration</strong> is the period over which classes or sessions in the batch are scheduled, as shown at checkout.</li>
        <li><strong>Access period</strong> is the period during which you can use the learner portal, recordings, study material and tests for that programme. It starts on the date stated at checkout (usually the batch start date or the date of enrolment) and ends on the stated end date. Access is not extended for sessions you miss, except where we cancel or reschedule them.</li>
        <li><strong>Delivery mode</strong> may be live online classes, recorded lessons, in-person sessions at a WAARR or partner venue, or a combination, as shown for the batch. Live sessions require a stable internet connection and a suitable device, which you must arrange.</li>
        <li>Recordings, where offered, are provided as a learning aid and may not be available for every session.</li>
      </ul>
    </Section>

    <Section id="schedule" title="6. Schedule and faculty changes">
      <p>We plan batches carefully, but may need to change dates, timings, venues or faculty because of faculty availability, official examination schedule changes, weather, safety concerns or events beyond our control.</p>
      <ul>
        <li>We will inform you of changes through the learner portal, email, SMS or WhatsApp, with as much notice as reasonably possible.</li>
        <li>A cancelled session will be rescheduled or replaced with an equivalent session or recording.</li>
        <li>If we cancel a programme or materially change its start date, duration or delivery mode, you may choose an alternative batch or a refund as set out in the <PolicyLink policy={policies.refund} />.</li>
      </ul>
    </Section>

    <Section id="fees" title="7. Fees, payments and refunds">
      <p>The complete fee, applicable GST and every compulsory charge are shown before checkout. Payment terms are in the <PolicyLink policy={policies.payment} /> and refund and cancellation terms in the <PolicyLink policy={policies.refund} />. Nothing in these terms limits any refund or remedy available to you under applicable consumer-protection law.</p>
    </Section>

    <Section id="ip" title="8. Intellectual property">
      <p>All lectures, recordings, notes, study material, question banks, tests, answer explanations, worksheets, videos, logos and website content are owned by or licensed to WAARR and are protected by copyright and other laws.</p>
      <p>You receive a limited, personal, non-transferable and non-commercial licence to use them during your access period for your own preparation. You must not:</p>
      <ul>
        <li>record, screen-capture, download (other than through a download option we provide), copy or reproduce live or recorded sessions;</li>
        <li>share, upload, sell, rent or distribute any material, including on Telegram, WhatsApp, YouTube, social media, file-sharing sites or to other coaching providers;</li>
        <li>remove copyright or ownership notices, or use material to create competing courses or products;</li>
        <li>use automated tools to scrape or bulk-download content from the website or portal.</li>
      </ul>
      <p>Breach of this clause may lead to immediate suspension without refund and legal action for infringement.</p>
    </Section>

    <Section id="conduct" title="9. Code of conduct">
      <p>We expect all participants to show the discipline, integrity and respect expected of a future officer. You must:</p>
      <ul>
        <li>treat faculty, staff and fellow participants with courtesy; harassment, bullying, discrimination, abusive language and threats are not tolerated, online or in person;</li>
        <li>not disrupt classes, share inappropriate content, or join sessions under another person’s identity;</li>
        <li>attempt tests and assessments honestly, without unfair means;</li>
        <li>follow venue rules, safety instructions and the directions of instructors during physical and outdoor activities;</li>
        <li>not attend under the influence of alcohol or drugs, or bring prohibited items to any venue.</li>
      </ul>
      <p>We may issue a warning, remove a participant from a session, or suspend or terminate access for serious or repeated breaches. Where a participant below 18 is involved, we will inform the parent or guardian.</p>
    </Section>

    <Section id="medical" title="10. Physical-training and medical disclaimer">
      <ul>
        <li>Some programmes include physical training, endurance running, obstacle and outdoor tasks and group activities. These carry an inherent risk of injury.</li>
        <li>Before taking part, you confirm that you are medically fit for strenuous physical activity. You should consult a qualified doctor if you have any medical condition, injury, or doubt about your fitness, and you must tell the instructor in writing about any relevant condition before the first session.</li>
        <li>Follow the instructor’s directions, warm up properly, use appropriate footwear and clothing, stay hydrated, and stop immediately and inform the instructor if you feel pain, dizziness, breathlessness or discomfort.</li>
        <li>Our trainers provide general fitness training, not medical advice, diagnosis or treatment. Information about Armed Forces medical standards is general guidance only; medical fitness for any entry is decided solely by the Service medical boards.</li>
        <li>Participation is voluntary. To the extent permitted by law, WAARR is not liable for injury or illness arising from your participation, except where caused by our negligence or that of our staff.</li>
      </ul>
    </Section>

    <Section id="no-guarantee" title="11. No guarantee of selection">
      <p>Selection depends on your own performance, eligibility, medical fitness, the number of vacancies and decisions made solely by UPSC, the selection boards and the Services. Therefore <strong>WAARR does not guarantee, and nothing we say or publish should be read as guaranteeing</strong>:</p>
      <ul>
        <li>success in any written examination or a particular score or rank;</li>
        <li>an SSB or AFSB recommendation;</li>
        <li>medical fitness at any medical board;</li>
        <li>a place in a merit list, final selection, or joining instructions.</li>
      </ul>
      <p>Past results and testimonials published by us describe individual outcomes and are not a promise of similar results.</p>
    </Section>

    <Section id="liability" title="12. Limitation of liability">
      <p>To the extent permitted by law, WAARR is not liable for indirect or consequential loss, or for loss caused by events beyond our reasonable control (including internet or power outages, platform failures, natural events or government orders). Our total liability for any claim relating to a programme is limited to the fees you paid for that programme. Nothing in these terms excludes liability that cannot be excluded by law, including for death or personal injury caused by negligence, or limits your rights under the Consumer Protection Act, 2019.</p>
    </Section>

    <Section id="termination" title="13. Suspension and termination">
      <p>We may suspend or terminate your account or access if you breach these terms, misuse our content or behave in a way that endangers others. Where suspension results from a serious breach, fees will not normally be refunded, subject to your rights under applicable law. You may close your account at any time by contacting customer care; refunds, if any, are governed by the <PolicyLink policy={policies.refund} />.</p>
    </Section>

    <Section id="changes" title="14. Changes to these terms">
      <p>We may update these terms from time to time. The version in force when you pay applies to that enrolment, except for changes required by law or relating to safety and conduct, which apply from the date they are published.</p>
    </Section>

    <Section id="grievance" title="15. Grievance redressal">
      <p>If you have a complaint, contact customer care or our Grievance Officer. We will acknowledge your complaint within 48 hours and aim to resolve it within one month of receipt. Details, timelines and escalation options are on the <PolicyLink policy={policies.grievance} /> page.</p>
    </Section>

    <Section id="law" title="16. Governing law and jurisdiction">
      <p>These terms are governed by the laws of India. Subject to your right to approach a Consumer Disputes Redressal Commission or other forum available to you under the Consumer Protection Act, 2019, the courts at <Fill value={jurisdiction} label="jurisdiction city" /> shall have exclusive jurisdiction over any dispute arising from these terms or our programmes.</p>
    </Section>
  </PolicyPage>;
}
