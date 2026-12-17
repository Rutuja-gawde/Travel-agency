import PackageGrid from "../../components/PackageGrid";
import { getPackages } from "../../lib/packages";

export const metadata = { title: "Packages" };
export const revalidate = 60;

export default async function Packages() {
  const packages = await getPackages();
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Tour <span>Packages</span></h1><p>Pilgrimages, getaways and family tours.</p></div></section>
      <section className="alt"><div className="wrap"><PackageGrid packages={packages} /></div></section>
    </>
  );
}
