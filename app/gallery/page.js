import Icon from "../../components/Icon";
import { getReviews, photoUrl } from "../../lib/reviews";

export const metadata = { title: "Gallery" };
export const revalidate = 60;

// Gallery shows photos shared by travellers in approved reviews
export default async function Gallery() {
  const reviews = await getReviews(100);
  const photos = reviews.flatMap((r) => (r.photos || []).map((p) => ({ p, who: r.customer_name })));
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Our <span>Gallery</span></h1><p>Moments from the road, shared by our travellers.</p></div></section>
      <section><div className="wrap"><div className="gal">
        {photos.length
          ? photos.map(({ p, who }) => <a key={p} href={photoUrl(p)} target="_blank" rel="noopener noreferrer"><img className="rv" loading="lazy" src={photoUrl(p)} alt={`Trip photo from ${who}`} /></a>)
          : Array.from({ length: 6 }, (_, i) => <div className="ph rv" key={i}><Icon name="camera" size={26} /><span>Photos coming soon</span></div>)}
      </div></div></section>
    </>
  );
}
