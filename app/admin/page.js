"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import Login from "../../components/admin/Login";
import Bookings from "../../components/admin/Bookings";
import Packages from "../../components/admin/Packages";
import Reviews from "../../components/admin/Reviews";

export default function Admin() {
  const [session, setSession] = useState(undefined); // undefined = loading
  const [tab, setTab] = useState("bookings");

  useEffect(() => {
    if (!supabase) return setSession(null);
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <div className="adm"><div className="wrap">
      {!supabase ? (
        <div className="form"><h3>Admin not set up</h3><p>Add your Supabase keys to .env.local (see README), then restart the site.</p></div>
      ) : session === undefined ? (
        <p>Loading...</p>
      ) : !session ? (
        <Login />
      ) : (
        <>
          <div className="adm-top">
            <h2>Admin panel</h2>
            <div>
              <span className="adm-mail">{session.user.email}</span>
              <button className="btn btn-o adm-out" onClick={() => supabase.auth.signOut()}>Sign out</button>
            </div>
          </div>
          <div className="tabs">
            <button className={tab === "bookings" ? "on" : ""} onClick={() => setTab("bookings")}>Bookings</button>
            <button className={tab === "packages" ? "on" : ""} onClick={() => setTab("packages")}>Packages</button>
            <button className={tab === "reviews" ? "on" : ""} onClick={() => setTab("reviews")}>Reviews</button>
          </div>
          {tab === "bookings" ? <Bookings /> : tab === "packages" ? <Packages /> : <Reviews />}
        </>
      )}
    </div></div>
  );
}
