import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import CountUpStat from "@/components/CountUpStat";
import GalleryStrip from "@/components/GalleryStrip";
import CertificateSlider from "@/components/CertificateSlider";
import "./manufacturing.css";

export const metadata = {
  title: "Manufacturing",
};

const CAPABILITY_CARDS = [
  {
    icon: "/capabilities/acre.png",
    to: 65,
    locale: "en-US",
    suffix: "",
    unit: "acres",
    label: null,
  },
  {
    icon: "/capabilities/manufacturing.png",
    to: 2,
    locale: "en-US",
    suffix: "",
    unit: null,
    label: "manufacturing units",
  },
  {
    icon: "/capabilities/sqft.png",
    to: 800000,
    locale: "en-IN",
    suffix: "",
    unit: "sq. ft.",
    label: "covered area",
  },
  {
    icon: "/capabilities/capacity.png",
    to: 270000,
    locale: "en-IN",
    suffix: "+",
    unit: null,
    label: (
      <>
        tonnes annual
        <br />
        fabrication capacity
      </>
    ),
  },
];

const PROCESS_GALLERY = [
  { src: "/process/Raw material yard.jpg", alt: "Raw material yard", caption: "Raw material yard" },
  { src: "/process/CNC Operation.jpg", alt: "CNC Operation", caption: "CNC Operation" },
  { src: "/process/Fabrication.jpg", alt: "Fabrication", caption: "Fabrication" },
  { src: "/process/Welding.jpg", alt: "Welding", caption: "Welding" },
  { src: "/process/Painting.jpg", alt: "Painting", caption: "Painting" },
  { src: "/process/Dispatch.jpg", alt: "Dispatch", caption: "Dispatch" },
  { src: "/process/Gas Cutting.jpg", alt: "Gas Cutting", caption: "Gas Cutting" },
  { src: "/process/Shifting.jpg", alt: "Shifting", caption: "Shifting" },
  { src: "/process/Shot Blasting.jpg", alt: "Shot Blasting", caption: "Shot Blasting" },
  { src: "/process/Beam Fabrication.jpg", alt: "Beam Fabrication", caption: "Beam Fabrication" },
  { src: "/process/Auto Weld.jpg", alt: "Auto Weld", caption: "Auto Weld" },
  { src: "/process/Turnover.jpg", alt: "Turnover", caption: "Turnover" },
];

const CERTIFICATES = [
  {
    src: "/certificates/iso-9001-2015_.jpg",
    fullSrc: "/certificates/iso-9001-2015_.jpg",
    title: "ISO 9001:2015",
  },
  {
    src: "/certificates/imgi_10_pic-cert-quality-big.jpg",
    fullSrc: "/certificates/imgi_10_pic-cert-quality-big.jpg",
    title: "Quality Policy",
  },
  {
    src: "/certificates/imgi_4_ce-certificate.jpg",
    fullSrc: "/certificates/ce-certificate_2.jpg",
    title: "CE Certificate",
  },
  {
    src: "/certificates/bhel-approval_01.jpg",
    fullSrc: "/certificates/bhel-approval_01.jpg",
    title: "BHEL Approval",
  },
  {
    src: "/certificates/imgi_12_iso-9001.jpg",
    fullSrc: "/certificates/imgi_12_iso-9001.jpg",
    title: "ISO 9001:2008",
  },
  {
    src: "/certificates/ntpc-approval.jpg",
    fullSrc: "/certificates/ntpc-approval.jpg",
    title: "NTPC Approval",
  },
  {
    src: "/certificates/rdso-approval_01.jpg",
    fullSrc: "/certificates/rdso-approval_01.jpg",
    title: "RDSO Approval",
  },
  {
    src: "/certificates/imgi_13_new-iso.jpg",
    fullSrc: "/certificates/imgi_13_new-iso.jpg",
    title: "ISO 14001:2004 OHSAS 18001:2007",
  },
];

export default function ManufacturingPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.5) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%), url('/industrial-factory.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Two strengths.
            <br />
            One structural steel leader.
          </h1>
        </div>
      </header>

      {/* INTRO */}
      <section className="mf-intro">
        <ScrollReveal className="wrap" system="eh">
          <p>
            The future of structural steel lies in how intelligently it is engineered and
            manufactured. At JSSL, digital engineering, CNC-controlled machinery and integrated
            fabrication processes come together to translate complex designs into precision-built
            structures.
          </p>
        </ScrollReveal>
      </section>

      {/* FACTORY */}
      <section className="mf-band" style={{ backgroundImage: "url('/Factory.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h2" system="eh">
            Factory
          </ScrollReveal>
        </div>
      </section>
      <section className="mf-block">
        <div className="wrap">
          <ScrollReveal as="div" system="eh">
            <Link href="/fabrication" className="mf-card">
              <img src="/factory_view (1).jpg" alt="Factory Aerial View" />
              <h3>
                ENGINEERED TO
                <br />
                DELIVER PRECISION AT SCALE
              </h3>
            </Link>
          </ScrollReveal>
          <ScrollReveal as="p" className="mf-p" system="eh" delay={0.1}>
            Spread across 65 acres in Bellary, Karnataka, JSSL’s manufacturing facility comprises two units with approximately 8,00,000 sq. ft. of covered area and an annual fabrication capacity of 175,000+ tonnes.<br/>
Here, digital engineering meets automated production. NC files generated directly from TEKLA models feed into CNC-controlled machinery, translating design data into accurately fabricated components.<br/>
A distinctive bogey system moves fabrication lots of approximately 20 MT through assembly, inspection, welding and painting along integrated rail lines. By aligning production with site erection sequences, it reduces material handling and operational time.<br/>
Qualified, coded welders use automated GMAW, MIG and SAW equipment, supported by trained and certified quality inspectors.<br/>
The facility also houses an in-house composite metal deck profiling machine and INDISEC, JSSL’s specialised technology for manufacturing plated sections and asymmetrical floor beams, with material thickness capability of up to 100 mm.

          </ScrollReveal>
          {/* <ScrollReveal system="eh" delay={0.15}>
            <Link href="/fabrication" className="mf-more">
              READ MORE
            </Link>
          </ScrollReveal> */}
        </div>
      </section>

      {/* CAPABILITIES AT A GLANCE */}
      <section className="gl">
        <div className="wrap">
          <ScrollReveal as="h2" system="eh">
            Capabilities at
            <br />a Glance
          </ScrollReveal>
          <div className="gl-grid" id="glGrid">
            {CAPABILITY_CARDS.map((card, idx) => (
              <ScrollReveal
                as="article"
                key={card.icon}
                className="gl-card"
                system="eh"
                delay={idx * 0.1}
              >
                <img src={card.icon} alt="" />
                <b className="gl-v">
                  <CountUpStat
                    as="span"
                    to={card.to}
                    suffix={card.suffix}
                    locale={card.locale}
                    duration={1600}
                    suffixAtEndOnly={Boolean(card.suffix)}
                  />
                  {card.unit && (
                    <>
                      {" "}
                      {card.unit === "acres" ? <small>acres</small> : card.unit}
                    </>
                  )}
                </b>
                {card.label && <small>{card.label}</small>}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS & EQUIPMENT */}
      <section className="mf-band" style={{ backgroundImage: "url('/woodworking.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h2" system="eh">
            Process &amp; Equipment
          </ScrollReveal>
        </div>
      </section>
      <section className="mf-block">
        <div className="wrap">
          <ScrollReveal as="div" system="eh">
            <Link href="/fabrication" className="mf-card">
              <img src="/factory-workshop.jpg" alt="Workshop Interior" />
              <h3>
                WHERE DIGITAL PRECISION TRANSLATES
                <br />
                INTO ON GROUND EXCELLENCE
              </h3>
            </Link>
          </ScrollReveal>
          <ScrollReveal as="p" className="mf-p" system="eh" delay={0.1}>
            From TEKLA-generated NC data to CNC-controlled processing and automated welding, JSSL’s manufacturing ecosystem connects engineering intent with precision execution. Specialised machinery and integrated production processes enable components to be manufactured in alignment with project specifications and planned erection sequences.
          </ScrollReveal>
          {/* <ScrollReveal system="eh" delay={0.15}>
            <Link href="/fabrication" className="mf-more">
              READ MORE
            </Link>
          </ScrollReveal> */}
        </div>
      </section>

      <GalleryStrip id="mfstrip" className="mf-gal" items={PROCESS_GALLERY} showArrows />

      {/* QUALITY */}
      <section className="mf-band" style={{ backgroundImage: "url('/quality.jpg')" }}>
        <div className="wrap">
          <ScrollReveal as="h2" system="eh">
            Quality
          </ScrollReveal>
        </div>
      </section>
      <section className="mf-block">
        <div className="wrap">
          <ScrollReveal as="div" system="eh">
            <Link href="/ehs" className="mf-card">
              <img src="/confidence.jpg" alt="Quality Engineer" />
              <h3>
                CONFIDENCE ENGINEERED
                <br />
                AT EVERY STAGE.
              </h3>
            </Link>
          </ScrollReveal>
          <ScrollReveal as="p" className="mf-p" system="eh" delay={0.1}>
            Quality at JSSL is built into the entire project lifecycle, from initial enquiry and design to material procurement, fabrication and erection. Defined inspection procedures, qualified personnel and a commitment to continuous improvement underpin a systematic approach to quality assurance and customer requirements.
          </ScrollReveal>
          {/* <ScrollReveal system="eh" delay={0.15}>
            <Link href="/ehs" className="mf-more">
              READ MORE
            </Link>
          </ScrollReveal> */}
        </div>
      </section>

      {/* CERTIFICATIONS & APPROVALS */}
      <section className="fb">
        <ScrollReveal className="wrap" system="eh">
          <CertificateSlider items={CERTIFICATES} />
        </ScrollReveal>
      </section>
    </>
  );
}
