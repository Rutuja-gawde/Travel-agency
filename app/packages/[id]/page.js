import Link from "next/link";
import { notFound } from "next/navigation";
import { getPackage } from "../../../lib/packages";
import { parseItinerary } from "../../../lib/itinerary";
import { SITE } from "../../../lib/site";
import Icon from "../../../components/Icon";
import PrintButton from "../../../components/PrintButton";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const p = await getPackage(params.id);
  return { title: p ? `${p.title} Itinerary` : "Itinerary" };
}

export default async function ItineraryPage({ params }) {
  const p = await getPackage(params.id);
  if (!p) notFound();
  const days = parseItinerary(p.itinerary);
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>{p.title} <span>Itinerary</span></h1>{p.duration && <p>{p.duration} · A/C Ertiga · up to 7 passengers</p>}</div></section>
      <section className="alt"><div className="wrap itin-page">
        {days.length ? days.map((d, i) => (
          <div className="iday rv" key={i}>
            {d.title && <div className="iday-h">{d.title}</div>}
            <div className="iday-b">
              {d.photo && <div className="iday-pic" style={{ backgroundImage: `url('${d.photo}')` }} role="img" aria-label={d.title || p.title} />}
              <div className="iday-t">
                {d.blocks.map((b, j) => (
                  <div className="iblock" key={j}>
                    {b.label && <h4>{b.label}</h4>}
                    <ul>{b.items.map((t, k) => <li key={k}>{t}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )) : <p className="center" style={{ color: "var(--muted)" }}>The itinerary for this trip will be added soon.</p>}

        <div className="itin-foot">
          {(p.price != null || p.price_note) && <p className="itin-cost"><b>{p.price != null ? "₹" + Number(p.price).toLocaleString("en-IN") + " only" : ""}</b>{p.price_note ? ` ${p.price_note}` : ""}</p>}
          <p className="est-note">Suggested plan. Timings are flexible and can be changed to suit you. {SITE.owner} confirms the final plan and what the price includes.</p>
          <div className="adm-row" style={{ justifyContent: "center", marginTop: 14 }}>
            <Link className="btn btn-y" href={`/book?package=${encodeURIComponent(p.title)}`}>Request Booking <Icon name="arrow" size={16} /></Link>
            <PrintButton />
            <Link className="btn adm-btn" href="/packages" style={{ border: "2px solid var(--line)", color: "var(--text)" }}>All packages</Link>
          </div>
        </div>
      </div></section>
    </>
  );
}
