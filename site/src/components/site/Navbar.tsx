"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavService = { title: string; slug: string };

const ABOUT_LINKS = [
  { href: "/about/overview", label: "Overview" },
  { href: "/about/culture", label: "Culture" },
  { href: "/about/our-team", label: "Our Team" },
];

export function Navbar({
  companyName,
  logoUrl,
  services,
}: {
  companyName: string;
  logoUrl: string;
  services: NavService[];
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<"about" | "services" | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mAcc, setMAcc] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMAcc(null);
    setOpen(null);
  }, [pathname]);

  const solid = !isHome || scrolled || open !== null || menuOpen;

  const linkCls =
    "text-xs uppercase tracking-[0.2em] text-white/90 transition-colors hover:text-white py-8 inline-flex items-center gap-1";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "bg-ink/95 backdrop-blur-sm" : "bg-ink/40 backdrop-blur-[2px] md:bg-transparent md:backdrop-blur-0",
      )}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:h-24 md:px-12">
        <Link href="/" aria-label={`${companyName} home`} className="flex items-center">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={companyName} className="h-9 w-auto brightness-0 invert md:h-11" />
          ) : (
            <span className="text-2xl font-medium lowercase tracking-tight text-white md:text-3xl">{companyName}</span>
          )}
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
          <button
            type="button"
            className={linkCls}
            onMouseEnter={() => setOpen("about")}
            onFocus={() => setOpen("about")}
            aria-expanded={open === "about"}
          >
            About <ChevronDown size={14} strokeWidth={1.25} />
          </button>
          <button
            type="button"
            className={linkCls}
            onMouseEnter={() => setOpen("services")}
            onFocus={() => setOpen("services")}
            onClick={() => setOpen("services")}
            aria-expanded={open === "services"}
          >
            Services <ChevronDown size={14} strokeWidth={1.25} />
          </button>
          <Link href="/media" className={linkCls} onMouseEnter={() => setOpen(null)}>
            Media
          </Link>
          <Link href="/articles" className={linkCls} onMouseEnter={() => setOpen(null)}>
            Articles
          </Link>
          <Link href="/projects" className={linkCls} onMouseEnter={() => setOpen(null)}>
            Projects
          </Link>
          <Link
            href="/#contact"
            className="bg-accent px-7 py-4 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:bg-accent-dark"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="p-2 text-white md:hidden"
          onClick={() => {
            setMenuOpen((current) => !current);
            setMAcc(null);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={26} strokeWidth={1.25} /> : <Menu size={26} strokeWidth={1.25} />}
        </button>
      </div>

      {/* Mega dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full hidden border-b-[3px] border-accent bg-charcoal/95 backdrop-blur-md md:block"
          >
            <ul className="mx-auto grid max-w-[1400px] grid-cols-3 gap-x-10 gap-y-1 px-12 py-8">
              {(open === "about"
                ? ABOUT_LINKS.map((l) => ({ href: l.href, label: l.label }))
                : services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))
              ).map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between border-b border-white/10 py-3 text-sm font-light text-white/80 transition-colors hover:text-white"
                  >
                    {l.label}
                    <span className="text-accent transition-transform group-hover:translate-x-1">&gt;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full z-[60] border-b-[3px] border-accent bg-ink shadow-lg md:hidden"
          >
            <nav className="mx-auto max-w-[1400px] px-6 py-2" aria-label="Mobile" id="mobile-navigation">
              {[
                { id: "about", label: "About", links: ABOUT_LINKS.map((l) => ({ href: l.href, label: l.label })) },
                { id: "services", label: "Services", links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })) },
              ].map((g) => (
                <div key={g.id} className="border-b border-white/10">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-3.5 text-sm uppercase tracking-[0.2em] text-white"
                    onClick={() => setMAcc(mAcc === g.id ? null : g.id)}
                    aria-expanded={mAcc === g.id}
                    aria-controls={`mobile-${g.id}-links`}
                  >
                    {g.label}
                    <ChevronDown size={18} strokeWidth={1.25} className={cn("transition-transform", mAcc === g.id && "rotate-180")} />
                  </button>
                  {mAcc === g.id && (
                    <ul
                      id={`mobile-${g.id}-links`}
                      className={cn("pb-3 pl-3", g.id === "services" && "grid grid-cols-2 gap-x-4")}
                    >
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={() => setMenuOpen(false)}
                            className={cn(
                              "block py-2 text-sm font-light text-white/70",
                              g.id === "services" && "text-xs",
                            )}
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-x-4">
                {[
                  { href: "/media", label: "Media" },
                  { href: "/articles", label: "Articles" },
                  { href: "/projects", label: "Projects" },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-white/10 py-3 text-sm uppercase tracking-[0.2em] text-white"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 bg-accent px-6 py-4 text-center text-xs uppercase tracking-[0.2em] text-ink"
              >
                Contact
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
