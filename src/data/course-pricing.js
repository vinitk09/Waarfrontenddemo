// Fee and batch details shown in the checkout order summary. A course cannot be
// paid for until its entry is complete. Amounts are whole or decimal INR,
// EXCLUSIVE of GST; GST is calculated on the fee plus every compulsory charge.
//
// Example:
// nda: {
//   batch: {
//     name: "NDA Foundation — January 2027",
//     startDate: "2027-01-10",
//     schedule: "Monday to Saturday, 6:00–8:00 pm IST",
//     duration: "6 months",
//     accessUntil: "2027-07-31",
//     mode: "Live online classes with recordings",
//     venue: null, // in-person venue, if any
//   },
//   fee: 25000,
//   gstRate: 18,
//   charges: [{ label: "Study material", amount: 1500 }], // compulsory charges only
// },
export const coursePricing = {};
