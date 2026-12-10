import Link from "next/link";
import { Img } from "@/components/Img";
import { cn } from "@/lib/utils";
import { ContactForm } from "./ContactForm";

function SocialIcon({ platform, className = "" }: { platform: string; className?: string }) {
  const props = { viewBox: "0 0 24 24", className: cn("h-7 w-7 md:h-8 md:w-8", className), "aria-hidden": true };
  if (platform === "Facebook") return <svg {...props} viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z" transform="translate(-2.4 -2) scale(1.2)" /></svg>;
  if (platform === "Instagram") return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>;
  if (platform === "LinkedIn") return <svg {...props} viewBox="0 0 24 24"><path fill="currentColor" d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1c.5-.9 1.6-2 3.4-2 3.6 0 4.3 2.3 4.3 5.3v6.6h-3.4v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.9H9V9Z" /></svg>;
  if (platform === "YouTube") return <svg {...props} viewBox="0 0 24 24"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>;
  if (platform === "X") return <svg {...props} viewBox="0 0 24 24"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 17.9h1.7L7.4 4H5.6l12.2 15.9Z" /></svg>;
  if (platform === "TikTok") return <svg {...props} viewBox="0 0 24 24"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.06 1.75 4.12 1.12 1.07 2.7 1.57 4.24 1.75v4.02c-1.44-.05-2.88-.35-4.2-.96-.58-.26-1.13-.6-1.66-.94-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.8-1.35 3.96-1.3 1.92-3.55 3.17-5.88 3.21-1.43.08-2.86-.31-4.08-1.05-2.02-1.21-3.41-3.42-3.62-5.77-.03-.5-.04-1 .01-1.5.18-1.9 1.12-3.72 2.6-4.93 1.67-1.42 4-2.1 6.17-1.7.02 1.48-.04 2.96-.04 4.44-.99-.32-2.14-.23-3.01.35-.64.42-1.12 1.08-1.28 1.83-.13.52-.1 1.08.06 1.59.4 1.26 1.72 2.1 3.04 1.98.88-.02 1.72-.51 2.18-1.26.15-.26.29-.53.36-.83.18-1.11.11-2.23.12-3.35.01-7.88-.02-9.17-.01-9.67Z" /></svg>;
  return null;
}

export function Footer({
  settings,
  departments,
  socialLinks,
}: {
  settings: { companyName: string; logoUrl: string; address: string; phone: string; email: string; footerBgImageUrl: string; copyrightText: string };
  departments: { id: string; name: string }[];
  socialLinks: { id: string; platform: string; url: string; isActive: boolean; displayOrder: number }[];
}) {
  return (
    <footer id="contact" className="relative overflow-x-hidden bg-ink text-white">
      <Img src={settings.footerBgImageUrl} alt="" sizes="100vw" className="opacity-25" />
      <div className="absolute inset-0 bg-ink/70" aria-hidden />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-6 py-20 md:grid-cols-12 md:px-12 md:py-28">
        <div className="md:col-span-3">
          {settings.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={settings.logoUrl} alt={settings.companyName} className="mb-8 h-10 w-auto brightness-0 invert" />
          ) : (
            <p className="mb-8 text-3xl font-medium lowercase">{settings.companyName}</p>
          )}
          <address className="whitespace-pre-line text-sm not-italic leading-relaxed text-white/80">{settings.address}</address>
          <p className="mt-5 text-sm text-white/80">
            <a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} className="hover:text-white">{settings.phone}</a>
          </p>
          <p className="text-sm text-white/80">
            <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
          </p>
        </div>

        <div className="md:col-span-6">
          <ContactForm departments={departments} phone={settings.phone} email={settings.email} />
        </div>

        <nav className="md:col-span-3 md:pl-10" aria-label="Footer">
          <ul className="space-y-4 text-xs uppercase tracking-[0.2em]">
            {[
              ["About us", "/about/overview"],
              ["Culture", "/about/culture"],
              ["Media", "/media"],
              ["Articles", "/articles"],
              ["Projects", "/projects"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-white/80 transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/10 bg-white px-6 py-8 text-center">
        {socialLinks.filter((link) => link.isActive && link.url).length > 0 && (
          <div className="mx-auto mb-5 flex max-w-[700px] justify-center gap-3 border-b border-[#0E305D]/15 pb-5 md:gap-5" aria-label="Social media">
            {socialLinks
              .filter((link) => link.isActive && link.url)
              .map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                  className="flex h-12 w-12 items-center justify-center text-[#0E305D] transition-colors duration-200 hover:text-[#EB8624] focus-visible:text-[#EB8624]"
                >
                  <SocialIcon platform={link.platform} />
                </a>
              ))}
          </div>
        )}
        <p className="text-xs leading-relaxed text-[#666666]">{settings.copyrightText}</p>
        <Link href="/privacy-policy" className="mt-3 inline-block text-xs text-[#666666] underline-offset-4 transition-colors hover:text-[#EB8624] hover:underline">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
