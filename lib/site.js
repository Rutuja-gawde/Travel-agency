// Business details - edit here (used across the whole site)
export const SITE = {
  name: "Vaidahi Tours & Travels",
  owner: "Swapnil Gawade",       // owner and driver
  rateMin: 19,                     // rupees per km (lower)
  rateMax: 22,                     // rupees per km (upper)
  roundTrip: true,                 // true = the estimate counts the return journey too; confirm with the owner
  rate: "₹19 – ₹22 per km",
  rateNote: "Toll charges are extra (as per actual). Food and stay are not included.",
  vehicleImage: "/ertiga.jpg",      // photo of the Ertiga (file is in the public folder)
  upiId: "swapnilgawade975-1@okicici", // owner's UPI ID for advance payments
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: "918422035439", // country code + number, no "+"
  phone: "+91 92235 71169",
  email: "vedahitoursandtravels@gmail.com",
  address: "Santacruz (East), Mumbai", // optional - leave empty to hide it on the site
  hours: "",   // optional - leave empty to hide it on the site
};

export const waLink = (msg = "Hello Vaidahi Tours & Travels, I would like to enquire about a trip.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
