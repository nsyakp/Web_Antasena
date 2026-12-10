import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { RefreshOnFocus } from "@/components/site/RefreshOnFocus";
import { prisma } from "@/lib/db";
import { getDepartments, getServices, getSettings } from "@/lib/queries";

// Selalu data terbaru dari DB; revalidatePath dipanggil pada setiap mutasi admin.
export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services, departments, socialLinks] = await Promise.all([
    getSettings(),
    getServices(),
    getDepartments(),
    prisma.socialLink.findMany({ where: { isActive: true }, orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }] }),
  ]);
  const footerSocialLinks = socialLinks.length > 0
    ? socialLinks
    : [
        { id: "facebook", platform: "Facebook", url: "https://www.facebook.com/share/1EEVUunUxf/?mibextid=wwXIfr", isActive: true, displayOrder: 0 },
        { id: "tiktok", platform: "TikTok", url: "https://www.tiktok.com/@antasena.hddnusa", isActive: true, displayOrder: 1 },
        { id: "instagram", platform: "Instagram", url: "https://www.instagram.com/antasena.hddnusa?hvrq=Z3NnYWpvOWx0MXlr&utm_source=qr", isActive: true, displayOrder: 2 },
      ];
  return (
    <>
      <RefreshOnFocus />
      <Navbar
        companyName={settings.companyName}
        logoUrl={settings.logoUrl}
        services={services.map((s) => ({ title: s.title, slug: s.slug }))}
      />
      <main>{children}</main>
      <Footer settings={settings} departments={departments} socialLinks={footerSocialLinks} />
    </>
  );
}
