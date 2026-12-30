import Link from "next/link";
import Icon from "./Icon";

// Shows packages from the database. With none yet, shows "coming soon" placeholders.
export default function PackageGrid({ packages, limit = 99 }) {
  if (!packages.length) {
    return (
      <div className="grid">
        {Array.from({ length: Math.min(limit, 4) }, (_, i) => (
          <article className="pkg empty rv" key={i}>
            <div className="pic"><Icon name="route" size={44} strokeWidth={1.4} /></div>
            <div className="body"><h3>Package coming soon</h3><p>New tour packages are being added. Send a booking request for a custom trip.</p></div>
          </article>
        ))}
      </div>
    );
  }
  return (
    <div className="grid">
      {packages.slice(0, limit).map((p) => (
        <article className="pkg rv" key={p.id}>
          <div className="pic" style={p.image_url ? { backgroundImage: `url('${p.image_url}')` } : undefined}>{p.image_url ? "" : <Icon name="route" size={44} strokeWidth={1.4} />}</div>
          <div className="body">
            <h3>{p.title}</h3>
            {p.duration && <span className="meta"><Icon name="clock" size={15} /> {p.duration}</span>}
            <p>{p.description}</p>
            {p.price != null && <div className="pkg-price">₹{Number(p.price).toLocaleString("en-IN")} <small>only</small></div>}
            {p.price_note && <span className="meta">{p.price_note}</span>}
            {p.itinerary && p.itinerary.trim() && (
              <Link className="itin-link" href={`/packages/${p.id}`}>View itinerary <Icon name="arrow" size={15} /></Link>
            )}
            <Link className="btn btn-y" href={`/book?package=${encodeURIComponent(p.title)}`}>Request Booking <Icon name="arrow" size={16} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
