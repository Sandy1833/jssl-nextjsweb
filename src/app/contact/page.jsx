import ScrollReveal from "@/components/ScrollReveal";
import DualImageLinkCards from "@/components/DualImageLinkCards";
import "./contact.css";

export const metadata = {
  title: "Contact Us",
};

const MUMBAI_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=JSW+Severfield+Structures+Art+Guild+House+Phoenix+Market+City+Kurla+Mumbai";
const BELLARY_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=JSW+Severfield+Structures+Toranagallu+Bellary";

const OFFICE_LOCATIONS = [
  {
    href: MUMBAI_MAP_URL,
    external: true,
    image: "/project1.jpeg",
    alt: "Mumbai Headquarters",
    title: (
      <>
        MUMBAI JSSL
        <br />
        HEADQUARTERS
      </>
    ),
    address: (
      <>
        07-08, B-Wing, Ground Floor,
        <br />
        Art Guild House, Phoenix Market City,
        <br />
        L.B.S. Marg, Kurla (West),
        <br />
        Mumbai 400070
      </>
    ),
    phone: "+91 22 67317000",
    phoneHref: "tel:+912267317000",
    mapHref: MUMBAI_MAP_URL,
    mapLabel: "VIEW MAP",
  },
  {
    href: BELLARY_MAP_URL,
    external: true,
    image: "/project2.jpeg",
    alt: "Bellary Factory",
    title: (
      <>
        BELLARY
        <br />
        JSSL FACTORY
      </>
    ),
    address: (
      <>
        Near JSW 10MT Gate,
        <br />
        Beside Cement Plant 2,
        <br />
        Toranagallu, Dist: Bellary - 583275,
        <br />
        Karnataka
      </>
    ),
    phone: "+91 8395 660000",
    phoneHref: "tel:+918395660000",
    mapHref: BELLARY_MAP_URL,
    mapLabel: "VIEW MAP",
  },
];

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A15 15 0 013 5a2 2 0 012-2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 16%, rgba(235, 240, 250, 0.95) 0%, rgba(215, 224, 242, 0.65) 18%, rgba(26, 46, 118, 0) 42%), linear-gradient(125deg, rgba(64, 86, 158, 0.88) 0%, rgba(24, 43, 114, 0.85) 55%, rgba(10, 22, 71, 0.94) 100%), url('/contact_banner.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Contact Us
          </h1>
        </div>
      </header>

      {/* OFFICE LOCATIONS */}
      <DualImageLinkCards cards={OFFICE_LOCATIONS} />

      {/* SALES / FABRICATION PARTNER */}
      <section className="ct-help" style={{ backgroundImage: "url('/office_banner.jpg')" }}>
        <div className="wrap ct-cols">
          <ScrollReveal className="ct-l" system="eh">
            <span className="ct-ico">
              <img src="/contact/For sales icon.png" alt="Sales enquiries" />
            </span>
            <h3>
              FOR SALES ENQUIRIES
              <br />
              PLEASE CONTACT:
            </h3>
            <a href="tel:+912267317000" className="ct-row">
              <PhoneIcon />
              <span>+91 22 6731 7000</span>
            </a>
            <a href="mailto:sales@jssl.in" className="ct-row">
              <MailIcon />
              <span>SALES@JSSL.IN</span>
            </a>
          </ScrollReveal>

          <ScrollReveal className="ct-r" system="eh" delay={0.15}>
            <span className="ct-ico">
              <img src="/contact/icon 2.png" alt="Accredited fabrication partner" />
            </span>
            <h3>
              TO BECOME OUR ACCREDITED
              <br />
              FABRICATION PARTNER
              <br />
              PLEASE CONTACT:
            </h3>
            <a href="tel:+917879904349" className="ct-row">
              <PhoneIcon />
              <span>+91 7879 904349</span>
            </a>
            <a href="mailto:ankur.agarwal@jssl.in" className="ct-row">
              <MailIcon />
              <span>ANKUR.AGARWAL@JSSL.IN</span>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
