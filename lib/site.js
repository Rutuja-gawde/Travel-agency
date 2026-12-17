// Business details - edit here (used across the whole site)
export const SITE = {
  name: "Vedahi Tours & Travels",
  owner: "Swapnil Gawade",       // owner and driver
  vehicleImage: "",              // photo of the Ertiga, e.g. "/ertiga.jpg" (put the file in the public folder)
  upiId: "",                     // owner's UPI ID for advance payments, e.g. swapnil@okhdfcbank
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: "918850717151", // country code + number, no "+" (testing number)
  phone: "+91 88507 17151",
  email: "vedahitoursandtravels@gmail.com",
  address: "", // optional - leave empty to hide it on the site
  hours: "",   // optional - leave empty to hide it on the site
};

export const waLink = (msg = "Hello Vedahi Tours & Travels, I would like to enquire about a trip.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
