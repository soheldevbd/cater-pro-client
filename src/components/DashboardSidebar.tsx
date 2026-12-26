"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarDays, Package, Users, Wallet, Tags, UserCircle, CalendarCheck, CreditCard } from "lucide-react";
import { authClient } from "@/lib/auth";

type Role = "customer" | "manager" | "admin";
const navigation: Record<Role, { href: string; label: string; icon: any }[]> = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/customer/bookings", label: "My bookings", icon: CalendarDays },
    { href: "/packages", label: "Explore packages", icon: Package },
    { href: "/dashboard/customer/profile", label: "Profile", icon: UserCircle },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager/packages", label: "Manage packages", icon: Package },
    { href: "/dashboard/manager/bookings", label: "Booking requests", icon: Users },
    { href: "/dashboard/manager/events", label: "Events", icon: CalendarCheck },
    { href: "/dashboard/manager/payments", label: "Payments", icon: Wallet },
    { href: "/dashboard/manager/profile", label: "Business profile", icon: UserCircle },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Users & managers", icon: Users },
    { href: "/dashboard/admin/categories", label: "Categories", icon: Tags },
    { href: "/dashboard/admin/packages", label: "All packages", icon: Package },
    { href: "/dashboard/admin/bookings", label: "All bookings", icon: CalendarDays },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
  ],
};

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const role = ((session?.user as any)?.role || "customer") as Role;
  const items = navigation[role] || navigation.customer;
  return <aside className="card h-fit p-4">
    <div className="px-3 py-3 text-xs font-black uppercase tracking-widest text-[#68766e]">{isPending ? "Loading workspace" : `${role} workspace`}</div>
    <nav className="grid gap-1">{items.map(({ href, label, icon: Icon }) => {
      const active = pathname === href || (href !== "/dashboard/customer" && pathname.startsWith(href + "/"));
      return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`my-0.5 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${active ? "bg-[#eaf2e9] text-[#176b4a]" : "hover:bg-[#eaf2e9] hover:text-[#176b4a]"}`}><Icon size={17} />{label}</Link>;
    })}</nav>
  </aside>;
}
