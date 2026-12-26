import Link from "next/link";
import { UtensilsCrossed, Mail, MapPin, Phone } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-[#14251d] py-14 text-white">
      <div className="container grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 text-xl font-black">
            <UtensilsCrossed /> CaterPro.
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
            Thoughtful catering for meaningful gatherings. Discover trusted catering partners, choose a package, and manage your event in one place.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/65">
            <Link href="/packages">Catering Services</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Get in touch</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/65">
            <span className="flex gap-2"><Mail size={16} /> hello@caterpro.example</span>
            <span className="flex gap-2"><Phone size={16} /> +880 1700-000000</span>
            <span className="flex gap-2"><MapPin size={16} /> Dhaka, Bangladesh</span>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="container mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
        © {new Date().getFullYear()} CaterPro. All rights reserved.
      </div>
    </footer>
  );
}
