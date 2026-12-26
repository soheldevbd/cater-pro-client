"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";
import DashboardSidebar from "@/components/DashboardSidebar";

const homeByRole: Record<string, string> = {
  customer: "/dashboard/customer",
  manager: "/dashboard/manager",
  admin: "/dashboard/admin",
};

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const role = String((session?.user as any)?.role || "customer");
  const allowedPrefix = homeByRole[role] || homeByRole.customer;

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace(`/login?callbackURL=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!pathname.startsWith(allowedPrefix)) router.replace(allowedPrefix);
  }, [isPending, session, pathname, allowedPrefix, router]);

  if (isPending || !session?.user || !pathname.startsWith(allowedPrefix)) {
    return <div className="container grid min-h-[45vh] place-items-center py-12"><div className="card w-full max-w-md animate-pulse p-8 text-center text-sm text-[#68766e]">Verifying your account and workspace…</div></div>;
  }

  return <div className="container grid gap-7 py-8 md:grid-cols-[230px_1fr]"><DashboardSidebar /><section className="min-w-0">{children}</section></div>;
}
