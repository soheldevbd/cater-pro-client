import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  ChefHat,
  HeartHandshake,
} from 'lucide-react';
import PackageCard from '@/components/PackageCard';
const API = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
async function featured() {
  try {
    const r = await fetch(`${API}/api/packages/featured`, {
      next: { revalidate: 60 },
    });
    return r.ok ? await r.json() : [];
  } catch {
    return [];
  }
}
export default async function Home() {
  const items = await featured();
  return (
    <main>
      <section className="relative overflow-hidden bg-[#e9efe4] py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-[1.02fr_.98fr]">
          <div>
            <div className="eyebrow">Good food. Great gatherings.</div>
            <h1 className="mt-5 max-w-xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
              Make every event{' '}
              <span className="text-[#176b4a]">taste unforgettable.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#68766e]">
              Find trusted catering partners, explore thoughtfully curated
              menus, and bring your next gathering to life—without the planning
              chaos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn" href="/packages">
                Explore catering <ArrowRight size={17} />
              </Link>
              <Link className="btn btn-outline" href="/register">
                Become a partner
              </Link>
            </div>
            <div className="mt-10 flex gap-7 text-sm">
              <div>
                <b className="block text-2xl">One place</b>
                <span className="muted">For your event</span>
              </div>
              <div>
                <b className="block text-2xl">Clear pricing</b>
                <span className="muted">No surprises</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rotate-3 rounded-[36px] bg-[#d5ef9b]" />
            <img
              className="relative h-105 w-full rounded-[30px] object-cover shadow-xl md:h-127.5"
              src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85"
              alt="Beautifully arranged catering table"
            />
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf2e9] text-[#176b4a]">
                  <ChefHat />
                </span>
                <div>
                  <b className="block text-sm">Made for your moment</b>
                  <span className="text-xs text-[#68766e]">
                    Weddings • Birthdays • Business
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="flex items-end justify-between">
            <div>
              <div className="eyebrow">Handpicked for you</div>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Featured packages
              </h2>
            </div>
            <Link
              href="/packages"
              className="hidden items-center gap-2 font-bold text-[#176b4a] sm:flex"
            >
              View all <ArrowRight size={17} />
            </Link>
          </div>
          {items.length ? (
            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((x: any) => (
                <PackageCard key={x._id} item={x} />
              ))}
            </div>
          ) : (
            <div className="mt-9 rounded-2xl border border-dashed border-[#cbd8ca] p-12 text-center">
              <ChefHat className="mx-auto text-[#176b4a]" />
              <h3 className="mt-3 font-bold">Packages are being prepared</h3>
              <p className="mt-1 text-sm text-[#68766e]">
                Check back soon for featured catering experiences.
              </p>
              <Link className="btn mt-5" href="/packages">
                Browse packages
              </Link>
            </div>
          )}
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container">
          <div className="text-center">
            <div className="eyebrow">Simple by design</div>
            <h2 className="mt-3 text-3xl font-black">
              Your event, sorted in four steps
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              {
                n: '01',
                t: 'Explore',
                d: 'Discover packages and menus that fit your event.',
                i: ChefHat,
              },
              {
                n: '02',
                t: 'Request',
                d: 'Share your date, location, guest count and needs.',
                i: CalendarCheck,
              },
              {
                n: '03',
                t: 'Celebrate',
                d: 'Your catering partner prepares and serves your event.',
                i: HeartHandshake,
              },
              {
                n: '04',
                t: 'Complete',
                d: 'Pay securely after the service is successfully delivered.',
                i: ShieldCheck,
              },
            ].map(s => (
              <div className="rounded-2xl bg-[#f7f7f1] p-6" key={s.n}>
                <div className="flex items-center justify-between">
                  <s.i className="text-[#176b4a]" size={26} />
                  <span className="text-sm font-black text-[#b7c7b7]">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-extrabold">{s.t}</h3>
                <p className="mt-2 text-sm leading-6 text-[#68766e]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container rounded-[30px] bg-[#176b4a] px-8 py-14 text-white md:px-14">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#d5ef9b]">
                For catering businesses
              </div>
              <h2 className="mt-3 text-3xl font-black">
                Bring your catering business to more tables.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                Manage packages, bookings and event progress from one dedicated
                workspace.
              </p>
            </div>
            <Link
              className="btn bg-[#d5ef9b] text-[#17231e] hover:bg-white"
              href="/register"
            >
              Join as a partner <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
