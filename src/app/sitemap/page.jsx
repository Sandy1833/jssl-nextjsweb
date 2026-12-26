import Link from "next/link";
import { getSectorProjects } from "@/data/projects";
import { JOB_OPENINGS } from "@/data/careers";

export const metadata = {
  title: "Sitemap",
};

const CORE_PAGES = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Management Team", href: "/management" },
  { label: "CSR", href: "/csr" },
  { label: "EHS", href: "/ehs" },
  { label: "Vendor Approval RDSO", href: "/rdso" },
  { label: "Expertise", href: "/expertise" },
  { label: "Fabrication", href: "/fabrication" },
  { label: "Erection", href: "/erection" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Projects", href: "/projects" },
  { label: "Investor Information", href: "/investors" },
  { label: "News Room", href: "/newsroom" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const LEGAL_PAGES = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Sitemap", href: "/sitemap" },
];

export default function SitemapPage() {
  const sectors = getSectorProjects();

  return (
    <section className="doc-page">
      <div className="wrap">
        <div className="doc-head">
          <h1>Sitemap</h1>
          <p>Browse all sections, projects, and career opportunities on the JSSL website.</p>
        </div>

        <div className="sm-grid">
          <div className="sm-group">
            <h2>Pages</h2>
            <ul>
              {CORE_PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm-group">
            <h2>Careers</h2>
            <ul>
              {JOB_OPENINGS.map((job) => (
                <li key={job.slug}>
                  <Link href={`/careers/${job.slug}`}>{job.positionLabel}</Link>
                </li>
              ))}
              <li>
                <Link href="/careers/apply">General Application</Link>
              </li>
            </ul>
          </div>

          <div className="sm-group">
            <h2>Legal</h2>
            <ul>
              {LEGAL_PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sm-projects">
          {sectors.map((sector) => (
            <div className="sm-group" key={sector.id}>
              <h2>
                <Link href={`/projects#${sector.id}`}>{sector.label} Projects</Link>
              </h2>
              <ul>
                {sector.projects.map((project) => (
                  <li key={project.id}>
                    <Link href={project.href}>{project.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
