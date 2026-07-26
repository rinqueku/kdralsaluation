import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import industrial from "@/assets/project-industrial.jpg";
import renoAfter from "@/assets/reno-after.jpg";
import renoBefore from "@/assets/reno-before.jpg";

export type ProjectCategory = "Residential" | "Commercial" | "Renovation";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  cover: string;
  before?: string;
  after?: string;
  scope: string;
  timeline: string;
  challenge: string;
  result: string;
};

export const projects: Project[] = [
  {
    id: "bukit-tunku-residence",
    title: "Bukit Tunku Private Residence",
    category: "Residential",
    location: "Kuala Lumpur",
    year: "2025",
    cover: residential,
    scope: "New-build 2-storey bungalow, 8,400 sqft, structural + M&E + fit-out",
    timeline: "14 months",
    challenge:
      "Sloped hillside site with limited road access required custom retaining walls and phased material staging.",
    result:
      "Delivered on schedule with a fully custom facade, integrated smart-home M&E, and zero safety incidents across 42,000 man-hours.",
  },
  {
    id: "damansara-corporate-tower",
    title: "Damansara Corporate Tower",
    category: "Commercial",
    location: "Petaling Jaya",
    year: "2024",
    cover: commercial,
    scope: "12-storey Grade-A office tower, curtain wall facade, GBI-certified",
    timeline: "26 months",
    challenge:
      "Aggressive completion window with an active adjacent site required tight logistics and off-hours crane operations.",
    result:
      "Handed over one month ahead of schedule, achieved GBI Gold certification, 100% BOMBA compliance on first inspection.",
  },
  {
    id: "seri-hartamas-kitchen",
    title: "Seri Hartamas Kitchen Transformation",
    category: "Renovation",
    location: "Kuala Lumpur",
    year: "2025",
    cover: renoAfter,
    before: renoBefore,
    after: renoAfter,
    scope: "Full kitchen tear-out and rebuild, marble island, integrated appliances",
    timeline: "8 weeks",
    challenge:
      "Occupied home renovation with strict dust and noise controls during weekday office hours.",
    result:
      "Delivered a client-designed marble-island kitchen inside 8 weeks with owners remaining in residence throughout.",
  },
  {
    id: "shah-alam-warehouse",
    title: "Shah Alam Distribution Facility",
    category: "Commercial",
    location: "Shah Alam",
    year: "2023",
    cover: industrial,
    scope: "Steel-frame warehouse, 92,000 sqft, loading bays, ancillary office",
    timeline: "11 months",
    challenge:
      "Soft-soil site required piling redesign midway; tight tenant fit-out deadline could not slip.",
    result:
      "Value-engineered a shallower pile solution and recovered the schedule with a two-shift rotation.",
  },
  {
    id: "tropicana-townhouses",
    title: "Tropicana Townhouse Cluster",
    category: "Residential",
    location: "Petaling Jaya",
    year: "2024",
    cover: residential,
    scope: "18-unit gated townhouse cluster with shared amenity deck",
    timeline: "20 months",
    challenge:
      "Standardizing quality across 18 units while allowing per-buyer interior variations.",
    result:
      "Delivered every unit within the same 2-week window, zero major defect callbacks in the first year.",
  },
  {
    id: "mont-kiara-condo-reno",
    title: "Mont Kiara Condo Full Renovation",
    category: "Renovation",
    location: "Kuala Lumpur",
    year: "2024",
    cover: renoAfter,
    before: renoBefore,
    after: renoAfter,
    scope: "Complete gut renovation, structural wall changes, new M&E throughout",
    timeline: "14 weeks",
    challenge:
      "High-rise access with strict management corporation loading and quiet-hours rules.",
    result:
      "Coordinated 6 trades within the building's approved windows; completed inside strata timeline with no violations.",
  },
];

export const services = [
  {
    slug: "residential",
    title: "Residential Construction",
    tagline: "Custom homes, built to last generations.",
    description:
      "From bungalows to gated cluster homes, we self-perform structural, M&E, and fit-out — so every layer is owned end-to-end by our team.",
    capabilities: [
      "New-build bungalows & semi-Ds",
      "Multi-unit residential clusters",
      "Structural + M&E + fit-out under one contract",
      "GBI-ready design coordination",
    ],
    image: residential,
  },
  {
    slug: "commercial",
    title: "Commercial Construction",
    tagline: "Office, retail, and industrial done on schedule.",
    description:
      "Grade-A offices, retail centres, warehouses and factories. Certified for CIDB G7 works and delivered against fixed handover dates.",
    capabilities: [
      "Grade-A office towers up to 20 storeys",
      "Warehousing & light-industrial facilities",
      "Retail fit-out & interior packages",
      "Green Building Index (GBI) certified delivery",
    ],
    image: commercial,
  },
  {
    slug: "renovation",
    title: "Renovation & Remodeling",
    tagline: "Live in your home. We handle everything else.",
    description:
      "Occupied-home renovations executed with strict dust, noise and access controls — so daily life keeps moving while your space transforms.",
    capabilities: [
      "Full-home gut renovations",
      "Kitchen & bathroom transformations",
      "Structural wall & layout changes",
      "Heritage & conservation work",
    ],
    image: renoAfter,
  },
  {
    slug: "roofing",
    title: "Roofing & Waterproofing",
    tagline: "The line between a home and the weather.",
    description:
      "Metal, tile and flat-roof systems installed by trained roofers, backed by a 10-year workmanship warranty and full waterproofing scope.",
    capabilities: [
      "Metal & concrete tile re-roofing",
      "Flat-roof & torch-on waterproofing",
      "Gutter & downpipe replacement",
      "10-year workmanship warranty",
    ],
    image: industrial,
  },
];

export const testimonials = [
  {
    name: "Ahmad Rizal",
    role: "Homeowner, Bukit Tunku",
    quote:
      "The team handled a difficult hillside site with a level of care I did not expect. Handover was exactly on the promised date and every open item was closed before we moved in.",
    projectType: "Residential Construction",
  },
  {
    name: "Wong Mei Ling",
    role: "Property Director, Damansara Holdings",
    quote:
      "Delivered our office tower one month ahead of schedule with GBI Gold on the first submission. Their site management is the tightest we've worked with in ten years.",
    projectType: "Commercial Construction",
    featuredVideo: true,
  },
  {
    name: "Priya Kumar",
    role: "Homeowner, Seri Hartamas",
    quote:
      "We lived through the renovation with two kids at home. Their dust control and daily clean-up made it genuinely tolerable. The kitchen is exactly what we sketched.",
    projectType: "Renovation",
  },
  {
    name: "Tan Boon Keat",
    role: "Operations Manager, Shah Alam Logistics",
    quote:
      "When our piling design had to change mid-project they proposed a value-engineered fix in 48 hours and still hit our tenant deadline. Straight-talking contractors.",
    projectType: "Commercial Construction",
  },
  {
    name: "Nurul Aisyah",
    role: "Homeowner, Mont Kiara",
    quote:
      "Working in a high-rise with strict MC rules is not simple. Their site supervisor knew the rules better than the building manager. Zero complaints from neighbours.",
    projectType: "Renovation",
  },
  {
    name: "Datuk Yusof Rahman",
    role: "Developer, Tropicana Estates",
    quote:
      "Eighteen units, eighteen slightly different specs, and every one delivered inside the same two-week window. Very few contractors in this market can do that consistently.",
    projectType: "Residential Construction",
  },
];

// ---------- Admin mock inquiries ----------

export type InquiryStatus = "New" | "In Progress" | "Resolved" | "Archived";
export type InquiryType = "Contact" | "Quote Request";

export type Inquiry = {
  id: string;
  status: InquiryStatus;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  location?: string;
  projectType?: string;
  budget?: string;
  message: string;
  submittedAt: string;
  hasPhoto?: boolean;
};

export const inquiries: Inquiry[] = [
  {
    id: "INQ-1042",
    status: "New",
    type: "Quote Request",
    name: "Farah Zulkifli",
    email: "farah.z@example.com",
    phone: "+60 12-345 6789",
    location: "Bangsar, Kuala Lumpur",
    projectType: "Renovation",
    budget: "RM 150k – RM 300k",
    message:
      "Looking to fully renovate a 4-bedroom condo, including kitchen and 3 bathrooms. Would like to schedule a site visit within 2 weeks. Attaching a floor plan photo.",
    submittedAt: "2026-07-25T09:14:00Z",
    hasPhoto: true,
  },
  {
    id: "INQ-1041",
    status: "New",
    type: "Contact",
    name: "James Lee",
    email: "james.lee@example.com",
    phone: "+60 16-882 4419",
    message:
      "Do you handle heritage shophouse restoration work in KL? Have a Jalan Panggung property that needs conservation-compliant renovation.",
    submittedAt: "2026-07-25T07:02:00Z",
  },
  {
    id: "INQ-1040",
    status: "In Progress",
    type: "Quote Request",
    name: "Sarah Chandran",
    email: "sarah.c@example.com",
    phone: "+60 19-772 1103",
    location: "Damansara Heights",
    projectType: "Residential Construction",
    budget: "RM 1.5M – RM 3M",
    message:
      "New-build 3-storey bungalow on a 6,000 sqft lot. Have architect drawings. Need pricing for structural + M&E + fit-out packaged.",
    submittedAt: "2026-07-24T14:30:00Z",
    hasPhoto: true,
  },
  {
    id: "INQ-1039",
    status: "In Progress",
    type: "Quote Request",
    name: "Daniel Ooi",
    email: "d.ooi@example.com",
    phone: "+60 11-2044 5588",
    location: "Shah Alam",
    projectType: "Commercial Construction",
    budget: "RM 5M+",
    message:
      "Warehouse extension of 40,000 sqft on existing lot. Need timeline estimate as we have a tenant deadline in Q2 2027.",
    submittedAt: "2026-07-23T11:12:00Z",
  },
  {
    id: "INQ-1038",
    status: "Resolved",
    type: "Contact",
    name: "Mei Yee Tan",
    email: "meiyee@example.com",
    phone: "+60 13-882 4402",
    message:
      "Following up on the roof leak inspection last week. All good, quote received and approved. Please schedule the works.",
    submittedAt: "2026-07-22T16:45:00Z",
  },
  {
    id: "INQ-1037",
    status: "New",
    type: "Quote Request",
    name: "Rajesh Menon",
    email: "rajesh.m@example.com",
    phone: "+60 12-559 8821",
    location: "Petaling Jaya",
    projectType: "Renovation",
    budget: "RM 80k – RM 150k",
    message:
      "Kitchen + master bathroom renovation. Family will be living in the unit throughout, so dust control and working hours matter.",
    submittedAt: "2026-07-21T10:20:00Z",
  },
  {
    id: "INQ-1036",
    status: "Resolved",
    type: "Quote Request",
    name: "Nur Amira",
    email: "n.amira@example.com",
    phone: "+60 14-772 3311",
    location: "Subang Jaya",
    projectType: "Roofing",
    budget: "RM 30k – RM 80k",
    message: "Re-roofing of 2-storey semi-D. Existing tiles cracked in multiple spots.",
    submittedAt: "2026-07-19T08:00:00Z",
  },
  {
    id: "INQ-1035",
    status: "Archived",
    type: "Contact",
    name: "Anonymous",
    email: "test@example.com",
    phone: "-",
    message: "Test inquiry — please ignore.",
    submittedAt: "2026-07-18T13:11:00Z",
  },
  {
    id: "INQ-1034",
    status: "In Progress",
    type: "Quote Request",
    name: "Karen Yap",
    email: "karen.yap@example.com",
    phone: "+60 17-224 9910",
    location: "Mont Kiara",
    projectType: "Renovation",
    budget: "RM 300k – RM 600k",
    message:
      "Full condo gut renovation, ~2,200 sqft. Need structural wall changes reviewed by your engineer.",
    submittedAt: "2026-07-17T15:55:00Z",
    hasPhoto: true,
  },
  {
    id: "INQ-1033",
    status: "Resolved",
    type: "Contact",
    name: "Ismail Bin Hassan",
    email: "ismail.h@example.com",
    phone: "+60 19-887 5544",
    message:
      "Thanks for the quick response on the site visit. Will confirm next steps after board meeting.",
    submittedAt: "2026-07-15T09:30:00Z",
  },
];

export function findInquiry(id: string) {
  return inquiries.find((i) => i.id === id);
}
