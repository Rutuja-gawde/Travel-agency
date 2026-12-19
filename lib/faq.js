import { SITE } from "./site";

// Free fallback: used when the AI service is not set up, out of free quota, or down.
// Edit the answers as the business details become known.
const wa = `Please WhatsApp ${SITE.owner} on ${SITE.phone} and he will confirm.`;
const waLow = wa.charAt(0).toLowerCase() + wa.slice(1);

const ask = `Please share your destination, travel date and number of people on the Book a Trip page, or WhatsApp ${SITE.owner} on ${SITE.phone}, and he will reply with the exact details.`;

const FAQ = [
  { k: ["hello", "hi", "hey", "namaste", "namaskar", "good morning", "good evening"], a: `Hello! Welcome to ${SITE.name}. I can help with booking a trip, our vehicle, packages and payment. What would you like to know?` },
  { k: ["thank", "thanks", "dhanyavad", "आभार", "धन्यवाद"], a: `You're welcome! If you need anything else, I'm happy to help.` },
  { k: ["international", "abroad", "foreign", "overseas", "outside india", "nepal", "bhutan", "dubai"], a: `Every trip is planned personally by ${SITE.owner}, so he decides what is possible. ${ask}` },
  { k: ["outstation", "out of town", "other city", "another city", "long trip", "goa", "mumbai", "pune", "shirdi", "route", "areas"], a: `We take tours and cab trips, and ${SITE.owner} confirms each route personally. ${ask}` },
  { k: ["luggage", "bag", "night", "timing", "time", "pickup", "pick up", "drop"], a: `Pickup, drop, timing and luggage details are arranged with ${SITE.owner} for each trip. ${ask}` },
  { k: ["book", "booking", "reserve", "kasa", "kaise"], a: `To book, open the Book a Trip page, fill in your name, phone, trip and date, and send the request. ${SITE.owner} will contact you to confirm the details and the advance amount. A request is not a confirmed booking until he confirms it.` },
  { k: ["price", "rate", "cost", "charge", "fare", "kimat", "bhada", "kitna", "किंमत", "भाडे"], a: `Prices depend on the destination, date and number of travellers, so ${SITE.owner} confirms them personally. ${wa}` },
  { k: ["vehicle", "ertiga", "cab", "gadi", "seat", "capacity"], a: `We travel in a Maruti Suzuki Ertiga, a 7-seater with A/C, driven by the owner. Please mention your group size when you book, and ${SITE.owner} will confirm it suits your trip.` },
  { k: ["driver", "owner", "swapnil"], a: `${SITE.owner} is the owner and personally drives every trip.` },
  { k: ["pay", "advance", "upi"], a: `The advance is paid by UPI after ${SITE.owner} confirms your booking. He will send you the amount and UPI details on WhatsApp.` },
  { k: ["available", "availability", "free on"], a: `We have one vehicle, so every date must be confirmed by ${SITE.owner}. Send a booking request with your date, or ${waLow}` },
  { k: ["package", "destination", "pandharpur", "ekvira", "lonavala", "tour"], a: `Our tour packages are on the Packages page. You can also request a custom trip on the Book a Trip page.` },
  { k: ["contact", "phone", "call", "number", "whatsapp", "address", "location"], a: `You can call or WhatsApp us on ${SITE.phone}.${SITE.email ? " Email: " + SITE.email + "." : ""}${SITE.address ? " Address: " + SITE.address + "." : ""}` },
  { k: ["cancel", "refund"], a: `Cancellation and refund rules are decided by ${SITE.owner}. ${wa}` },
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
