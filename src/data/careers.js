export const JOB_OPENINGS = [
  {
    id: "job0",
    slug: "line-manager-production",
    title: "LINE MANAGER PRODUCTION",
    location: "BELLARY",
    positionLabel: "Line Manager Production, Location - Bellary",
    bgImage: "/Line Manager Production.jpg",
  },
  {
    id: "job1",
    slug: "qc-engineer-inspector",
    title: "QC ENGINEER/INSPECTOR",
    location: "BELLARY",
    positionLabel: "QC Engineer/Inspector, Location - Bellary",
    bgImage: "/QC Engineer_Inspector.jpg",
  },
  {
    id: "job2",
    slug: "structural-steel-detailer",
    title: "STRUCTURAL STEEL DETAILER",
    location: "MUMBAI & BELLARY",
    positionLabel: "Structural Steel Detailer, Location - Mumbai & Bellary",
    bgImage: "/Structural Steel Detailer.jpg",
  },
  {
    id: "job3",
    slug: "design-engineer",
    title: "DESIGN ENGINEER",
    location: "MUMBAI",
    positionLabel: "Design Engineer, Location - Mumbai",
    bgImage: "/Design Engineer.jpg",
  },
  {
    id: "job4",
    slug: "manager-corporate-communications",
    title: "MANAGER–CORPORATE COMMUNICATIONS",
    location: "MUMBAI",
    positionLabel: "Manager–Corporate Communications, Location - Mumbai",
    bgImage: "/Manager–Corporate Communications.jpg",
  },
];

export const WORK_EXPERIENCE_OPTIONS = [
  "Fresher (0 - 1 Year)",
  "1 - 3 Years",
  "3 - 5 Years",
  "5 - 10 Years",
  "10 - 15 Years",
  "15+ Years",
];

export function getJobBySlug(slug) {
  return JOB_OPENINGS.find((job) => job.slug === slug) || null;
}
