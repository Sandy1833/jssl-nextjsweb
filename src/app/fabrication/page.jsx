import ScrollReveal from "@/components/ScrollReveal";
import SplitSection from "@/components/SplitSection";
import DualImageLinkCards from "@/components/DualImageLinkCards";
import "./fabrication.css";

export const metadata = {
  title: "Fabrication",
};

const FABRICATION_SECTIONS = [
  {
    title: (
      <>
        Material Planning, Cutting
        <br />
        and Drilling
      </>
    ),
    paragraphs: [
      "Our information management software calculates job specific material take offs at the raw material yard. Band saws cut beams to the required length, while multi axis drilling machines simultaneously drill the flanges and webs.",
    ],
    image: "/fabrication_page/CNC Drilling Steel Beam.jpg",
    imageAlt: "Material Planning, Cutting and Drilling",
    reverse: false,
    gray: false,
  },
  {
    title: "Surface Preparation",
    paragraphs: [
      "Online abrasive shot blasting is integrated into our fabrication lines, a capability unique to JSSL. Steel surfaces are cleaned to the SA 2.5 standard before welding and painting. Our dedicated Bit Shop produces fittings using computer controlled gas and plasma cutting, angle cropping, bevelling, stamping and marking equipment. Every fitting is also shot blasted to the SA 2.5 standard.",
    ],
    image: "/fabrication_page/Steel Beam Entering Misty Coating Chamber.jpg",
    imageAlt: "Surface Preparation",
    reverse: true,
    gray: true,
  },
  {
    title: "Assembly and Finishing",
    paragraphs: [
      "Motorised bogey lines carry loads of up to 20 tonnes through assembly, welding and painting. Inspections take place after each stage, and painting is completed within eight hours of shot blasting. The finished paintwork comes with a 15 year guarantee.",
    ],
    image: "/fabrication_page/Industrial Welder Sparks in Factory.jpg",
    imageAlt: "Assembly and Finishing",
    reverse: false,
    gray: false,
  },
  {
    title: "Indisec Beams",
    paragraphs: [
      "Developed for the steel construction sector in India, Indisec is a range of long span cellular and bespoke plated beams that are not readily available in the market. The range holds a leading position in design and fabrication, supported by complete capabilities to design and manufacture these sections.",
      "Indisec beams can replace conventional rolled sections with lighter, stronger and longer spanning alternatives.",
    ],
    image: "/fabrication_page/Industrial Beam with Circular Apertures.jpg",
    imageAlt: "Indisec Beams",
    reverse: true,
    gray: true,
  },
  {
    title: "Metal Decking",
    paragraphs: [
      "Our internal profiling machines manufacture TR60 and TR80 metal decking for different multistorey construction requirements. The profiles enable spans of up to 4.5 metres and create composite slabs that save 50 per cent reinforcement and 30 per cent concrete.",
      "Metal decking also reduces crane hook time during erection, enabling faster construction.",
    ],
    image: "/fabrication_page/Galvanized Metal Decking Close-Up.jpg",
    imageAlt: "Metal Decking",
    reverse: false,
    gray: false,
  },
  {
    title: "Sequenced Delivery",
    paragraphs: [
      "The completed steelwork is fabricated, loaded and delivered to the project site in an erectable sequence.",
    ],
    image: "/fabrication_page/Steel-Beam Hauler on the Open Road.jpg",
    imageAlt: "Sequenced Delivery",
    reverse: true,
    gray: true,
  },
];

const RELATED_LINKS = [
  {
    href: "/erection",
    image: "/Erection.jpg",
    alt: "Erection",
    title: "ERECTION",
  },
  {
    href: "/expertise",
    image: "/Fabrication (1).jpg",
    alt: "Design & Engineering",
    title: "DESIGN & ENGINEERING",
  },
];

export default function FabricationPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.4) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%), url('/fabrication-banner.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>Fabrication</h1>
          <p className="banner-p" style={{ color: "var(--blue)" }}>Complex Steelwork, Precisely Engineered</p>
        </div>
      </header>

      {/* INTRO */}
      <section className="fa-intro">
        <ScrollReveal className="wrap" system="eh">
          <p>
            JSSL combines digital modelling with automated manufacturing at its facility in Bellary.
            Project designs are developed into detailed Tekla models and transferred electronically
            to CNC controlled machinery for accurate fabrication.
          </p>
        </ScrollReveal>
      </section>

      {/* FABRICATION STAGES */}
      {FABRICATION_SECTIONS.map((sec, idx) => (
        <SplitSection
          key={idx}
          className="fa-split"
          bodyClassName="fa-p"
          title={sec.title}
          paragraphs={sec.paragraphs}
          image={sec.image}
          imageAlt={sec.imageAlt}
          reverse={sec.reverse}
          gray={sec.gray}
        />
      ))}

      {/* RELATED LINKS */}
      <DualImageLinkCards cards={RELATED_LINKS} />
    </>
  );
}
