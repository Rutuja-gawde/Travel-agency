import { photoUrl } from "../lib/reviews";

const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

// Shows only owner-approved reviews. With none yet, shows a friendly empty state (no fake reviews).
export default function Reviews({ reviews }) {
  if (!reviews.length)
    return (
      <div className="grid">
        <blockquote className="rev empty rv"><p>Reviews from our travellers will appear here. After your trip, {`we'll`} send you a link to share your experience and photos.</p><footer><b>Vaidahi Tours &amp; Travels</b></footer></blockquote>
      </div>
    );
  return (
    <div className="grid">
      {reviews.map((r) => (
        <blockquote className="rev rv" key={r.id}>
          <div className="stars" aria-label={`${r.rating} out of 5`}>{stars(r.rating)}</div>
          <p>“{r.comment}”</p>
          {r.photos?.length > 0 && (
            <div className="rev-photos">
              {r.photos.map((p) => <a key={p} href={photoUrl(p)} target="_blank" rel="noopener noreferrer"><img src={photoUrl(p)} alt={`Trip photo from ${r.customer_name}`} loading="lazy" /></a>)}
            </div>
          )}
          <footer><b>{r.customer_name}</b>{r.trip ? ` · ${r.trip}` : ""}</footer>
        </blockquote>
      ))}
    </div>
  );
}
