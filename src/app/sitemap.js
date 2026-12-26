import { PROJECTS } from "@/data/projects";
import { JOB_OPENINGS } from "@/data/careers";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.jssl.in";

const STATIC_ROUTES = [
  "",
  "/about-us",
  "/management",
  "/csr",
  "/ehs",
  "/rdso",
  "/expertise",
  "/fabrication",
  "/erection",
  "/manufacturing",
  "/projects",
  "/investors",
  "/newsroom",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-of-use",
  "/sitemap",
];

export default function sitemap() {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const projectEntries = PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.category}/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const careerEntries = JOB_OPENINGS.map((job) => ({
    url: `${BASE_URL}/careers/${job.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticEntries, ...projectEntries, ...careerEntries];
}
