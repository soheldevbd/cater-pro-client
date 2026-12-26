'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, UtensilsCrossed, ChevronDown } from 'lucide-react';
import { authClient } from '@/lib/auth';
export default function Navbar() {
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const user = session?.user as any;
  return (
    <header className="sticky top-0 z-40 border-b border-[#e8ece5] bg-[#f7f7f1]/90 backdrop-blur">
      <div className="container flex h-19 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-black text-xl">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#176b4a] text-white">
            <UtensilsCrossed size={21} />
          </span>
          Cater<span className="text-[#176b4a]">Pro.</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <Link href="/">Home</Link>
          <Link href="/packages">Catering Services</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                className="btn btn-outline"
                href={
                  user.role === 'admin'
                    ? '/dashboard/admin'
                    : user.role === 'manager'
                      ? '/dashboard/manager'
                      : '/dashboard/customer'
                }
              >
                Dashboard
              </Link>
              <button className="btn" onClick={() => authClient.signOut()}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline" href="/login">
                Login
              </Link>
              <Link className="btn" href="/register">
                Get Started
              </Link>
            </>
          )}
        </div>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="container grid gap-4 pb-5 md:hidden">
          <Link onClick={() => setOpen(false)} href="/packages">
            Catering Services
          </Link>
          <Link onClick={() => setOpen(false)} href="/about">
            About Us
          </Link>
          <Link onClick={() => setOpen(false)} href="/contact">
            Contact
          </Link>
          {user ? (
            <Link href="/dashboard/customer">Dashboard</Link>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
