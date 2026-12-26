import Link from "next/link";
import { notFound } from "next/navigation";
import JobApplicationForm from "@/components/JobApplicationForm";
import { JOB_OPENINGS, getJobBySlug } from "@/data/careers";
import "./careers-apply.css";

export function generateStaticParams() {
  return [
    ...JOB_OPENINGS.map((job) => ({ slug: job.slug })),
    { slug: "apply" },
  ];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (slug === "apply") {
    return { title: "Apply Now | Careers" };
  }

  const job = getJobBySlug(slug);
  if (!job) {
    return { title: "Job Not Found" };
  }

  return {
    title: `Apply: ${job.positionLabel}`,
  };
}

export default async function CareerApplyPage({ params }) {
  const { slug } = await params;
  const isGeneral = slug === "apply";
  const job = isGeneral ? null : getJobBySlug(slug);

  if (!isGeneral && !job) {
    notFound();
  }

  return (
    <section className="ja-page">
      <div className="wrap">
        <div className="ja-page-head">
          <div>
            <h1>{isGeneral ? "Job Application" : job.positionLabel}</h1>
            <p>
              {isGeneral
                ? "Submit a general application to join the JSSL team."
                : `Location: ${job.location}`}
            </p>
          </div>

          <Link href="/careers" className="ja-back">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            Back to Careers
          </Link>
        </div>

        <JobApplicationForm
          defaultPosition={isGeneral ? "" : job.positionLabel}
          readOnlyPosition={!isGeneral}
        />
      </div>
    </section>
  );
}
