'use client';
import { useEffect, useState } from 'react';
import PackageCard from '@/components/PackageCard';
import { Search, SlidersHorizontal } from 'lucide-react';
const API = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
export default function Packages() {
  const [items, setItems] = useState<any[]>([]),
    [search, S] = useState(''),
    [category, C] = useState(''),
    [min, M] = useState(''),
    [max, X] = useState(''),
    [sort, O] = useState('low'),
    [page, P] = useState(1),
    [pages, PS] = useState(1),
    [total, T] = useState(0),
    [loading, L] = useState(true);
  useEffect(() => {
    let active = true;
    L(true);
    const q = new URLSearchParams({ page: String(page), limit: '9', sort });
    if (search) q.set('search', search);
    if (category) q.set('category', category);
    if (min) q.set('minPrice', min);
    if (max) q.set('maxPrice', max);
    fetch(`${API}/api/packages?${q}`)
      .then(r => r.json())
      .then(d => {
        if (active) {
          setItems(d.items || []);
          PS(d.pages || 1);
          T(d.total || 0);
        }
      })
      .catch(() => setItems([]))
      .finally(() => active && L(false));
    return () => {
      active = false;
    };
  }, [search, category, min, max, sort, page]);
  return (
    <main className="container py-14">
      <div className="eyebrow">Find your perfect menu</div>
      <h1 className="mt-3 text-4xl font-black">Catering packages</h1>
      <p className="mt-3 text-[#68766e]">
        Explore menus made for gatherings big and small.
      </p>
      <div className="mt-8 grid gap-3 rounded-2xl border border-[#e5eae2] bg-white p-4 md:grid-cols-5">
        <label className="relative md:col-span-2">
          <Search
            className="absolute left-3 top-3.5 text-[#68766e]"
            size={17}
          />
          <input
            className="field pl-10"
            placeholder="Search package name"
            value={search}
            onChange={e => {
              S(e.target.value);
              P(1);
            }}
          />
        </label>
        <input
          className="field"
          type="number"
          min="0"
          placeholder="Min ৳ / person"
          value={min}
          onChange={e => {
            M(e.target.value);
            P(1);
          }}
        />
        <input
          className="field"
          type="number"
          min="0"
          placeholder="Max ৳ / person"
          value={max}
          onChange={e => {
            X(e.target.value);
            P(1);
          }}
        />
        <select
          className="field"
          value={sort}
          onChange={e => O(e.target.value)}
        >
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>
      <div className="mt-5 flex items-center justify-between text-sm text-[#68766e]">
        <span>{total} packages available</span>
        <button
          onClick={() => {
            S('');
            C('');
            M('');
            X('');
            O('low');
            P(1);
          }}
          className="font-bold text-[#176b4a]"
        >
          Clear filters
        </button>
      </div>
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              className="h-80 animate-pulse rounded-2xl bg-[#e8ece5]"
              key={i}
            />
          ))}
        </div>
      ) : items.length ? (
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(x => (
            <PackageCard key={x._id} item={x} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed p-14 text-center text-[#68766e]">
          No packages match these filters.
        </div>
      )}
      <div className="mt-9 flex items-center justify-center gap-4">
        <button
          disabled={page <= 1}
          onClick={() => P(page - 1)}
          className="btn btn-outline disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-sm">
          Page {page} of {pages}
        </span>
        <button
          disabled={page >= pages}
          onClick={() => P(page + 1)}
          className="btn btn-outline disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </main>
  );
}
