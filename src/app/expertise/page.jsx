import ScrollReveal from "@/components/ScrollReveal";
import ProcessTabs from "@/components/ProcessTabs";
import DualImageLinkCards from "@/components/DualImageLinkCards";
import FeatureRowList from "@/components/FeatureRowList";
import "./expertise.css";

export const metadata = {
  title: "Expertise",
};

const PROCESS_TABS = [
  {
    id: "panel-pre",
    sliderId: "pre",
    label: "PRE AWARD STAGE",
    cards: [
      {
        iconSrc: "/expertise/Client Interaction.png",
        title: "Client Interaction",
        description:
          "JSSL’s strategically located Sales & Marketing team interact with a large range of clients across public and private sectors including Industrial, Real Estate, Infrastructure and Power.",
      },
      {
        iconSrc: "/expertise/Enquiry Stage.png",
        title: "Enquiry Stage",
        description:
          "Client enquiries are received and logged along with drawings, specifications and scope of work for review by the technical and commercial teams.",
      },
      {
        iconSrc: "/expertise/Verification.png",
        title: "Verification",
        description:
          "Enquiry documents are checked for completeness, technical feasibility and compliance with applicable standards before estimation begins.",
      },
      {
        iconSrc: "/expertise/Estimation.png",
        title: "Estimation",
        description:
          "Material quantities, fabrication hours, erection effort and logistics are estimated to arrive at an accurate and competitive cost.",
      },
      {
        iconSrc: "/expertise/project-management.png",
        title: "Tendering and Proposal",
        description:
          "Technical and commercial proposals are prepared and submitted, setting out scope, schedule and commercial terms.",
      },
      {
        iconSvg: (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M6 10h26v16H18l-8 6v-6H6zM32 20h10v14h-4v6l-6-6h-8v-4" />
          </svg>
        ),
        title: "Negotiation and Order",
        description:
          "Scope, schedule and commercial terms are clarified and finalised with the client, leading to the award of the contract.",
      },
    ],
  },
  {
    id: "panel-post",
    sliderId: "post",
    label: "POST AWARD STAGE",
    cards: [
      {
        iconSvg: (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M10 42V6M10 8h26l-6 8 6 8H10" />
          </svg>
        ),
        title: "Project Kick-off",
        description:
          "A kick-off meeting aligns the client, design, procurement, fabrication and erection teams on scope, schedule and responsibilities.",
      },
      {
        iconSrc: "/expertise/Detailed Design.png",
        title: "Design and Detailing",
        description:
          "Structural design, connection design and detailing are completed and issued as approved drawings and models.",
      },
      {
        iconSrc: "/expertise/Document Management.png",
        title: "Procurement",
        description:
          "Material lists and bolt lists extracted from the model support timely procurement of steel and components.",
      },
      {
        iconSrc: "/expertise/Fabrication.png",
        title: "Fabrication",
        description:
          "Members are cut, fitted, welded and finished at the factory, using data transferred directly from the 3D model.",
      },
      {
        iconSvg: (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="20" r="14" />
            <path d="M17 20l5 5 9-10M16 32l-4 12 12-4 12 4-4-12" />
          </svg>
        ),
        title: "Quality Inspection",
        description:
          "Inspections and checks at each stage verify that fabricated members meet drawings, standards and client requirements.",
      },
      {
        iconSvg: (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M4 12h26v22H4zM30 20h10l4 8v6H30" />
            <circle cx="12" cy="36" r="4" />
            <circle cx="36" cy="36" r="4" />
          </svg>
        ),
        title: "Logistics and Dispatch",
        description:
          "Fabricated members are packed, tagged and dispatched in sequence to match the erection plan at site.",
      },
      {
        iconSrc: "/expertise/Erection.png",
        title: "Erection",
        description:
          "Erection engineering and planning guide safe assembly and heavy lifting operations on site.",
      },
      {
        iconSvg: (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="16" cy="24" r="8" />
            <path d="M24 24h18M36 24v8M42 24v6" />
          </svg>
        ),
        title: "Handover",
        description: "The completed structure is inspected, documented and handed over to the client.",
      },
    ],
  },
];

const ENGINEERING_ROWS = [
  {
    title: "Structural Design",
    text: "JSSL provides complete design and analysis services for steel and reinforced concrete structures in accordance with Indian standards. The company can also act as the Engineer of Record for projects in India.",
    image: "/Structural Design.jpg",
    alt: "Structural Design",
    reverse: false,
  },
  {
    title: "Connection Design",
    text: "JSSL’s engineers specialise in structural steel connection design in accordance with LRFD, ASD, British, European and Indian standards. The team uses internal spreadsheets, manual calculations and MasterSeries software.",
    image: "/Connection.jpg",
    alt: "Connection Design",
    reverse: true,
  },
  {
    title: "Three Dimensional Modelling and Detailing",
    text: "JSSL provides structural steel detailing and drawing services for industrial, commercial, infrastructure and plant structures. Its detailing team also has experience working on international projects.",
    image: "/3D Modelling & Detailing.jpg",
    alt: "3D Modelling",
    reverse: false,
  },
  {
    title: null,
    text: "The team prepares metal decking layouts, detailed drawings, connection details and material take offs. This capability is supported by JSW Structural Metal Decking Limited.",
    image: "/metal-decking.jpg",
    alt: "Metal Decking",
    reverse: true,
  },
];

const CAPABILITIES = [
  "JSSL undertakes structural design, connection design and temporary erection engineering for high rise buildings, industrial facilities, equipment support structures, shopping centres, convention centres and infrastructure projects.",
  "Erection drawings are developed to guide structural steel assembly on site.",
  "Complete three dimensional models include structural members and connections. Nested cutting plans can be transferred directly to CNC machinery to improve fabrication and erection accuracy.",
  "Erection engineering includes calculating the centre of gravity for complex assemblies and planning heavy lifting operations.",
  "Temporary structures can be incorporated into the model to prevent interference between structural members, cables and erection systems.",
  "Material lists, bolt lists and stud bolt lists are extracted from the model to support advance procurement and site management.",
];

const RELATED_CARDS = [
  {
    href: "/fabrication",
    image: "/Fabrication (1).jpg",
    alt: "Fabrication",
    title: "FABRICATION",
  },
  {
    href: "/erection",
    image: "/Erection.jpg",
    alt: "Erection",
    title: "ERECTION",
  },
];

const SMD_FEATURES = [
  {
    icon: "/erection_icons/approaches.png",
    iconAlt: "Our Approach",
    title: "Our Approach",
    paragraphs: ["We deliver decking solutions built around:"],
    bullets: [
      "Safety",
      "Leading structural performance",
      "Quality",
      "Reliability",
      "Cost efficiency",
    ],
  },
  {
    icon: "/erection_icons/manufacturing.png",
    iconAlt: "Manufacturing",
    title: "Manufacturing",
    paragraphs: [
      "Integrated profiling lines produce high-strength structural metal decking tailored for multi-storey composite floor construction.",
    ],
  },
  {
    icon: "/erection_icons/extinguisher.png",
    iconAlt: "Fire Performance",
    title: "Fire Performance",
    paragraphs: ["Composite metal decks supplied by JSW SMD feature certified fire ratings."],
  },
  {
    icon: "/erection_icons/service.png",
    iconAlt: "Quality Assurance",
    title: "Quality Assurance",
    paragraphs: [
      "All decks are manufactured under strict quality control standards to meet international structural codes.",
    ],
  },
];

export default function ExpertisePage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage: "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.5) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%), url('/expertise_banner.jpg')",

        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Connecting Expertise:
            <br />
            From Possibility to <br />
            Built Reality
          </h1>
        </div>
      </header>

      {/* INTRO */}
      <section className="ex-intro" style={{ backgroundImage: "url('/Steel Construction Site.jpg')" }}>
        <ScrollReveal className="wrap" system="eh">
          <p>
            At JSSL, every project follows a carefully connected process. It begins with
            understanding the client’s requirements, evaluating feasibility and establishing the
            right technical direction.
          </p>
          <p>
            From estimation and detailed design to fabrication, erection and final handover, every
            stage is planned to ensure that the structure comes together with accuracy, efficiency
            and control.
          </p>
        </ScrollReveal>
      </section>

      {/* PRE / POST AWARD STAGES */}
      <section className="ex-process">
        <ScrollReveal className="wrap" system="eh">
          <ProcessTabs tabs={PROCESS_TABS} />
        </ScrollReveal>
      </section>

      {/* DESIGN AND ENGINEERING */}
      <section className="ex-eng">
        <div className="wrap">
          <ScrollReveal as="h2" className="ex-h" system="eh">
            <span>Connecting Expertise:</span> <mark>Design and Engineering</mark>
            <br />
            From Possibility to Built Reality
          </ScrollReveal>

          <ScrollReveal className="ex-intro2" system="eh" delay={0.1}>
            <p>
              <strong>Engineering every detail before it takes shape.</strong>
              <br />
              Strong project delivery begins with clear and coordinated engineering. JSSL brings
              together structural design, connection design, three dimensional modelling, detailing
              and deck engineering to develop solutions that are ready for fabrication and
              erection.
            </p>
            <p>
              Working in accordance with Indian and international standards, the team translates
              project requirements into detailed models, drawings and material information for
              accurate execution.
            </p>
          </ScrollReveal>

          <div className="ex-rows">
            {ENGINEERING_ROWS.map((row, idx) => (
              <article key={idx} className={`ex-row${row.reverse ? " rev" : ""}`}>
                <ScrollReveal as="figure" className="ex-pic" system="eh">
                  <img src={row.image} alt={row.alt} />
                </ScrollReveal>
                <ScrollReveal className="ex-t" system="eh" delay={0.12}>
                  {row.title && <h3>{row.title}</h3>}
                  <p>{row.text}</p>
                </ScrollReveal>
              </article>
            ))}
          </div>

          <ScrollReveal className="ex-caps" system="eh">
            <h3>Capabilities.</h3>
            <ul>
              {CAPABILITIES.map((cap, idx) => (
                <li key={idx}>{cap}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* FABRICATION & ERECTION LINKS */}
      <DualImageLinkCards cards={RELATED_CARDS} />

      {/* JSW SMD BANNER */}
      <section
        className="split-banner"
        style={{ backgroundImage: "url('/Industrial Warehouse Metal Stacks.jpg')" }}
      >
        <div className="wrap">
          <h2>JSW SMD</h2>
          <p>
            Through our subsidiary, JSW Structural Metal Decking Limited, we operate the only
            integrated manufacturing and fabrication facility equipped with a metal decking
            profiling machine. JSW SMD specialises in the design, production and installation of
            profiled metal decking.
          </p>
        </div>
      </section>

      {/* JSW SMD FEATURES LIST */}
      <FeatureRowList rows={SMD_FEATURES} />

      {/* DELIVERY CAPABILITIES BANNER */}
      <section
        className="split-banner"
        style={{ backgroundImage: "url('/capabilities-banner.jpg')" }}
      >
        <div className="wrap">
          <h2>Delivery Capabilities</h2>
          <p>
            The central location of the Bellary plant supports deliveries across the country while
            helping manage time and costs. Since manufacturing is handled internally, delivery
            dates, late changes and urgent requirements for additional material can be
            accommodated.
          </p>
          <div className="cta-inline">
            <span>For further information,</span>
            <a
              href="https://www.jswsmd.in"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill"
            >
              WWW.JSWSMD.IN
              <span className="cta-pill-arrow">&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
