import BookingForm from "../../components/BookingForm";
import { getPackages } from "../../lib/packages";

export const metadata = { title: "Book a Trip" };
export const dynamic = "force-dynamic";

export default async function Book({ searchParams }) {
  const packages = await getPackages();
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Book a <span>Trip</span></h1><p>Send a request. We confirm the details, then you pay a small advance by UPI.</p></div></section>
      <section className="alt"><div className="wrap" style={{ maxWidth: 760 }}>
        <BookingForm packages={packages} selected={searchParams?.package} />
      </div></section>
    </>
  );
}
