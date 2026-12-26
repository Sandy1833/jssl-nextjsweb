import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import RotatingTag from "@/components/RotatingTag";
import HorizontalSlider from "@/components/HorizontalSlider";
import ImpactStats from "@/components/ImpactStats";
import ClientsMarquee from "@/components/ClientsMarquee";
import "./home.css";

const HERO_STATS = [
  { value: "250+", label: "Projects\nCompleted" },
  { value: "750K+", label: "Tonnes\nDelivered" },
  { value: "270K+", label: "Tonnes Annual\nFabrication Capability" },
];

const FEATURED_PROJECTS = [
  {
    href: "/projects/real-estate/sattva-knowledge-park",
    image: "/sattva-knowledge-park.jpg",
    title: (
      <>
        SATTVA KNOWLEDGE PARK,
        <br />
        HYDERABAD
      </>
    ),
    description:
      "Creating space for business to grow. Structural steel engineering and steelwork for a commercial development spanning 4.7 million square feet.",
  },
  {
    href: "/projects/industrial/jsw-cold-rolling-mill-2",
    image: "/tinning-line-complex.jpg",
    title: (
      <>
        JSW COLD ROLLING MILL 2,
        <br />
        BELLARY
      </>
    ),
    description:
      "Building for industrial scale. Design, fabrication and erection for a manufacturing facility with a main building covering 155,000 square metres.",
  },
  {
    href: "/projects/infrastructure/mial-air-traffic-control-tower",
    image: "/mial---air-traffic-control-tower.jpg",
    title: (
      <>
        MIAL - Air Traffic Control Tower,
        <br />
        MUMBAI
      </>
    ),
    description:
      "The structure is one of India's Tallest Air Traffic Control Tower with a height of 83.80m in Domestic airport, Mumbai.",
  },
  {
    href: "/projects/real-estate/phoenix-business-hub",
    image: "/phoenix-business-hub.jpg",
    title: (
      <>
        Phoenix Business Hub,
        <br />
        Hyderabad
      </>
    ),
    description:
      "Connection Design, Fabrication, Supply, Erection of Structural Steel works along with Metal Decking by JSSL.",
  },
];

const IMPACT_ITEMS = [
  {
    iconWhite: "/impact/Projects (white).png",
    iconBlue: "/impact/Projects.png",
    to: 250,
    suffix: "+",
    label: "Projects\nCompleted",
  },
  {
    iconWhite: "/impact/Steel (white).png",
    iconBlue: "/impact/Steel.png",
    to: 750,
    suffix: "K+",
    label: "Tonnes Of Structural\nSteel Delivered",
  },
  {
    iconWhite: "/impact/warehouse (white).png",
    iconBlue: "/impact/warehouse.png",
    to: 270,
    suffix: "K+",
    label: "Tonnes Of Annual\nFabrication\nCapability",
  },
  {
    iconWhite: "/impact/Manhours (white).png",
    iconBlue: "/impact/Manhours.png",
    to: 37,
    suffix: "M+",
    label: "Accident Free\nManhours",
  },
  {
    iconWhite: "/impact/Year Established (white).png",
    iconBlue: "/impact/Year Established.png",
    to: 2009,
    suffix: "",
    label: "Year Established",
  },
];

const CLIENT_LOGOS = [
  { src: "/images/cl-godrej.jpg", alt: "Godrej", className: "godrej" },
  { src: "/images/cl-itc.jpg", alt: "ITC", className: "india" },
  { src: "/images/cl-p-and-g.jpg", alt: "Procter & Gamble", className: "pg" },
  { src: "/images/cl-shapoorji-pallonji.jpg", alt: "Shapoorji Pallonji", className: "siemens" },
  { src: "/images/cl-reliance.jpg", alt: "Reliance", className: "siemens" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <header className="hero" style={{ backgroundImage: "url('/skyline.jpg')" }}>
        <div className="wrap hero-copy">
          <ScrollReveal as="h1" system="hm" delay={0.1} cleanupAfterReveal>
            Built for what comes next.
          </ScrollReveal>
          <ScrollReveal as="p" system="hm" delay={0.25} cleanupAfterReveal>
            From ambitious buildings to complex industrial facilities,
            <br />
            discover what we bring to life.
          </ScrollReveal>
        </div>

        <div className="hero-stats">
          <div className="wrap stats3">
            {HERO_STATS.map((stat, idx) => (
              <ScrollReveal
                key={stat.value}
                system="hm"
                delay={0.4 + idx * 0.12}
                cleanupAfterReveal
              >
                <b>{stat.value}</b>
                <span style={{ whiteSpace: "pre-line" }}>{stat.label}</span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </header>

      {/* STRENGTHS */}
      <section className="strengths" style={{ backgroundImage: "url('/strengths.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h2" system="hm" cleanupAfterReveal>
            Two strengths.
            <br />
            One structural steel leader.
          </ScrollReveal>
          <ScrollReveal as="p" system="hm" delay={0.15} cleanupAfterReveal>
            Established in 2009, JSW Severfield Structures Limited brings together the
            manufacturing strength of JSW Steel and the structural steel expertise of Severfield.
            JSSL provides integrated design, fabrication and erection solutions across commercial,
            residential, industrial, infrastructure and data centre projects.
          </ScrollReveal>
        </div>
      </section>

      {/* EXPERTISE BANNER */}
      <section className="expertise" style={{ backgroundImage: "url('/expertise.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h2" system="hm" variant="left" cleanupAfterReveal>
            OUR
            <br />
            EXPERTISE
          </ScrollReveal>
          <ScrollReveal system="hm" variant="right" delay={0.15} cleanupAfterReveal>
            <RotatingTag />
          </ScrollReveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects">
        <div className="wrap">
          <HorizontalSlider
            id="track"
            arrowVariant="carousel"
            controlsHeader={
              <ScrollReveal as="h3" system="hm" cleanupAfterReveal>
                STRUCTURES SHAPED
                <br />
                BY PRECISION
              </ScrollReveal>
            }
          >
            {FEATURED_PROJECTS.map((project) => (
              <article className="card" key={project.href}>
                <Link
                  href={project.href}
                  className="img"
                  style={{ backgroundImage: `url('${project.image}')` }}
                >
                  <h4>{project.title}</h4>
                  <i className="go" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M10 7l5 5-5 5M7 12h8" />
                    </svg>
                  </i>
                </Link>
                <p>{project.description}</p>
                <Link href={project.href} className="more">
                  EXPLORE THE PROJECT
                </Link>
              </article>
            ))}
          </HorizontalSlider>
        </div>
      </section>

      {/* IMPACT */}
      <section className="impact" style={{ backgroundImage: "url('/IMPACT.jpg')" }}>
        <div className="wrap">
          <div className="impact-head">
            <ScrollReveal as="h2" system="hm" variant="left" cleanupAfterReveal>
              IMPACT
              <br />
              IN NUMBERS
            </ScrollReveal>
            <ScrollReveal
              as="span"
              className="tag"
              system="hm"
              variant="right"
              delay={0.15}
              cleanupAfterReveal
            >
              <b />A TRACK RECORD
              <br />
              BUILT IN THE STEEL
            </ScrollReveal>
          </div>

          <ScrollReveal system="hm" delay={0.15} cleanupAfterReveal>
            <ImpactStats items={IMPACT_ITEMS} />
          </ScrollReveal>
        </div>
      </section>

      {/* CLIENTS */}
      <section
        className="clients"
        style={{ backgroundImage: "url('/OUR ESTEEMED CLIENTS.jpg')" }}
      >
        <div className="wrap">
          <ScrollReveal as="h3" system="hm" cleanupAfterReveal>
            OUR ESTEEMED CLIENTS
          </ScrollReveal>
          <ScrollReveal system="hm" variant="zoom" delay={0.15} cleanupAfterReveal>
            <ClientsMarquee items={CLIENT_LOGOS} />
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" style={{ backgroundImage: "url('/planning.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h3" system="hm" cleanupAfterReveal>
            WHAT ARE YOU PLANNING TO BUILD?
          </ScrollReveal>
          <ScrollReveal as="p" system="hm" delay={0.12} cleanupAfterReveal>
            Tell us about your project, its requirements and the challenges you need to solve.
            <br />
            Our team can help you explore the role structural steel could play in bringing it to
            life.
          </ScrollReveal>
          <ScrollReveal system="hm" delay={0.24} cleanupAfterReveal>
            <Link href="/contact" className="pill">
              TALK TO OUR TEAM{" "}
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M10 7l5 5-5 5" />
                </svg>
              </i>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
