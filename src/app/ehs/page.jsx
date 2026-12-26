import ScrollReveal from "@/components/ScrollReveal";
import SplitSection from "@/components/SplitSection";
import "./ehs.css";

export const metadata = {
  title: "Environment, Health and Safety",
};

const CONTROLS = [
  {
    icon: "/ehs/Hazards.png",
    text: "Hazards are controlled through elimination, substitution, engineering measures, administrative measures and the mandatory use of personal protective equipment.",
  },
  {
    icon: "/ehs/Managers_.png",
    text: "Managers are responsible for identifying hazards and assessing and documenting their potential impact.",
  },
  {
    icon: "/ehs/measures.png",
    text: "Suitable controls and recovery measures are introduced to reduce or eliminate identified risks.",
  },
  {
    icon: "/ehs/Audits.png",
    text: "Audits help determine whether EHS requirements have been implemented and remain effective.",
  },
  {
    icon: "/ehs/dept.png",
    text: "Department heads report annually on the application of business principles, standards and controls within their functions.",
  },
];

const EHS_SPLITS = [
  {
    title: "Competency and Training",
    lead: "Training is conducted throughout the year to strengthen EHS knowledge and maintain safe working practices across operations.",
    bullets: [
      "JSSL has a dedicated health and safety training centre at its factory.",
      "EHS specialists conduct regular training sessions, workplace inspections and internal audits.",
      "Incidents are investigated to understand their causes and prevent recurrence.",
      "Environmental, health and safety performance is considered when contractors are evaluated and selected.",
    ],
    image: "/Industrial Safety Training Session.jpg",
    imageAlt: "Training session",
    reverse: false,
    gray: false,
  },
  {
    title: (
      <>
        Inspections and Audit
        <br />
        Programmes
      </>
    ),
    lead: "Regular inspections and audits allow JSSL to assess workplace conditions and review the implementation of EHS requirements.",
    bullets: [
      "Inspections are conducted daily, weekly and monthly.",
      "Internal and external audits provide additional oversight.",
      "Factory line managers conduct cross audits across operational areas.",
      "Senior management undertakes EHS reviews as part of leadership audits.",
    ],
    image: "/Industrial Safety Inspection in Factory.jpg",
    imageAlt: "Safety inspection",
    reverse: true,
    gray: true,
  },
  {
    title: (
      <>
        Medical Centre and
        <br />
        Health Checkups
      </>
    ),
    lead: "A dedicated occupational health centre operates within the factory premises to support employee health and wellbeing.",
    bullets: [
      "Employees undergo regular health checks.",
      "First aid is administered at the occupational health centre.",
      "Awareness programmes help workers understand occupational hazards and the precautions associated with them.",
    ],
    image: "/Bright Modern Medical Examination Room.jpg",
    imageAlt: "Medical centre",
    reverse: false,
    gray: false,
  },
];

const SAFETY_GALLERY = [
  { src: "/Industrial Safety Training Briefing.jpg", alt: "Safety Drill" },
  { src: "/Industrial Safety Harness Training.jpg", alt: "Fire Safety Training" },
  { src: "/Industrial Fire Extinguisher Training.jpg", alt: "Working at Height" },
];

export default function EhsPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 22, 71, 0.2) 0%, rgba(10, 22, 71, 0.95) 100%), url('/ehs_banner.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head">
            Environment
            <br />
            Health &amp; Safety
          </h1>
          <p className="banner-p">Safety is paramount at JSSL.</p>
        </div>
      </header>

      {/* INTRO */}
      <section className="eh-intro">
        <ScrollReveal className="wrap" system="eh">
          <p>
            JSSL’s operations involve the fabrication and erection of complex steel structures.
            Employees work in demanding environments and handle heavy materials across welding,
            painting, loading and erection activities.
            <br />
            Keeping people safe remains a foremost priority. JSSL aims to prevent fatalities and
            incidents, maintain safe operations and reduce the impact of its activities on the
            environment and neighbouring communities.
            <br />
            <strong>
              The company’s operations are externally certified to recognised environmental, health
              and safety standards, including ISO 14001 and OHSAS 18001.
            </strong>
          </p>
        </ScrollReveal>
      </section>

      {/* PROCEDURES, RISK AND ASSURANCE */}
      <section className="eh-proc" style={{ backgroundImage: "url('/PRA-banner.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h2" className="eh-h2" system="eh">
            Procedures,
            <br />
            Risk and Assurance
          </ScrollReveal>
          <ScrollReveal as="p" system="eh" delay={0.12}>
            JSSL identifies the environmental, health and safety risks associated with its business
            activities and introduces controls to reduce or eliminate them.
          </ScrollReveal>
        </div>
      </section>

      {/* CONTROLS LIST */}
      <section className="eh-list">
        <div className="wrap">
          <ul>
            {CONTROLS.map((item, idx) => (
              <ScrollReveal
                as="li"
                key={idx}
                className="eh-row"
                system="eh"
                delay={idx * 0.08}
              >
                <span className="eh-ico">
                  <img src={item.icon} alt="" />
                </span>
                <p>{item.text}</p>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* SPLIT SECTIONS */}
      {EHS_SPLITS.map((sec, idx) => (
        <SplitSection
          key={idx}
          title={sec.title}
          lead={sec.lead}
          bullets={sec.bullets}
          image={sec.image}
          imageAlt={sec.imageAlt}
          reverse={sec.reverse}
          gray={sec.gray}
        />
      ))}

      {/* SAFETY TRAINING PROGRAMMES */}
      <section className="eh-safety">
        <div className="wrap">
          <ScrollReveal as="h2" className="eh-h" system="eh">
            Safety Training Programmes
          </ScrollReveal>
          <div className="eh-gal">
            {SAFETY_GALLERY.map((item, idx) => (
              <ScrollReveal
                as="figure"
                key={item.src}
                className="eh-g"
                system="eh"
                delay={idx * 0.12}
              >
                <img src={item.src} alt={item.alt} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
