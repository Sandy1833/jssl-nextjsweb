import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectImageSlider from "@/components/ProjectImageSlider";
import { PROJECTS, getCategoryLabel, getProjectBySlug } from "@/data/projects";
import { getProjectImages } from "@/lib/projectImages";
import "./project-detail.css";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    category: project.category,
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const project = getProjectBySlug(category, slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.subtitle || `${project.title} - ${project.location}`,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { category, slug } = await params;
  const project = getProjectBySlug(category, slug);

  if (!project) {
    notFound();
  }

  const categoryLabel = getCategoryLabel(project.category);
  const projectImages = getProjectImages(project);

  return (
    <section className="pd-section">
      <div className="wrap">
        <div className="pd-head">
          <div>
            <h1 className="pd-title">{project.title}</h1>
            {project.subtitle && <p className="pd-subtitle">{project.subtitle}</p>}
          </div>
          <Link href={`/projects#${project.category}`} className="pd-back">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            {categoryLabel}
          </Link>
        </div>

        <div className="pd-grid">
          <ProjectImageSlider
            images={projectImages}
            title={project.title}
          />

          <dl className="pd-meta">
            {project.location && (
              <div className="pd-row">
                <dt>Location</dt>
                <dd>{project.location}</dd>
              </div>
            )}

            <div className="pd-row">
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>

            <div className="pd-row">
              <dt>Project Status</dt>
              <dd>{project.status}</dd>
            </div>

            <div className="pd-row">
              <dt>Tonnage</dt>
              <dd>{project.tonnage}</dd>
            </div>

            {project.partners && project.partners.length > 0 && (
              <div className="pd-row">
                <dt>Partners</dt>
                <dd>
                  <ul className="pd-list">
                    {project.partners.map((partner, idx) => (
                      <li key={idx}>{partner}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}

            {project.services && project.services.length > 0 && (
              <div className="pd-row">
                <dt>Services</dt>
                <dd>
                  <ul className="pd-list">
                    {project.services.map((service, idx) => (
                      <li key={idx}>{service}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}

            {project.notes && (
              <div className="pd-row">
                <dt> </dt>
                <dd>{project.notes}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
