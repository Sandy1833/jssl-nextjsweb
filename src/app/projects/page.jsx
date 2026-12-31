import ScrollReveal from "@/components/ScrollReveal";
import ProjectSectorTabs from "@/components/ProjectSectorTabs";
import { EXTERNAL_PROJECTS_LINK, getSectorProjects } from "@/data/projects";
import "./projects.css";

export const metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  const sectors = getSectorProjects();

  return (
    <>
      <header
        className="ab-hero"
        style={{ backgroundImage: "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.4) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%),url('/project_Banner.jpg')" }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Engineering the
            <br />
            scale of possibility.
          </h1>
        </div>
      </header>

      <section
        className="pj"
        style={{ backgroundImage: "url('/project-tabs-banner.jpg')" }}
      >
        <div className="wrap pj-grid">
          <ScrollReveal as="p" className="pj-intro" system="eh">
            Every complex structure presents a distinct engineering challenge. Meeting it calls
            for foresight in design, precision in fabrication and experience on site. JSSL brings
            all three together, taking projects from the drawing board to the finished reality.
          </ScrollReveal>

          <ScrollReveal system="eh" delay={0.12} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
            <ProjectSectorTabs sectors={sectors} externalLink={EXTERNAL_PROJECTS_LINK} />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
