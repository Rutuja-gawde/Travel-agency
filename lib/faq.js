import { SITE } from "./site";

// Free fallback: used when the AI service is not set up, out of free quota, or down.
// Edit the answers as the business details become known.
const wa = `Please WhatsApp ${SITE.owner} on ${SITE.phone} and he will confirm.`;
const waLow = wa.charAt(0).toLowerCase() + wa.slice(1);

const ask = `Please share your destination, travel date and number of people on the Book a Trip page, or WhatsApp ${SITE.owner} on ${SITE.phone}, and he will reply with the exact details.`;

const FAQ = [
  { k: ["hello", "hi", "hey", "namaste", "namaskar", "good morning", "good evening"], a: `Hello! Welcome to ${SITE.name}. I can help with booking a trip, our vehicle, packages and payment. What would you like to know?` },
  { k: ["thank", "thanks", "dhanyavad", "आभार", "धन्यवाद"], a: `You're welcome! If you need anything else, I'm happy to help.` },
  { k: ["international", "abroad", "foreign", "overseas", "outside india", "nepal", "bhutan", "dubai"], a: `Sorry, we do not offer international trips. We run trips within India, and the main destinations are on the Packages page. ${ask}` },
  { k: ["outstation", "out of town", "other city", "another city", "long trip", "goa", "mumbai", "pune", "shirdi", "route", "areas", "where"], a: `We do trips within India. The main destinations are listed on the Packages page, and other places in India can be discussed with ${SITE.owner}. ${ask}` },
  { k: ["luggage", "bag", "baggage"], a: `There are no special luggage rules. Just mention how many people and bags are travelling when you book.` },
  { k: ["night", "overnight", "late"], a: `Yes, night travel is possible. Tell ${SITE.owner} your timing when you book.` },
  { k: ["timing", "time", "pickup", "pick up", "drop"], a: `Pickup, drop and timing are arranged with ${SITE.owner} for each trip. ${ask}` },
  { k: ["book", "booking", "reserve", "kasa", "kaise"], a: `To book, open the Book a Trip page, fill in your name, phone, trip and date, and send the request. ${SITE.owner} will contact you to confirm the details and the advance amount. A request is not a confirmed booking until he confirms it.` },
  { k: ["price", "rate", "cost", "charge", "fare", "kimat", "bhada", "kitna", "toll", "per km", "km", "किंमत", "भाडे"], a: `Our rate is ${SITE.rate}. ${SITE.rateNote} You can get an approximate cost with the estimator on the Packages page. Food and stay are not included, and the final amount depends on the distance and trip, which ${SITE.owner} confirms. ${ask}` },
  { k: ["vehicle", "ertiga", "cab", "gadi", "seat", "capacity"], a: `We travel in a Maruti Suzuki Ertiga with A/C, driven by the owner. It carries up to 7 passengers.` },
  { k: ["driver", "owner", "swapnil"], a: `${SITE.owner} is the owner and personally drives every trip.` },
  { k: ["pay", "advance", "upi"], a: `The advance is paid by UPI after ${SITE.owner} confirms your booking. He will send you the amount and UPI details on WhatsApp.` },
  { k: ["available", "availability", "free on"], a: `We have one vehicle, so every date must be confirmed by ${SITE.owner}. Send a booking request with your date, or ${waLow}` },
  { k: ["package", "destination", "pandharpur", "ekvira", "lonavala", "tour"], a: `Our tour packages are on the Packages page. You can also request a custom trip on the Book a Trip page.` },
  { k: ["contact", "phone", "call", "number", "whatsapp", "address", "location"], a: `You can call or WhatsApp us on ${SITE.phone}.${SITE.email ? " Email: " + SITE.email + "." : ""}${SITE.address ? " Address: " + SITE.address + "." : ""}` },
  { k: ["cancel", "refund"], a: `We do not have fixed cancellation or refund rules. If you need to cancel or change your trip, just tell ${SITE.owner} on ${SITE.phone} and he will sort it out with you.` },
];

export function faqAnswer(text) {
  const t = String(text).toLowerCase();
  let best = null, score = 0;
  for (const f of FAQ) {
    const s = f.k.filter((w) => t.includes(w)).length;
    if (s > score) { best = f; score = s; }
  }
  return best ? best.a : `I can help with booking, our vehicle, packages and payment. For anything specific to your trip, ${ask.charAt(0).toLowerCase() + ask.slice(1)}`;
}
