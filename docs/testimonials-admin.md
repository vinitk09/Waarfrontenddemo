# Policies, testimonials admin and checkout

## Policy pages

| Page | Route |
| --- | --- |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-and-conditions` |
| Refund and Cancellation Policy | `/refund-and-cancellation-policy` |
| Payment Policy | `/payment-policy` |
| Contact and Grievance Redressal | `/contact-and-grievance-redressal` |

All five are linked from the footer, the HTML and XML sitemaps, the sign-up and enrolment consent boxes, and the checkout order summary. The list lives in `src/lib/policies.js`.

Company particulars (CIN, GSTIN, addresses, customer care, Grievance Officer, payment gateway and modes, effective and last-updated dates, jurisdiction) live in `src/data/legal.js`. Any value left as `null` appears on the site as a yellow **[To be provided: …]** marker. Update `policyDates.lastUpdated` whenever policy text changes. Consent records store this date as the policy version.

## Testimonials admin

Testimonials are managed at `/admin/testimonials`. The home-page section stays hidden until at least one testimonial is published.

### Enabling admin access

Set these three environment variables on the server (never commit them):

```
npm run admin:hash -- "a-long-admin-password"
# prints ADMIN_PASSWORD_HASH=… and a fresh ADMIN_SESSION_SECRET=…
ADMIN_USERNAME=<admin login name>
```

Admin sessions last 8 hours. Changing `ADMIN_SESSION_SECRET` signs every admin out. There is one shared admin login; per-user staff accounts need the planned identity provider.

### Publishing rules (enforced on the server)

A testimonial can be published only when **all** of these are true:

- The result is marked as verified against an official document.
- Written consent is recorded, with a date **on or after the result month** and not in the future.
- If the candidate was below 18 on the consent date, parent/guardian written consent is also recorded.
- It has testimonial text, a video link, or both.

The public card always shows the course, duration, paid/free status, entry details, and the result with its month and year. Photographs are served only while the testimonial is published (admins can always see them). Internal notes and consent details are never sent to the public page.

Data is stored in `.data/testimonials.json` and photographs in `.data/testimonial-photos/`, alongside the LMS store. As with the LMS, deploy on a single persistent server, or move this to the shared database before scaling out. Back up `.data/`.

## Checkout

- Sign-up and enrolment ask for the participant's date of birth. Under 18, a separate parent/guardian section (name, relationship, email, phone and their own consent box) appears and is required by the server.
- Terms + Refund acceptance and Privacy consent are separate, unticked checkboxes with links that open in a new tab.
- The enrolment page shows an order summary with batch details, fee, GST, compulsory charges, total and refund conditions. Fill in `src/data/course-pricing.js` for each course. Until a course has a complete entry, the summary says payment is not open.

## Before launch

```
npm test
npm run check:launch   # fails while any particular or price is missing
npm run build
```
