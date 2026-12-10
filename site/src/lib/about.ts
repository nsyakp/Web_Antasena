export type SectionDef = {
  key: string;
  group: "overview" | "mission" | "core-values" | "commitment" | "culture";
  label: string;
  hasImage: boolean;
  titleLabel: string;
  bodyLabel: string;
};

export const SECTION_DEFS: SectionDef[] = [
  { key: "about-intro", group: "overview", label: "About Us", hasImage: false, titleLabel: "Heading", bodyLabel: "Body" },
  { key: "about-vision", group: "overview", label: "Our Vision", hasImage: false, titleLabel: "Heading", bodyLabel: "Body" },
  { key: "about-mission-deliver-excellence", group: "mission", label: "Deliver Excellence", hasImage: false, titleLabel: "Mission title", bodyLabel: "Mission statement" },
  { key: "about-mission-drive-innovation", group: "mission", label: "Drive Innovation", hasImage: false, titleLabel: "Mission title", bodyLabel: "Mission statement" },
  { key: "about-mission-safety-quality", group: "mission", label: "Prioritize Safety and Quality", hasImage: false, titleLabel: "Mission title", bodyLabel: "Mission statement" },
  { key: "about-mission-professional-expertise", group: "mission", label: "Develop Professional Expertise", hasImage: false, titleLabel: "Mission title", bodyLabel: "Mission statement" },
  { key: "about-mission-partnerships", group: "mission", label: "Build Lasting Partnerships", hasImage: false, titleLabel: "Mission title", bodyLabel: "Mission statement" },
  { key: "about-mission-sustainable-infrastructure", group: "mission", label: "Support Sustainable Infrastructure", hasImage: false, titleLabel: "Mission title", bodyLabel: "Mission statement" },
  { key: "about-history", group: "overview", label: "History", hasImage: true, titleLabel: "Heading", bodyLabel: "Body" },
  { key: "about-core-values-intro", group: "core-values", label: "Our Core Values — Heading & Subtitle", hasImage: false, titleLabel: "Heading", bodyLabel: "Subtitle" },
  { key: "about-core-value-professionalism", group: "core-values", label: "Professionalism", hasImage: false, titleLabel: "Value title", bodyLabel: "Value description" },
  { key: "about-core-value-precision", group: "core-values", label: "Precision", hasImage: false, titleLabel: "Value title", bodyLabel: "Value description" },
  { key: "about-core-value-safety", group: "core-values", label: "Safety", hasImage: false, titleLabel: "Value title", bodyLabel: "Value description" },
  { key: "about-core-value-innovation", group: "core-values", label: "Innovation", hasImage: false, titleLabel: "Value title", bodyLabel: "Value description" },
  { key: "about-core-value-reliability", group: "core-values", label: "Reliability", hasImage: false, titleLabel: "Value title", bodyLabel: "Value description" },
  { key: "about-core-value-sustainability", group: "core-values", label: "Sustainability", hasImage: false, titleLabel: "Value title", bodyLabel: "Value description" },
  { key: "about-commitment", group: "commitment", label: "Our Commitment", hasImage: false, titleLabel: "Heading", bodyLabel: "Subtitle and body (blank line separates them)" },
  { key: "culture-safety", group: "culture", label: "Safety Initiatives", hasImage: true, titleLabel: "Heading", bodyLabel: "Body" },
  { key: "culture-quote", group: "culture", label: "Employee Quote Banner", hasImage: false, titleLabel: "Name & role (attribution)", bodyLabel: "Quote" },
];

export const DEFAULT_SECTIONS: Record<string, { title: string; body: string; imageUrl: string; displayOrder: number }> = {
  "about-intro": {
    title: "About Us",
    body: "PT Antasena HDD Nusantara is an Indonesian construction and engineering company specializing in Horizontal Directional Drilling (HDD) technology and underground infrastructure solutions. We are committed to delivering reliable, efficient, and innovative solutions for the development of underground utility networks and infrastructure projects. Through the application of advanced drilling technology, technical expertise, and professional project management, we strive to meet the evolving demands of the construction and infrastructure industries. Our approach is built on precision, operational excellence, and a strong commitment to safety and quality. We believe that every successful infrastructure project begins with careful planning, technical accuracy, and a dedication to delivering the best possible results. At Antasena, we do more than build underground infrastructure. We create connections that support progress, strengthen communities, and contribute to a more sustainable future.",
    imageUrl: "",
    displayOrder: 0,
  },
  "about-vision": {
    title: "Our Vision",
    body: "To become a trusted and leading Horizontal Directional Drilling and underground infrastructure solutions provider in Indonesia, recognized for technical excellence, innovation, reliability, and sustainable project delivery.",
    imageUrl: "",
    displayOrder: 1,
  },
  "about-mission-deliver-excellence": {
    title: "Deliver Excellence",
    body: "Provide high-quality construction and HDD services through precise execution, professional standards, and effective project management.",
    imageUrl: "",
    displayOrder: 2,
  },
  "about-mission-drive-innovation": {
    title: "Drive Innovation",
    body: "Embrace advanced technology and engineering practices to deliver efficient, reliable, and innovative infrastructure solutions.",
    imageUrl: "",
    displayOrder: 3,
  },
  "about-mission-safety-quality": {
    title: "Prioritize Safety and Quality",
    body: "Maintain the highest commitment to occupational health, safety, environmental responsibility, and quality assurance in every project.",
    imageUrl: "",
    displayOrder: 4,
  },
  "about-mission-professional-expertise": {
    title: "Develop Professional Expertise",
    body: "Strengthen human resources through continuous learning, technical development, and a culture of professionalism.",
    imageUrl: "",
    displayOrder: 5,
  },
  "about-mission-partnerships": {
    title: "Build Lasting Partnerships",
    body: "Establish strong, transparent, and mutually beneficial relationships with clients, business partners, and stakeholders.",
    imageUrl: "",
    displayOrder: 6,
  },
  "about-mission-sustainable-infrastructure": {
    title: "Support Sustainable Infrastructure",
    body: "Contribute to responsible infrastructure development through efficient construction methods and environmentally conscious practices.",
    imageUrl: "",
    displayOrder: 7,
  },
  "about-core-values-intro": {
    title: "Our Core Values",
    body: "The Principles Behind Every Project",
    imageUrl: "",
    displayOrder: 9,
  },
  "about-core-value-professionalism": {
    title: "Professionalism",
    body: "We uphold integrity, accountability, and professional standards in every aspect of our work.",
    imageUrl: "",
    displayOrder: 10,
  },
  "about-core-value-precision": {
    title: "Precision",
    body: "We emphasize technical accuracy and attention to detail throughout every project phase.",
    imageUrl: "",
    displayOrder: 11,
  },
  "about-core-value-safety": {
    title: "Safety",
    body: "We place occupational health and safety at the center of our operational activities.",
    imageUrl: "",
    displayOrder: 12,
  },
  "about-core-value-innovation": {
    title: "Innovation",
    body: "We continuously pursue better technologies and smarter construction solutions.",
    imageUrl: "",
    displayOrder: 13,
  },
  "about-core-value-reliability": {
    title: "Reliability",
    body: "We are committed to delivering dependable services and building lasting trust.",
    imageUrl: "",
    displayOrder: 14,
  },
  "about-core-value-sustainability": {
    title: "Sustainability",
    body: "We support responsible infrastructure development with consideration for the environment and future generations.",
    imageUrl: "",
    displayOrder: 15,
  },
  "about-commitment": {
    title: "Our Commitment",
    body: "Building Connections. Enabling Progress.\n\nAt PT Antasena HDD Nusantara, we understand that infrastructure is more than physical construction. It is the foundation that connects industries, communities, and opportunities. Through engineering precision, professional execution, and a commitment to continuous improvement, we strive to deliver solutions that create lasting value for our clients and contribute to Indonesia's infrastructure development. We drill the connections that build tomorrow.",
    imageUrl: "",
    displayOrder: 16,
  },
  "about-history": {
    title: "Our History",
    body: "Founded on a single machine and a conviction that infrastructure should be built with patience, we have grown into a multidisciplinary team delivering complex crossings across the country.\n\nEvery project since has added to a shared library of method, data and lessons.",
    imageUrl: "https://picsum.photos/seed/history-industrial/1600/900",
    displayOrder: 8,
  },
  "culture-safety": {
    title: "Safety Initiatives",
    body: "Everyone has stop-work authority. Daily planning, near-miss reporting and peer coaching keep our crews and communities safe.\n\nSafety performance is reviewed at the executive level every month.",
    imageUrl: "https://picsum.photos/seed/safety-industrial/1600/900",
    displayOrder: 17,
  },
  "culture-quote": {
    title: "Field Operations Lead",
    body: "I came for the machines and stayed for the people. We solve hard problems together, and we go home safe every night.",
    imageUrl: "",
    displayOrder: 18,
  },
};
