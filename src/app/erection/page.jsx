import FeatureRowList from "@/components/FeatureRowList";
import DualImageLinkCards from "@/components/DualImageLinkCards";
import "./erection.css";

export const metadata = {
  title: "Erection",
};

const ERECTION_FEATURES = [
  {
    icon: "/erection_icons/planning.png",
    iconAlt: "Sequenced Delivery",
    title: (
      <>
        Sequenced
        <br />
        Delivery
      </>
    ),
    paragraphs: [
      "Deliveries are carefully planned and sequenced so components arrive at the site in the right order, ensuring smooth progress and minimizing delays on site.",
    ],
  },
  {
    icon: "/erection_icons/cube.png",
    iconAlt: "Accurate Assembly",
    title: "Accurate Assembly",
    paragraphs: [
      "All steel structures are precision-fabricated and pre-checked before shipment, enabling accurate assembly on site and minimizing rework.",
    ],
  },
  {
    icon: "/erection_icons/group-chat.png",
    iconAlt: "Erection Teams",
    title: "Erection Teams",
    paragraphs: [
      "Our experienced erection teams are trained to follow strict safety and quality standards, executing complex steel structures efficiently and reliably.",
    ],
  },
  {
    icon: "/erection_icons/manufacturing.png",
    iconAlt: "Equipment",
    title: "Equipment",
    paragraphs: ["We deploy a wide range of lifting and erection equipment, including:"],
    bullets: [
      "Crawler cranes",
      "Mobile cranes",
      "Tower cranes",
      "Hydraulic jacks",
      "Boom lifts & scissor lifts",
    ],
  },
  {
    icon: "/erection_icons/labor-day.png",
    iconAlt: "Working at Height",
    title: "Working at Height",
    paragraphs: [
      "Strict safety protocols, certified fall-arrest systems, and trained personnel ensure that all work at height is carried out safely and in compliance with industry standards.",
    ],
  },
];

const RELATED_LINKS = [
  {
    href: "/fabrication",
    image: "/Fabrication (1).jpg",
    alt: "Fabrication",
    title: "FABRICATION",
  },
  {
    href: "/expertise",
    image: "/Erection.jpg",
    alt: "Design & Engineering",
    title: "DESIGN & ENGINEERING",
  },
];

export default function ErectionPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.4) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%), url('/erection_banner.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>Erection</h1>
          <p className="banner-p" style={{ color: "var(--blue)" }}>Precision Planned into Every Lift</p>
        </div>
      </header>

      {/* INTRO */}
      <section className="erection-intro">
        <div className="wrap">
          <p>
            Our erection process is planned before the work reaches the project site. A survey is
            conducted to check the alignment of the foundation and the structural footprint,
            allowing any discrepancies to be corrected before deliveries and construction begin.
          </p>
        </div>
      </section>

      {/* ERECTION FEATURES LIST */}
      <FeatureRowList rows={ERECTION_FEATURES} />

      {/* RELATED LINKS */}
      <DualImageLinkCards cards={RELATED_LINKS} />
    </>
  );
}
