import Link from "next/link";
import Features from "../components/Features";
import Icon from "../components/Icon";
import PackageGrid from "../components/PackageGrid";
import Reviews from "../components/Reviews";
import { getPackages } from "../lib/packages";
import { getReviews } from "../lib/reviews";
import { SITE, waLink } from "../lib/site";

export const revalidate = 60;

const STEPS = [
  ["calendar", "Send a request", "Tell us your dates, pickup point and number of travellers."],
  ["check", "We confirm the plan", "Route, date and advance amount are agreed before you travel."],
  ["car", "Travel in comfort", "Your Ertiga arrives clean and on time, driven by the owner."],
];

export default async function Home() {
  const packages = await getPackages();
  const reviews = await getReviews(6);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="tag">Safe · Comfortable · Reliable</span>
            <h1>Your Journey, <span>Our Care.</span></h1>
            <p>Pilgrimages, weekend getaways and family tours. Travel in comfort with Vaidahi Tours &amp; Travels.</p>
            <div className="cta">
              <Link href="/book" className="btn btn-y">Book a Trip <Icon name="arrow" size={18} /></Link>
              <Link href="/packages" className="btn btn-o">View Packages</Link>
            </div>
          </div>
          <div className="hero-logo"><img src="/logo.png" alt="Vaidahi Tours & Travels logo" /></div>
        </div>
      </section>

      <div className="trust"><div className="wrap">
        <div><Icon name="handshake" /><span><b>Owner-driven</b>Talk directly to {SITE.owner}</span></div>
        <div><Icon name="car" /><span><b>Maruti Suzuki Ertiga</b>7-seater with A/C</span></div>
        <div><Icon name="shield" /><span><b>Plan agreed first</b>Route, date and advance confirmed</span></div>
      </div></div>

      <section><div className="wrap">
        <div className="center rv"><p className="eyebrow">Why Vaidahi</p><h2>Comfort you can count on</h2><div className="bar" /></div>
        <div style={{ maxWidth: 900, margin: "44px auto 0" }}><Features /></div>
      </div></section>

      <section className="alt"><div className="wrap">
        <div className="center rv"><p className="eyebrow">How it works</p><h2>Booking is simple</h2><div className="bar" /></div>
        <div className="steps">
          {STEPS.map(([ic, h, p], i) => (
            <div className="step rv" key={h}>
              <span className="num">{i + 1}</span>
              <span className="ic"><Icon name={ic} /></span>
              <h3>{h}</h3><p>{p}</p>
            </div>
          ))}
        </div>
      </div></section>

      <section><div className="wrap vehicle">
        <div className="vpic rv" role={SITE.vehicleImage ? "img" : undefined} aria-label={SITE.vehicleImage ? "Maruti Suzuki Ertiga, our travel vehicle" : undefined} style={SITE.vehicleImage ? { backgroundImage: `url('${SITE.vehicleImage}')` } : undefined}>
          {!SITE.vehicleImage && <Icon name="car" size={72} strokeWidth={1.2} />}
        </div>
        <div className="rv">
          <p className="eyebrow">Our Vehicle</p>
          <h2>Maruti Suzuki Ertiga</h2><div className="bar" />
          <p className="lead">A comfortable family car for pilgrimages, getaways and outstation trips, driven by the owner and cleaned before every trip.</p>
          <ul className="chips-row">
            <li><Icon name="seat" size={18} /> 7-seater</li>
            <li><Icon name="snow" size={18} /> A/C</li>
            <li><Icon name="user" size={18} /> Owner-driven</li>
          </ul>
          <Link className="btn btn-y" href="/book">Request a Booking <Icon name="arrow" size={18} /></Link>
        </div>
      </div></section>

      <section className="alt"><div className="wrap">
        <div className="center rv"><p className="eyebrow">Tour Packages</p><h2>Popular Destinations</h2><div className="bar" /></div>
        <div style={{ marginTop: 44 }}><PackageGrid packages={packages} limit={3} /></div>
        <div className="more"><Link href="/packages" className="btn btn-y">View All Packages <Icon name="arrow" size={18} /></Link></div>
      </div></section>

      <section><div className="wrap">
        <div className="center rv"><p className="eyebrow">Reviews</p><h2>What travellers say</h2><div className="bar" /></div>
        <div style={{ marginTop: 44 }}><Reviews reviews={reviews} /></div>
        <div className="more"><Link href="/reviews" className="btn btn-y">See all reviews <Icon name="arrow" size={18} /></Link></div>
      </div></section>

      <section className="cta-band"><div className="wrap rv">
        <h2>Planning a trip?</h2>
        <p>Send us a booking request and we will take care of the rest.</p>
        <div className="cta" style={{ justifyContent: "center" }}>
          <Link href="/book" className="btn btn-y">Request a Booking</Link>
          <a className="btn btn-o" href={waLink()} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
        </div>
      </div></section>
    </>
  );
}
