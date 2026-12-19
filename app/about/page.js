import Features from "../../components/Features";
import Icon from "../../components/Icon";
import { SITE } from "../../lib/site";

export const metadata = { title: "About Us" };

export default function About() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>About <span>Us</span></h1><p>Who we are and how we travel.</p></div></section>
      <section><div className="wrap about">
        <div className="rv">
          <p className="eyebrow">About Us</p><h2>Travel with trust, arrive with a smile</h2><div className="bar" />
          <p className="lead">Vaidahi Tours &amp; Travels is a travel service dedicated to making every trip smooth and memorable — whether it is a devotional yatra, a family holiday or a quick weekend break.</p>
          <p className="lead" style={{ marginTop: 12 }}>Every trip is driven by the owner personally, in a Maruti Suzuki Ertiga.</p>
        </div>
        <Features />
      </div></section>

      <section className="alt"><div className="wrap" style={{ maxWidth: 820 }}>
        <div className="center rv"><p className="eyebrow">Meet Your Driver</p><h2>{SITE.owner}</h2><div className="bar" /></div>
        <p className="lead rv" style={{ marginBottom: 26 }}>Vaidahi Tours &amp; Travels is run personally by {SITE.owner}, who drives every trip himself. When you book with us, you deal directly with the person who will be driving you.</p>
        <div className="feat rv">
          <div><span className="ic"><Icon name="car" /></span><h3>I drive every trip</h3><p>No middlemen and no changing drivers.</p></div>
          <div><span className="ic"><Icon name="phone" /></span><h3>Direct contact</h3><p>Call or WhatsApp me for your plans and questions.</p></div>
          <div><span className="ic"><Icon name="sparkle" /></span><h3>Clean, ready car</h3><p>Your Ertiga is cleaned before every trip.</p></div>
          <div><span className="ic"><Icon name="handshake" /></span><h3>Plan agreed first</h3><p>Route, date and advance are confirmed before you travel.</p></div>
        </div>
      </div></section>
    </>
  );
}
