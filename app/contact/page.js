import Link from "next/link";
import Icon from "../../components/Icon";
import { SITE, waLink } from "../../lib/site";

export const metadata = { title: "Contact Us" };

export default function Contact() {
  const rows = [
    ["user", "Owner & Driver", SITE.owner],
    ["phone", "Phone / WhatsApp", SITE.phone],
    ...(SITE.email ? [["mail", "Email", SITE.email]] : []),
    ...(SITE.address ? [["pin", "Address", SITE.address]] : []),
    ...(SITE.hours ? [["clock", "Working Hours", SITE.hours]] : []),
  ];
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Contact <span>Us</span></h1><p>Let&apos;s plan your trip.</p></div></section>
      <section className="alt"><div className="wrap"><div className="contact" style={{ marginTop: 0 }}>
        <div className="info">
          {rows.map(([i, h, p]) => <div className="row rv" key={h}><i><Icon name={i} size={20} /></i><div><h4>{h}</h4><p>{p}</p></div></div>)}
        </div>
        <div className="cta-box rv">
          <h3>Ready to travel?</h3>
          <p>Send a booking request, or message us directly on WhatsApp.</p>
          <Link href="/book" className="btn btn-y">Request a Booking</Link>
          <a className="btn btn-o" href={waLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </div></div></section>
    </>
  );
}
