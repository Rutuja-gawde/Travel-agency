import Link from "next/link";
import Icon from "./Icon";
import { SITE, waLink } from "../lib/site";

const LINKS = [["/", "Home"], ["/about", "About Us"], ["/packages", "Packages"], ["/gallery", "Gallery"], ["/reviews", "Reviews"], ["/contact", "Contact"]];

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="foot-brand">
          <Link href="/" className="brand">
            <span className="mark"><img src="/logo.png" alt="" /></span>
            <span><b>{SITE.name}</b></span>
          </Link>
          <p>Safe, comfortable and reliable tours and travel, driven personally by the owner.</p>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>{LINKS.map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>)}<li><Link href="/book">Book a Trip</Link></li></ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="foot-contact">
            <li><Icon name="user" size={16} /> {SITE.owner}</li>
            <li><Icon name="phone" size={16} /> <a href={`tel:+${SITE.whatsapp}`}>{SITE.phone}</a></li>
            {SITE.email && <li><Icon name="mail" size={16} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
            {SITE.address && <li><Icon name="pin" size={16} /> {SITE.address}</li>}
            <li><Icon name="chat" size={16} /> <a href={waLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-bottom">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
    </footer>
  );
}
