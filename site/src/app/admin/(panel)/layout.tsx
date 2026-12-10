import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Briefcase, ExternalLink, FileText, Gauge, Inbox, LayoutDashboard, LogOut, Newspaper, Settings, SlidersHorizontal, Users, Wrench,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { logout } from "@/actions/auth";
import { MobileAdminNav } from "@/components/admin/MobileAdminNav";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/hero-settings", label: "Hero & Global", icon: SlidersHorizontal },
  { href: "/admin/about-settings", label: "About & Culture", icon: FileText },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/metrics", label: "Metrics", icon: Gauge },
  { href: "/admin/media", label: "Media", icon: Newspaper },
  { href: "/admin/articles", label: "Articles", icon: Newspaper },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/account", label: "Admin Account", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-paper md:flex">
      <aside className="bg-ink text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:overflow-y-auto">
        <div className="relative flex h-20 items-center justify-between border-b border-white/10 px-5 md:block md:h-auto md:py-5">
          <p className="text-lg font-light">CMS <span className="text-accent">&gt;</span></p>
          <p className="hidden truncate text-[11px] text-white/50 md:mt-1 md:block">{session.email}</p>
          <MobileAdminNav items={NAV.map(({ href, label }) => ({ href, label }))} logoutAction={logout} />
        </div>
        <nav className="hidden md:block md:py-3" aria-label="Admin">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex shrink-0 items-center gap-3 border-l-2 border-transparent px-5 py-3 text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-accent hover:bg-white/5 hover:text-white"
            >
              <Icon size={16} strokeWidth={1.25} /> {label}
            </Link>
          ))}
        </nav>
        <div className="hidden border-t border-white/10 p-3 md:mt-4 md:block">
          <Link href="/" target="_blank" className="flex items-center gap-3 px-2 py-3 text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white">
            <ExternalLink size={16} strokeWidth={1.25} /> View site
          </Link>
          <form action={logout}>
            <button className="flex w-full items-center gap-3 px-2 py-3 text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white">
              <LogOut size={16} strokeWidth={1.25} /> Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
