import Reviews from "../../components/Reviews";
import { getReviews } from "../../lib/reviews";

export const metadata = { title: "Reviews" };
export const revalidate = 60;

export default async function ReviewsPage() {
  const reviews = await getReviews(100);
  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Traveller <span>Reviews</span></h1><p>Real feedback and photos from the people we have driven.</p></div></section>
      <section className="alt"><div className="wrap">
        {avg && <div className="center rv"><div className="rating-sum"><b>{avg}</b> <span className="stars">★</span> from {reviews.length} review{reviews.length > 1 ? "s" : ""}</div></div>}
        <div style={{ marginTop: avg ? 30 : 0 }}><Reviews reviews={reviews} /></div>
        <p className="lead rv center" style={{ margin: "36px auto 0", fontSize: ".9rem" }}>Travelled with us? After your trip we will send you a private link on WhatsApp where you can rate the trip and share your photos.</p>
      </div></section>
    </>
  );
}
