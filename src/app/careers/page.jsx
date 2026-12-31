import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import Accordion from "@/components/Accordion";
import { JOB_OPENINGS } from "@/data/careers";
import "./careers.css";

export const metadata = {
  title: "Careers",
};

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7l5 5-5 5" />
    </svg>
  );
}

export default function CareersPage() {
  const accordionItems = JOB_OPENINGS.map((job) => ({
    id: job.id,
    title: job.title,
    bgImage: job.bgImage,
    content: (
      <>
        <p className="ac-loc">LOCATION: {job.location}</p>
        <Link href={`/careers/${job.slug}`} className="pill">
          APPLY NOW{" "}
          <i aria-hidden="true">
            <ArrowRightIcon />
          </i>
        </Link>
      </>
    ),
  }));

  return (
    <>
      <header
        className="ab-hero"
        style={{ backgroundImage: "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.4) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%),url('/career_banner.jpg')" }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Where ambition
            <br />
            finds its scale.
          </h1>
        </div>
      </header>

      {/* INTRO + CURRENT OPENINGS */}
      <section className="cr-intro">
        <div className="wrap">
          <ScrollReveal as="p" system="eh">
            At JSSL, people work on challenges that demand engineering expertise, initiative and
            the confidence to think differently. With diverse projects, multidisciplinary teams and
            opportunities to keep learning, we create an environment where individual capabilities
            contribute to something bigger.
          </ScrollReveal>
          <ScrollReveal as="h2" className="cr-h" system="eh">
            Current Openings
          </ScrollReveal>
        </div>
      </section>

      {/* OPENINGS ACCORDION */}
      <Accordion
        items={accordionItems}
        variant="careers"
        defaultOpenIndex={0}
        ariaLabel="Current openings"
      />

      {/* JOIN THE TEAM */}
      <section className="cr-join" style={{ backgroundImage: "url('/banner_career_2.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="p" className="cr-q" system="eh">
            Are you looking for an opportunity to work at a company that is helping script some
            of India’s most challenging and high profile projects?
            <br />
            Do you see challenges where others see problems? Are you looking for a job that will
            help push your aspirations to the limits?
          </ScrollReveal>
          <ScrollReveal as="h2" className="cr-h2" system="eh" delay={0.1}>
            Well then come
            <br />
            join the JSSL Team.
          </ScrollReveal>
          <ScrollReveal system="eh" delay={0.2}>
            <Link href="/careers/apply" className="pill cr-big">
              APPLY NOW{" "}
              <i aria-hidden="true">
                <ArrowRightIcon />
              </i>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
