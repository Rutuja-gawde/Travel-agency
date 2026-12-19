"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [["/", "Home"], ["/about", "About"], ["/packages", "Packages"], ["/gallery", "Gallery"], ["/reviews", "Reviews"], ["/contact", "Contact"]];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  // pages without a dark banner at the top need a solid header, or the white menu text disappears
  const plain = path.startsWith("/admin") || path.startsWith("/review/");
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={solid || plain ? "solid" : ""}>
      <div className="wrap nav">
        <Link href="/" className="brand">
          <span className="mark"><img src="/logo.png" alt="Vaidahi logo" /></span>
          <span><b>वैदही</b><small>Tours &amp; Travels</small></span>
        </Link>
        <button className={"burger" + (open ? " open" : "")} onClick={() => setOpen(!open)} aria-label="Menu"><span /><span /><span /></button>
        <nav className={open ? "open" : ""}>
          <ul>
            {NAV.map(([h, t]) => <li key={h}><Link href={h} className={path === h ? "active" : ""}>{t}</Link></li>)}
            <li><Link href="/book" className="btn btn-y">Book a Trip</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
