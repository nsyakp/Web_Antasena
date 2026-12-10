import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { DEFAULT_SECTIONS } from "../src/lib/about";

const prisma = new PrismaClient();
const img = (seed: string, w = 1600, h = 900) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

async function main() {
  /* ---------- Admin ---------- */
  const email = (process.env.ADMIN_EMAIL ?? "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMe!12345";
  if (password.length < 10) throw new Error("ADMIN_PASSWORD minimal 10 karakter");
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name: process.env.ADMIN_NAME ?? "Administrator",
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "ADMIN",
    },
  });

  /* ---------- Site settings (singleton) ---------- */
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      companyName: "PT Antasena",
      logoUrl: "/logo-antasena.png",
      heroHeadline: "Experience\nThe Antasena Way",
      heroBgImageUrl: img("hero-pipe-rig", 2400, 1400),
      servicesHeading: "Our Services",
      teamIntroHeading: "A team built on experience, trust and craft",
      teamIntroBody:
        "Our people combine decades of field experience with rigorous engineering. From the first survey to final commissioning, a single integrated team owns the outcome — planning thoughtfully, building safely and delivering what we promised.",
      address: "1200 Industrial Parkway, Suite 400\nHouston, TX 77001",
      phone: "+1 (555) 010-2030",
      email: "antasena.hddnusa@gmail.com",
      footerBgImageUrl: img("footer-skyline", 2400, 1200),
      copyrightText: "© Copyright 2026 PT Antasena HDD Nusantara. All Rights Reserved.",
      privacyPolicyText: "Data yang Anda kirimkan melalui formulir Contact digunakan hanya untuk keperluan komunikasi bisnis, tanggapan atas pertanyaan, dan layanan pelanggan. Kami menjaga kerahasiaan data Anda dan tidak menjual atau membagikannya kepada pihak ketiga tanpa dasar yang sah.",
    },
  });

  if ((await prisma.socialLink.count()) === 0) {
    await prisma.socialLink.createMany({
      data: [
        { platform: "Facebook", url: "https://www.facebook.com/share/1EEVUunUxf/?mibextid=wwXIfr", isActive: true, displayOrder: 0 },
        { platform: "TikTok", url: "https://www.tiktok.com/@antasena.hddnusa", isActive: true, displayOrder: 1 },
        { platform: "Instagram", url: "https://www.instagram.com/antasena.hddnusa?hvrq=Z3NnYWpvOWx0MXlr&utm_source=qr", isActive: true, displayOrder: 2 },
      ],
    });
  }

  /* ---------- Marquee ---------- */
  if ((await prisma.marqueeItem.count()) === 0) {
    await prisma.marqueeItem.createMany({
      data: [
        "Engineering the Future",
        "Beneath the Surface",
        "Precision Beneath the Surface",
        "Connecting a Better Tomorrow",
      ].map((text, i) => ({
        text,
        displayOrder: i,
        isActive: true,
      })),
    });
  }

  /* ---------- Services ---------- */
  const serviceSeed = [
    {
      title: "Horizontal Directional Drilling",
      slug: "horizontal-directional-drilling",
      shortDescription: "Steerable trenchless crossings for pipelines, conduit and utilities beneath rivers, roads and sensitive terrain.",
      iconName: "Drill",
      benefits: ["Minimal surface disruption", "Rivers, highways and rail crossings", "Pipe diameters up to 60 in"],
    },
    {
      title: "Direct Pipe Installation",
      slug: "direct-pipe-installation",
      shortDescription: "Single-pass excavation and pipe installation for challenging ground and long, precise alignments.",
      iconName: "Pipette",
      benefits: ["Single-pass installation", "Tight alignment tolerance", "Ideal for mixed geology"],
    },
    {
      title: "Integrated Engineering",
      slug: "integrated-engineering",
      shortDescription: "Feasibility, design, permitting and construction planning delivered by one accountable team.",
      iconName: "Ruler",
      benefits: ["Licensed in 27 states", "Geotechnical and hydraulic analysis", "Permitting support"],
    },
    {
      title: "Electrical Conduit Systems",
      slug: "electrical-conduit-systems",
      shortDescription: "Underground transmission and distribution conduit installed without open-cut disruption.",
      iconName: "Zap",
      benefits: ["Transmission up to 345kV", "Reduced right-of-way impact", "Thermal-backfill expertise"],
    },
  ];
  for (const [i, s] of serviceSeed.entries()) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        ...s,
        fullContent: `${s.shortDescription}\n\nOur crews and engineers work as one team from the first site walk to the final test, so risks are retired early and schedules hold.\n\nEvery scope includes documented quality hold points, daily safety planning and transparent reporting.`,
        heroImageUrl: img(`service-${s.slug}`),
        displayOrder: i,
      },
    });
  }
  const services = await prisma.service.findMany({ orderBy: { displayOrder: "asc" } });

  /* ---------- Projects ---------- */
  const projectSeed = [
    { title: "Shore Approach Direct Pipe Installation", slug: "shore-approach-direct-pipe", categoryLabel: "Direct Pipe", s: 1, featured: true, location: "Texas, USA",
      summary: "A record-length shore approach installed in a single pass beneath an environmentally sensitive coastline." },
    { title: "138kV Underground Transmission Line", slug: "138kv-underground-transmission", categoryLabel: "HDD", s: 3, featured: true, location: "Texas, USA",
      summary: "Electrical conduits seamlessly link two substations to increase reliability of an existing power grid." },
    { title: "69kV Underground Transmission Line", slug: "69kv-underground-transmission", categoryLabel: "HDD", s: 3, featured: true, location: "Oklahoma, USA",
      summary: "A twelve-crossing alignment completed under dense urban corridors with zero service interruptions." },
    { title: "River Force Main Crossing", slug: "river-force-main-crossing", categoryLabel: "HDD", s: 0, featured: true, location: "Louisiana, USA",
      summary: "A large-diameter force main installed beneath a flood-prone river in a single drill." },
    { title: "Gulf Refinery Utility Corridor", slug: "gulf-refinery-utility-corridor", categoryLabel: "HDD", s: 0, featured: false, location: "Texas, USA",
      summary: "Congested utility corridor crossings delivered inside an operating refinery." },
    { title: "Eagle River Water Main Crossing", slug: "eagle-river-water-main", categoryLabel: "HDD", s: 0, featured: false, location: "Colorado, USA",
      summary: "A planned trenchless crossing protects a sensitive river corridor while connecting regional water infrastructure." },
    { title: "Westfield Fiber Network Crossing", slug: "westfield-fiber-network", categoryLabel: "HDD", s: 0, featured: false, location: "Arizona, USA",
      summary: "A utility corridor installation routes communications conduit below active road and rail infrastructure." },
    { title: "Harbor Export Pipeline Installation", slug: "harbor-export-pipeline", categoryLabel: "Direct Pipe", s: 1, featured: false, location: "California, USA",
      summary: "A direct pipe shore approach connects an industrial terminal while minimizing surface disruption." },
    { title: "Bayou Shore Approach", slug: "bayou-shore-approach", categoryLabel: "Direct Pipe", s: 1, featured: false, location: "Louisiana, USA",
      summary: "A single-pass installation carries a large-diameter pipeline beneath a low-lying coastal approach." },
    { title: "Industrial Outfall Direct Pipe", slug: "industrial-outfall-direct-pipe", categoryLabel: "Direct Pipe", s: 1, featured: false, location: "Florida, USA",
      summary: "A direct pipe solution provides a controlled route for industrial outfall infrastructure near the shoreline." },
    { title: "River Crossing Feasibility & Design", slug: "river-crossing-feasibility-design", categoryLabel: "Engineering", s: 2, featured: false, location: "Oregon, USA",
      summary: "A multidisciplinary feasibility study evaluates geotechnical risks and constructible options for a river crossing." },
    { title: "Pipeline Route Engineering Program", slug: "pipeline-route-engineering", categoryLabel: "Engineering", s: 2, featured: false, location: "New Mexico, USA",
      summary: "Route engineering and design coordination align technical requirements, permitting needs and field constraints." },
    { title: "Geotechnical Investigation & Permitting", slug: "geotechnical-investigation-permitting", categoryLabel: "Engineering", s: 2, featured: false, location: "Washington, USA",
      summary: "Subsurface investigation and permitting support establish a reliable basis for infrastructure design." },
    { title: "Utility Corridor Design Package", slug: "utility-corridor-design-package", categoryLabel: "Engineering", s: 2, featured: false, location: "Nevada, USA",
      summary: "An integrated design package coordinates underground utilities, constructability reviews and project documentation." },
    { title: "345kV Grid Connection Conduits", slug: "345kv-grid-connection-conduits", categoryLabel: "Electrical", s: 3, featured: false, location: "New York, USA",
      summary: "High-voltage conduit infrastructure supports a grid connection with carefully coordinated underground routing." },
    { title: "Substation Interconnect Crossing", slug: "substation-interconnect-crossing", categoryLabel: "Electrical", s: 3, featured: false, location: "Georgia, USA",
      summary: "A trenchless interconnect route links critical substation infrastructure while reducing surface impacts." },
  ];
  for (const p of projectSeed) {
    const galleryImages = [img(`gallery-a-${p.slug}`), img(`gallery-b-${p.slug}`), img(`gallery-c-${p.slug}`)];
    const existing = await prisma.project.findUnique({
      where: { slug: p.slug },
      select: { galleryImages: true },
    });
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: Array.isArray(existing?.galleryImages) && existing.galleryImages.length >= 3 ? {} : { galleryImages },
      create: {
        serviceId: services[p.s].id,
        title: p.title,
        slug: p.slug,
        categoryLabel: p.categoryLabel,
        location: p.location,
        clientName: "Confidential Client",
        summary: p.summary,
        description: `${p.summary}\n\nThe project team completed detailed geotechnical investigation, pilot-hole design and a full contingency plan before mobilizing. Execution was monitored in real time against the design alignment.`,
        coverImageUrl: img(`project-${p.slug}`, 1200, 1600),
        galleryImages,
        isFeatured: p.featured,
        completionDate: new Date("2025-06-01"),
      },
    });
  }

  /* ---------- Metrics ---------- */
  if ((await prisma.companyMetric.count()) === 0) {
    await prisma.companyMetric.createMany({
      data: [
        { label: "Trenchless Crossings", valueNumber: 3309, suffix: "", displayOrder: 0 },
        { label: "Miles of Pipeline", valueNumber: 1134, suffix: "", displayOrder: 1 },
        { label: "Years of Experience", valueNumber: 35, suffix: "", displayOrder: 2 },
        { label: "Engineering-Licensed States", valueNumber: 27, suffix: "", displayOrder: 3 },
      ],
    });
  }

  /* ---------- Media ---------- */
  const catSeed = [
    { name: "Announcement", slug: "announcement" },
    { name: "Direct Pipe", slug: "direct-pipe" },
    { name: "HDD", slug: "hdd" },
    { name: "Corporate", slug: "corporate" },
  ];
  for (const c of catSeed) await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
  const cats = await prisma.category.findMany();
  const cat = (slug: string) => cats.find((c) => c.slug === slug)!.id;

  const articleSeed = [
    { title: "Thirty-Five Years of Directional Drilling", slug: "thirty-five-years", c: "announcement",
      excerpt: "Three and a half decades, thousands of crossings and one consistent approach: plan thoughtfully, build safely.",
      subtitle: "A legacy built on thoughtful planning and dependable delivery",
      content: "For 35 years, Antasena has worked on the infrastructure that connects communities and industry. Every project begins with careful evaluation of the ground, the route and the needs of the people who depend on the result.\n\nThe work has evolved alongside new methods and equipment, but the principles remain steady: listen closely, engineer responsibly and communicate clearly from planning through completion.\n\nOur teams continue to apply that experience to each new challenge, with a focus on safe work and reliable outcomes.",
      references: "Antasena company history and project records." },
    { title: "Benefits of the Direct Pipe Method", slug: "benefits-of-direct-pipe", c: "direct-pipe",
      excerpt: "Why single-pass installation is changing how owners approach difficult crossings.",
      subtitle: "A single-pass approach for demanding crossings",
      content: "Direct Pipe combines excavation and pipe installation in a controlled, single-pass operation. The method can be considered for shore approaches and other locations where ground conditions, access or environmental constraints make conventional approaches challenging.\n\nProject teams evaluate alignment, geotechnical information, pipe requirements and site constraints before selecting an installation method. This early coordination helps identify risks and develop a practical construction plan.\n\nThe right method depends on the specific project. Engineering review and site-specific investigation remain essential to achieving a safe, predictable installation.",
      references: "Antasena engineering and project records." },
    { title: "An Overview of Horizontal Directional Drilling", slug: "hdd-overview", c: "hdd",
      excerpt: "A practical primer on HDD methods, equipment and when to choose them.",
      subtitle: "Planning a trenchless route beneath sensitive ground",
      content: "Horizontal Directional Drilling installs underground utilities along a designed path while limiting surface disturbance. The process typically includes pilot-hole drilling, enlargement as required and pullback of the product pipe or conduit.\n\nSuccessful execution depends on a clear understanding of subsurface conditions, alignment tolerances, fluid management and the requirements of nearby infrastructure. Engineering and construction teams coordinate these factors before work begins.\n\nHDD is one option among several trenchless methods. A project-specific assessment helps determine whether it is appropriate for the location and required installation.",
      references: "Antasena HDD method statements and project records." },
    { title: "Safety Milestone Reached", slug: "safety-milestone", c: "announcement",
      excerpt: "One million consecutive hours without a lost-time incident.",
      subtitle: "A shared achievement across field and office teams",
      content: "This safety milestone reflects the everyday work of crews, supervisors and support teams who plan tasks carefully and speak up when conditions change. Safety is built through consistent preparation, clear communication and attention to the people performing the work.\n\nTeams review hazards before work starts, maintain active coordination throughout the shift and use lessons learned to improve future planning. These practices support a culture where everyone has a role in preventing incidents.\n\nAntasena remains focused on continuous improvement and on ensuring each person returns home safely.",
      references: "Antasena safety program records." },
  ];
  for (const [i, a] of articleSeed.entries()) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: {
        subtitle: a.subtitle,
        author: "Antasena Editorial Team",
        source: "PT Antasena",
        content: a.content,
        references: a.references,
      },
      create: {
        categoryId: cat(a.c),
        title: a.title,
        slug: a.slug,
        excerpt: a.excerpt,
        subtitle: a.subtitle,
        author: "Antasena Editorial Team",
        source: "PT Antasena",
        content: a.content,
        references: a.references,
        thumbnailUrl: img(`article-${a.slug}`, 1200, 700),
        isHighlighted: i < 3,
        publishedAt: new Date(Date.now() - i * 86_400_000 * 14),
      },
    });
  }

  /* ---------- Team ---------- */
  const team = [
    {
      fullName: "Alex Morgan",
      slug: "alex-morgan",
      position: "Chief Executive Officer",
      education: "B.S. in Civil Engineering, University of Texas",
      professionalExperience: "25+ years in civil engineering, infrastructure delivery and executive leadership.",
      joinedTeam: "2012",
      bio: "Alex Morgan leads Antasena with a practical understanding of complex infrastructure projects and a clear commitment to responsible growth. He has built high-performing teams around disciplined planning, transparent communication and accountable execution. Across more than two decades in the industry, Alex has guided major engineering programs from early feasibility through commissioning. His leadership connects technical ambition with safe delivery and lasting value for clients.",
      photoSeed: "team-0",
    },
    {
      fullName: "Priya Raman",
      slug: "priya-raman",
      position: "Chief Engineer",
      education: "M.S. in Geotechnical Engineering, University of California",
      professionalExperience: "18+ years in geotechnical engineering, trenchless construction and technical design.",
      joinedTeam: "2016",
      bio: "Priya Raman oversees Antasena's engineering approach across planning, design and field execution. Her work combines rigorous technical analysis with practical experience in challenging ground conditions and critical infrastructure crossings. Priya is known for bringing owners, engineers and construction teams together around clear, workable solutions. She continues to strengthen the company's engineering standards while mentoring the next generation of technical leaders.",
      photoSeed: "team-1",
    },
    {
      fullName: "Daniel Okafor",
      slug: "daniel-okafor",
      position: "Vice President, Operations",
      education: "B.S. in Mechanical Engineering, Texas A&M University",
      professionalExperience: "20+ years in field operations, project management and industrial construction.",
      joinedTeam: "2014",
      bio: "Daniel Okafor is responsible for translating approved engineering plans into dependable field performance. He has extensive experience leading multidisciplinary crews, coordinating equipment and maintaining strong project controls on demanding schedules. Daniel places particular emphasis on daily planning, frontline safety and open communication with clients and subcontractors. His operational leadership helps Antasena deliver precise, repeatable results while protecting crews and communities.",
      photoSeed: "team-2",
    },
    {
      fullName: "Sofia Lindqvist",
      slug: "sofia-lindqvist",
      position: "Director of Safety & Quality",
      education: "M.S. in Occupational Safety and Health, Colorado State University",
      professionalExperience: "16+ years in safety management, quality systems and industrial compliance.",
      joinedTeam: "2019",
      bio: "Sofia Lindqvist leads Antasena's integrated safety and quality programs across every active project. She develops practical systems that help crews identify risks early, verify work against project requirements and continuously improve field practices. Sofia has worked across industrial construction, utilities and infrastructure environments, bringing a consistent and people-focused approach to risk management. Her programs are designed to make sound decisions easier at every level of an operation.",
      photoSeed: "team-3",
    },
  ];
  for (const [i, member] of team.entries()) {
    await prisma.teamMember.upsert({
      where: { slug: member.slug },
      update: {
        fullName: member.fullName,
        position: member.position,
        education: member.education,
        professionalExperience: member.professionalExperience,
        joinedTeam: member.joinedTeam,
        bio: member.bio,
        displayOrder: i,
      },
      create: {
        fullName: member.fullName,
        slug: member.slug,
        position: member.position,
        education: member.education,
        professionalExperience: member.professionalExperience,
        joinedTeam: member.joinedTeam,
        bio: member.bio,
        photoUrl: img(member.photoSeed, 800, 1000),
        linkedinUrl: "",
        displayOrder: i,
      },
    });
  }

  /* ---------- About / Culture ---------- */
  for (const [key, v] of Object.entries(DEFAULT_SECTIONS)) {
    await prisma.pageSection.upsert({ where: { key }, update: {}, create: { key, ...v } });
  }

  /* ---------- Departments ---------- */
  if ((await prisma.department.count()) === 0) {
    await prisma.department.createMany({
      data: [
        { name: "General Inquiries", targetEmail: "hello@northline.example" },
        { name: "Business Development", targetEmail: "bd@northline.example" },
        { name: "Careers", targetEmail: "careers@northline.example" },
      ],
    });
  }

  console.log(`✔ Seed selesai. Login admin: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
