"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";

type NavItem = { href: string; label: string };

export function MobileAdminNav({
  items,
  logoutAction,
}: {
  items: NavItem[];
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className="flex items-center gap-2 p-2 text-white md:hidden"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close admin menu" : "Open admin menu"}
        aria-expanded={open}
        aria-controls="mobile-admin-menu"
      >
        {open ? <X size={24} strokeWidth={1.25} /> : <Menu size={24} strokeWidth={1.25} />}
        <span className="text-[10px] uppercase tracking-[0.16em]">Menu</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-admin-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full z-[60] border-b-[3px] border-accent bg-ink shadow-lg md:hidden"
          >
            <nav className="mx-auto grid max-w-[1400px] grid-cols-2 gap-1 px-5 py-3" aria-label="Mobile admin">
              {items.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center border-b border-white/10 px-2 py-2 text-[10px] uppercase tracking-[0.12em] text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-2 border-t border-white/10 px-5 py-3">
              <Link
                href="/"
                target="_blank"
                onClick={() => setOpen(false)}
                className="flex min-h-10 items-center gap-2 px-2 text-[10px] uppercase tracking-[0.12em] text-white/70 hover:text-white"
              >
                <ExternalLink size={15} strokeWidth={1.25} /> View site
              </Link>
              <form action={logoutAction} onSubmit={() => setOpen(false)}>
                <button className="flex min-h-10 w-full items-center gap-2 px-2 text-left text-[10px] uppercase tracking-[0.12em] text-white/70 hover:text-white">
                  <LogOut size={15} strokeWidth={1.25} /> Sign out
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
