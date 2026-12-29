import PackageGrid from "../../components/PackageGrid";
import { getPackages } from "../../lib/packages";
import { SITE } from "../../lib/site";
import CostEstimator from "../../components/CostEstimator";

export const metadata = { title: "Packages" };
export const revalidate = 60;

export default async function Packages() {
  const packages = await getPackages();
  // Group cards under their category heading (order = first appearance by sort order).
  const groups = [];
  for (const p of packages) {
    const name = (p.category || "").trim();
    let g = groups.find((x) => x.name === name);
    if (!g) { g = { name, items: [] }; groups.push(g); }
    g.items.push(p);
  }
  const named = groups.filter((g) => g.name), plain = groups.find((g) => !g.name);
  const sections = named.length && plain ? [...named, { name: "More trips", items: plain.items }] : groups;
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Tour <span>Packages</span></h1><p>Pilgrimages, getaways and family tours.</p></div></section>
      <section className="alt"><div className="wrap"><div className="rate-card rv"><b>{SITE.rate}</b><span>{SITE.rateNote} Final price depends on distance and trip, and is confirmed by {SITE.owner}.</span></div><CostEstimator />{sections.length ? sections.map((g) => (
          <div className="cat" key={g.name || "all"}>
            {g.name && <div className="cat-h rv"><h2>{g.name}</h2><div className="bar" /></div>}
            <PackageGrid packages={g.items} />
          </div>
        )) : <PackageGrid packages={[]} />}</div></section>
    </>
  );
}
