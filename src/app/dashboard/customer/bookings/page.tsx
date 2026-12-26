"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, RefreshCw } from "lucide-react";
import { api, getToken } from "@/lib/api";

type Booking = { _id: string; packageSnapshot?: { name?: string }; eventDate: string; guestCount: number; status: string; totalAmount: number; paymentStatus: string };

export default function Bookings() {
  const [rows, setRows] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const loadBookings = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const token = await getToken();
      if (!token) throw new Error("Your session has expired. Please sign in again.");
      const data = await api<Booking[]>("/bookings/mine", {}, token);
      setRows(Array.isArray(data) ? data : []);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to load bookings."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void loadBookings(); }, [loadBookings]);
  return <>
    <div className="flex flex-wrap items-center justify-between gap-3"><div><div className="eyebrow">Customer workspace</div><h1 className="mt-2 text-3xl font-black">My bookings</h1><p className="mt-2 text-sm text-[#68766e]">Review your requests, event progress and payments.</p></div><Link href="/packages" className="btn btn-outline">Explore packages</Link></div>
    {loading && <div className="card mt-6 animate-pulse p-8 text-sm text-[#68766e]">Loading your bookings…</div>}
    {!loading && error && <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p className="font-bold">We couldn’t load your bookings</p><p className="mt-1">{error}</p><button onClick={loadBookings} className="btn mt-4"><RefreshCw size={16}/> Try again</button></div>}
    {!loading && !error && rows.length === 0 && <div className="card mt-6 grid justify-items-center gap-3 p-10 text-center"><CalendarDays className="text-[#176b4a]" size={34}/><h2 className="text-lg font-bold">No bookings yet</h2><p className="max-w-md text-sm text-[#68766e]">Your catering requests will appear here after you book a package.</p><Link href="/packages" className="btn mt-2">Browse catering packages</Link></div>}
    {!loading && !error && rows.length > 0 && <div className="mt-6 grid gap-4">{rows.map(b => <article className="card flex flex-wrap items-center justify-between gap-4 p-5" key={b._id}><div><h2 className="font-bold">{b.packageSnapshot?.name || "Catering package"}</h2><p className="mt-1 text-sm text-[#68766e]">{new Date(b.eventDate).toLocaleDateString()} · {b.guestCount} guests · {b.status}</p><p className="mt-1 text-sm">৳{b.totalAmount?.toLocaleString("en-BD")} · Payment: {b.paymentStatus}</p></div><Link className="btn btn-outline" href={`/dashboard/customer/bookings/${b._id}`}>Details</Link></article>)}</div>}
  </>;
}
