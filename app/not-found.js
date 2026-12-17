import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero"><div className="wrap">
      <h1>Page <span>not found</span></h1><p>The page you are looking for does not exist.</p>
      <p style={{ marginTop: 24 }}><Link className="btn btn-y" href="/">Back to Home</Link></p>
    </div></section>
  );
}
