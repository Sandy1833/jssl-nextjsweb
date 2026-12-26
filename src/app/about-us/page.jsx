import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import CountUpStat from "@/components/CountUpStat";
import ValuePropositionSlider from "@/components/ValuePropositionSlider";
import HorizontalSlider from "@/components/HorizontalSlider";
import CsrTimeline from "@/components/CsrTimeline";
import GalleryStrip from "@/components/GalleryStrip";
import CertificateSlider from "@/components/CertificateSlider";
import "./about-us.css";

export const metadata = {
  title: "About Us",
};

const INTRO_STATS = [
  { to: 250, suffix: "+", label: "Projects\nCompleted" },
  { to: 750, suffix: "K+", label: "Tonnes\nDelivered" },
  { to: 270, suffix: "K+", label: "Tonnes Annual\nFabrication Capability" },
];

const CORE_VALUES = [
  { icon: "/icon-delight-our-customer.svg", label: "Delight Our\nCustomer" },
  { icon: "/iocn-develop-our-people.svg", label: "Develop\nOur People" },
  { icon: "/icon-depend-on-each-other.svg", label: "Depend On\nEach Other" },
  { icon: "/icon-deliver-on-commitment.svg", label: "Deliver On\nCommitment" },
];

const VALUE_PROPOSITIONS = [
  { src: "proposition/Reduced Construction Time.jpg", title: "Reduced Construction Time" },
  { src: "proposition/building with steel.jpg", title: "The advantages of building with steel" },
  { src: "proposition/Carpet Area.jpg", title: "Design Flexibility" },
  { src: "proposition/Lighter Foundations.jpg", title: "Sustainable & Recyclable" },
  { src: "proposition/Spans.jpg", title: "Quality & Precision" },
  { src: "proposition/Integrated service lines.jpg", title: "Integrated service lines" },
  { src: "proposition/Less labour.jpg", title: "Less labour" },
  { src: "proposition/Safe construction practice.jpg", title: "Safe construction practice" },
  { src: "proposition/Highly predictable & reliabl.jpg", title: "Highly predictable & reliable" },
];

const TEAM_MEMBERS = [
  {
    image: "/images/pic-derek.jpg",
    role: "Executive Chairman",
    name: "Dr Derek Randall,",
    bio: "Brings extensive experience in the structural steel industry, guiding strategy, growth and long-term partnerships.",
  },
  {
    image: "/images/pic-tirthankar.jpg",
    role: "Chief Executive Officer",
    name: "Mr Tirthankar Roy,",
    bio: "Leads strategy, procurement, project delivery, future investments and key business initiatives.",
  },
  {
    image: "/images/pic-santanu.jpg",
    role: "Chief Financial Officer",
    name: "Mr Santanu Choudhury,",
    bio: "Leads finance, business transaction structuring, strategy and stakeholder management.",
  },
  {
    image: "/images/pic-prasad.jpg",
    role: "Chief Technology Officer",
    name: "Mr Prasad Sawant,",
    bio: "Leads engineering, design and erection technology development across business verticals.",
  },
  {
    image: "/images/pic-ranjitkumar.jpg",
    role: "Chief Human Resources Officer",
    name: "Mr Ranjit Kumar Pillai,",
    bio: "Leads HR, EHS and ESG, with responsibility for business improvement and special projects.",
  },
  {
    image: "/images/pic-bharatbhushan-more.jpg",
    role: "Head of Operational Finance",
    name: "Mr Bharatbhushan More,",
    bio: "Leads operational finance, covering accounts, project governance, audits and treasury management.",
  },
  {
    image: "/images/pic-srinivasa.jpg",
    role: "Head of Operations",
    name: "Mr Srinivasa Rao,",
    bio: "Leads estimations and proposals, aligning design, detailing and plant teams with commercial plans.",
  },
];

const AWARDS = [
  {
    src: "/awards/india-bulls_1.jpg",
    fullSrc: "/awards/india-bulls_1.jpg",
    title: "Indiabulls Appreciation",
  },
  {
    src: "/awards/jsw-dolvi_1.jpg",
    fullSrc: "/awards/jsw-dolvi_1.jpg",
    title: "JSW Dolvi Achievement",
  },
  {
    src: "/awards/kohinoor_1.jpg",
    fullSrc: "/awards/kohinoor_1.jpg",
    title: "Kohinoor Safe Man Hours",
  },
  {
    src: "/awards/net-app_1.jpg",
    fullSrc: "/awards/net-app_1.jpg",
    title: "NetApp 1 Million Safe Man Hours",
  },
  {
    src: "/awards/ohsai-2015_1.jpg",
    fullSrc: "/awards/ohsai-2015_1.jpg",
    title: "OHSAI 2015",
  },
  {
    src: "/awards/ohsai-2016_1.jpg",
    fullSrc: "/awards/ohsai-2016_1.jpg",
    title: "OHSAI 2016",
  },
  {
    src: "/awards/ohsai-2017_1.jpg",
    fullSrc: "/awards/ohsai-2017_1.jpg",
    title: "OHSAI 2017",
  },
  {
    src: "/awards/opg_1.jpg",
    fullSrc: "/awards/opg_1.jpg",
    title: "OPG Appreciation",
  },
  {
    src: "/awards/prestige-grp_1.jpg",
    fullSrc: "/awards/prestige-grp_1.jpg",
    title: "Prestige Group",
  },
  {
    src: "/awards/reliance-idc_1.jpg",
    fullSrc: "/awards/reliance-idc_1.jpg",
    title: "Reliance IDC",
  },
  {
    src: "/awards/reliance-tc_1.jpg",
    fullSrc: "/awards/reliance-tc_1.jpg",
    title: "Reliance TC",
  },
  {
    src: "/awards/shimizu_1.jpg",
    fullSrc: "/awards/shimizu_1.jpg",
    title: "Shimizu Corporation",
  },
  {
    src: "/awards/siemens-dgen_1.jpg",
    fullSrc: "/awards/siemens-dgen_1.jpg",
    title: "Siemens DGEN",
  },
  {
    src: "/awards/times-ascent_1.jpg",
    fullSrc: "/awards/times-ascent_1.jpg",
    title: "Times Ascent",
  },
  {
    src: "/awards/unimark-asian_1.jpg",
    fullSrc: "/awards/unimark-asian_1.jpg",
    title: "Unimark Asian",
  },
];

const CSR_ITEMS = [
  { icon: "/Education (3).png", label: "Education" },
  { icon: "/Vocational.png", label: "Vocational\nDevelopment" },
  { icon: "/healthcare.png", label: "Healthcare" },
  { icon: "/clean-water.png", label: "Clean water" },
  { icon: "/Sanitation.png", label: "Sanitation" },
  { icon: "/Sport.png", label: "Sport" },
];

const EHS_CARDS = [
  { icon: "/ehs_ab/Risk (Blue).png", title: "Risk\nAssessment" },
  { icon: "/ehs_ab/Training (Blue).png", title: "Training" },
  { icon: "/ehs_ab/Inspections (Blue).png", title: "Inspections" },
  { icon: "/ehs_ab/Audits (Blue).png", title: "Audits and Occupational Healthcare" },
];

const GALLERY_ITEMS = [
  { src: "/gallery/Gallery_1.jpg", alt: "JSSL facility and structure 1" },
  { src: "/gallery/Gallery_2.jpg", alt: "JSSL facility and structure 2" },
  { src: "/gallery/Gallery_3.jpg", alt: "JSSL facility and structure 3" },
  { src: "/gallery/Gallery_4.jpg", alt: "JSSL facility and structure 4" },
  { src: "/gallery/Gallery_6.jpg", alt: "JSSL facility and structure 5" },
];

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7l5 5-5 5" />
    </svg>
  );
}

function ArrowLineRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7l5 5-5 5M7 12h8" />
    </svg>
  );
}

export default function AboutUsPage() {
  return (
    <>
      {/* HERO */}
      <header
        className="ab-hero"
        style={{ backgroundImage: "url('/About us_banner.jpg')" }}
      >
        <div className="wrap">
          <h1 className="banner-head">
            Two strengths.
            <br />
            One structural steel leader.
          </h1>
        </div>
      </header>

      {/* INTRO */}
      <section
        className="ab-intro"
        id="introduction"
        style={{ backgroundImage: "url('/Steel_Warehouse.jpg')" }}
      >
        <div className="wrap">
          <ScrollReveal as="p" system="rv">
            Established in 2009, JSW Severfield Structures Limited brings together the
            manufacturing strength of JSW Steel and the structural steel expertise of Severfield.
            JSSL provides integrated design, fabrication and erection solutions across commercial,
            residential, industrial, infrastructure and data centre projects.
          </ScrollReveal>
          <ScrollReveal className="ab-stats" system="rv" delay={0.15}>
            {INTRO_STATS.map((stat) => (
              <div key={stat.label}>
                <CountUpStat to={stat.to} suffix={stat.suffix} />
                <span style={{ whiteSpace: "pre-line" }}>{stat.label}</span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section
        className="ab-mv"
        id="visionmission"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 22, 71, 0.2) 0%, rgba(10, 22, 71, 0.95) 100%), url('/dart_img.jpg')",
        }}
      >
        <div className="wrap">
          <ScrollReveal as="h2" className="ab-h2" system="rv">
            Mission and Vision
          </ScrollReveal>
          <ScrollReveal as="p" className="ab-sub" system="rv">
            STRUCTURES SHAPED BY PRECISION
          </ScrollReveal>
          <div className="ab-mv-cards">
            <ScrollReveal as="article" className="ab-mv-card" system="rv">
              <img src="/mission.png" className="vm-icon" alt="Our Mission" />
              <h3>OUR MISSION</h3>
              <p>
                To bring engineering expertise, precision manufacturing and responsible execution
                together, helping clients realise the full potential of structural steel.
              </p>
            </ScrollReveal>
            <ScrollReveal as="article" className="ab-mv-card rvm" system="rv" delay={0.15}>
              <img src="/vision.png" className="vm-icon" alt="Our Vision" />
              <h3>OUR VISION</h3>
              <p>
                To lead structural construction in India through the quality of our work, the
                strength of our partnerships and the capability of our people.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="ab-core">
        <div className="wrap">
          <ScrollReveal as="h2" className="ab-h2" system="rv">
            Core Values
          </ScrollReveal>
          <ScrollReveal className="ab-vals" system="rv" delay={0.15}>
            {CORE_VALUES.map((val) => (
              <div className="ab-val" key={val.label}>
                <img src={val.icon} alt="" />
                <span style={{ whiteSpace: "pre-line" }}>{val.label}</span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="ab-vp" id="valueproposition">
        <div className="wrap">
          <div className="ab-vp-head">
            <ScrollReveal as="h2" className="ab-h2" system="rv">
              Value
              <br />
              Proposition
            </ScrollReveal>
            <ScrollReveal as="p" className="ab-vp-desc" system="rv" delay={0.15}>
              The advantages that set us apart and create greater value for our customers.
            </ScrollReveal>
          </div>
        </div>
        <div className="wrap">
          <ValuePropositionSlider items={VALUE_PROPOSITIONS} />
        </div>
      </section>

      {/* TEAM */}
      <section className="ab-team" id="management">
        <div className="wrap">
          <HorizontalSlider
            id="team"
            className="ab-team-slider"
            arrowVariant="circ"
            controlsHeader={
              <div>
                <ScrollReveal as="h2" className="ab-h2" system="rv">
                  Our Team
                </ScrollReveal>
                <ScrollReveal as="p" className="ab-team-sub" system="rv">
                  Experience across every part of the business.
                </ScrollReveal>
              </div>
            }
          >
            {TEAM_MEMBERS.map((member) => (
              <article className="ab-mem" key={member.name}>
                <div className="ph">
                  <img src={member.image} alt={member.name.replace(/,$/, "")} />
                </div>
                <div className="tx">
                  <small>[{member.role}]</small>
                  <h4>{member.name}</h4>
                  <p>{member.bio}</p>
                </div>
              </article>
            ))}
          </HorizontalSlider>

          <ScrollReveal className="ab-team-cta" system="rv">
            <Link href="/management" className="pill dark">
              VIEW ALL TEAM MEMBERS{" "}
              <i aria-hidden="true">
                <ArrowRightIcon />
              </i>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* AWARDS */}
      <section className="ab-awards" id="awards">
        <div className="wrap">
          <ScrollReveal as="h2" className="ab-h2" system="rv">
            Awards
            <br />
            &amp; Recognition
          </ScrollReveal>
          <ScrollReveal as="p" className="ab-teal" system="rv">
            RECOGNITION ACROSS SAFETY, PEOPLE AND PROJECTS.
          </ScrollReveal>
          <ScrollReveal as="p" className="ab-lead" system="rv">
            JSSL has received awards and client commendations for safety, workplace excellence and
            project execution.
          </ScrollReveal>

          <ScrollReveal system="rv" delay={0.12}>
            <CertificateSlider
              showHeading={false}
              items={AWARDS}
              sliderId="awards-slider"
              stageClassName="aw-stage"
              sliderClassName="aw-slider"
              arrowVariant="ex-arrow"
              hintText="Click on an award to view it in full"
              hintClassName="aw-hint"
              cardClassName="aw-slide-card"
              picClassName="aw-pic"
              zoomClassName="aw-zoom"
              ariaLabel="Award viewer"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* CSR */}
      <section
        className="ab-csr"
        id="csr"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 22, 71, 0.2) 0%, rgba(10, 22, 71, 0.95) 100%), url('/csr_about-us.jpg')",
        }}
      >
        <div className="wrap">
          <ScrollReveal as="h2" className="ab-h2" system="rv">
            Corporate
            <br />
            Social Responsibility
          </ScrollReveal>
          <ScrollReveal as="p" className="ab-lead" system="rv">
            JSW supports communities around its offices and facilities through initiatives in:
          </ScrollReveal>
          <ScrollReveal system="rv">
            <CsrTimeline items={CSR_ITEMS} />
          </ScrollReveal>
          <ScrollReveal system="rv">
            <Link href="/csr" className="pill">
              VIEW CSR POLICY AND INITIATIVES{" "}
              <i aria-hidden="true">
                <ArrowLineRightIcon />
              </i>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* EHS */}
      <section className="ab-ehs" id="ehs">
        <div className="wrap">
          <div className="ab-ehs-head">
            <div>
              <ScrollReveal as="h2" className="ab-h2" system="rv">
                Environment, Health
                <br />
                and Safety
              </ScrollReveal>
              <ScrollReveal as="p" className="ab-teal" system="rv">
                Safety is paramount at JSSL.
              </ScrollReveal>
              <ScrollReveal as="p" className="ab-lead dark" system="rv">
                Our Environment, Health and Safety framework is built around:
              </ScrollReveal>
            </div>
          </div>

          <HorizontalSlider id="ehs-slider" className="pad" arrowVariant="none" showArrows={false}>
            {EHS_CARDS.map((card) => (
              <article className="ehs-card" key={card.title}>
                <img src={card.icon} alt="" />
                <h4 style={{ whiteSpace: "pre-line" }}>{card.title}</h4>
              </article>
            ))}
          </HorizontalSlider>

          <p className="ab-goal">
            Our goal is to protect our people, prevent incidents and reduce the environmental
            impact of our work.
          </p>
          <Link href="/ehs" className="pill dark">
            VIEW EHS POLICY{" "}
            <i aria-hidden="true">
              <ArrowLineRightIcon />
            </i>
          </Link>
        </div>
      </section>

      {/* RDSO */}
      <section
        className="ab-rdso"
        id="rdso"
        style={{ backgroundImage: "url('/rdso.jpg')" }}
      >
        <div className="wrap">
          <ScrollReveal as="h2" className="ab-h2" system="rv">
            Vendor
            <br />
            Approval RDSO
          </ScrollReveal>
          <ScrollReveal system="rv">
            <Link href="/rdso" className="pill">
              KNOW MORE{" "}
              <i aria-hidden="true">
                <ArrowLineRightIcon />
              </i>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="ab-gal" id="gallery">
        <div className="wrap">
          <ScrollReveal as="h2" className="ab-h2" system="rv">
            Gallery
          </ScrollReveal>
          <ScrollReveal as="p" className="ab-gsub" system="rv">
            INSIDE JSSL.
          </ScrollReveal>
          <ScrollReveal as="p" className="ab-lead" system="rv">
            Explore the facilities, projects, people and community initiatives behind JSSL.
          </ScrollReveal>
        </div>
        <GalleryStrip id="gstrip" items={GALLERY_ITEMS} />
      </section>
    </>
  );
}
