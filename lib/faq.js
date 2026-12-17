import { SITE } from "./site";

// Free fallback: used when the AI service is not set up, out of free quota, or down.
// Edit the answers as the business details become known.
const wa = `Please WhatsApp ${SITE.owner} on ${SITE.phone} and he will confirm.`;
const waLow = wa.charAt(0).toLowerCase() + wa.slice(1);

const FAQ = [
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
  return best ? best.a : `I can help with booking, our vehicle, packages and payment. For anything else, WhatsApp ${SITE.owner} on ${SITE.phone}.`;
}
