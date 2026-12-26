import ScrollReveal from "@/components/ScrollReveal";
import Accordion from "@/components/Accordion";
import HorizontalSlider from "@/components/HorizontalSlider";
import "./investors.css";

export const metadata = {
  title: "Investor Information",
};

const ANNUAL_REPORTS = [
  {
    title: "FY 2024-25",
    subtitle: "Annual Report",
    alt: "FY 2024-25 Annual Report",
    href: "/investor-reports/annual-reports/annual-report-2024-25.pdf",
  },
  {
    title: "FY 2023-24",
    subtitle: "Annual Report",
    alt: "FY 2023-24 Annual Report",
    href: "/investor-reports/annual-reports/annual-report-2023-24.pdf",
  },
  {
    title: "FY 2022-23",
    subtitle: "Annual Report",
    alt: "FY 2022-23 Annual Report",
    href: "/investor-reports/annual-reports/annual-report-2022-23.pdf",
  },
  {
    title: "FY 2022-23",
    subtitle: "Annual Return",
    alt: "FY 2022-23 Annual Return",
    href: "/investor-reports/annual-reports/annual-return-2022-23.pdf",
  },
  {
    title: "FY 2021-22",
    subtitle: "Annual Report",
    alt: "FY 2021-22 Annual Report",
    href: "/investor-reports/annual-reports/annual-report-2021-22.pdf",
  },
  {
    title: "FY 2021-22",
    subtitle: "Annual Return",
    alt: "FY 2021-22 Annual Return",
    href: "/investor-reports/annual-reports/annual-return-2021-22.pdf",
  },
  {
    title: "Financial Results Snapshot",
    subtitle: "Financial Results",
    alt: "Financial Results Snapshot",
    href: "/investor-reports/annual-reports/financial-results-snapshot.pdf",
  },
];

const GENERAL_MEETING_NOTICES = [
  {
    title: "FY 2025-26",
    subtitle: "AGM Notice",
    alt: "FY 2025-26 AGM Notice",
    href: "/investor-reports/general-meeting-notices/general-meeting-notice-2025-26.pdf",
  },
  {
    title: "FY 2024-25",
    subtitle: "AGM Notice",
    alt: "FY 2024-25 AGM Notice",
    href: "/investor-reports/general-meeting-notices/general-meeting-notice-2024-25.pdf",
  },
  {
    title: "FY 2023-24",
    subtitle: "AGM Notice",
    alt: "FY 2023-24 AGM Notice",
    href: "/investor-reports/general-meeting-notices/general-meeting-notice-for-the-fy-2023-24.pdf",
  },
  {
    title: "FY 2022-23",
    subtitle: "AGM Notice",
    alt: "FY 2022-23 AGM Notice",
    href: "/investor-reports/general-meeting-notices/general-meeting-notice-for-the-fy-2022-23.pdf",
  },
  {
    title: "FY 2021-22",
    subtitle: "AGM Notice",
    alt: "FY 2021-22 AGM Notice",
    href: "/investor-reports/general-meeting-notices/general-meeting-notice-for-the-fy-2021-22.pdf",
  },
];

const OTHER_REPORTS = [
  {
    title: "CSR - Committee Composition & Approved Projects",
    subtitle: "Report",
    alt: "CSR - Committee Composition & Approved Projects",
    href: "/investor-reports/other-reports/csr-committee-composition-approved-projects.pdf",
  },
  {
    title: "Remuneration Policy",
    subtitle: "Policy",
    alt: "Remuneration Policy",
    href: "/investor-reports/other-reports/remuneration-policy.pdf",
  },
  {
    title: "Whistle Blower / Vigil Mechanism Policy",
    subtitle: "Policy",
    alt: "Whistle Blower / Vigil Mechanism Policy",
    href: "/investor-reports/other-reports/whistle-blower-policy.pdf",
  },
  {
    title: "Evidence of Cessation",
    subtitle: "Policy",
    alt: "Evidence of Cessation",
    href: "/investor-reports/other-reports/evidence-of-cessation.pdf",
  },
];

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}

function ReportSlider({ id, items }) {
  return (
    <div className="iv-stage">
      <HorizontalSlider id={id} className="iv-slider" arrowVariant="iv-arrow">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="iv-card"
          >
            <span className="iv-cover">
              <img loading="lazy" src="/anniual_report1.jpg" alt={item.alt} />
              <span className="iv-ov">
                <DownloadIcon />
                VIEW REPORT
              </span>
            </span>
            <b>{item.title}</b>
            <small>{item.subtitle}</small>
          </a>
        ))}
      </HorizontalSlider>
    </div>
  );
}

export default function InvestorsPage() {
  const accordionItems = [
    {
      id: "iv-ar",
      title: "ANNUAL REPORTS",
      bgImage: "/Annual-Reports-BG.jpg",
      content: <ReportSlider id="ar" items={ANNUAL_REPORTS} />,
    },
    {
      id: "iv-gm",
      title: "GENERAL MEETING NOTICE",
      bgImage: "/General-Meeting-Notice-bg.jpg",
      content: <ReportSlider id="gm" items={GENERAL_MEETING_NOTICES} />,
    },
    {
      id: "iv-or",
      title: "OTHER REPORTS",
      bgImage: "/Other-Reports.jpeg",
      content: <ReportSlider id="or" items={OTHER_REPORTS} />,
    },
  ];

  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 16%, rgba(235, 240, 250, 0.95) 0%, rgba(215, 224, 242, 0.65) 18%, rgba(26, 46, 118, 0) 42%), linear-gradient(125deg, rgba(64, 86, 158, 0.88) 0%, rgba(24, 43, 114, 0.85) 55%, rgba(10, 22, 71, 0.94) 100%), url('/investor-banner.webp')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Investor Information
          </h1>
        </div>
      </header>

      {/* INTRO */}
      <section className="iv-intro">
        <ScrollReveal className="wrap" system="eh">
          <p>
            Since 2010, JSSL has been at the forefront of transforming structural steel solutions
            into a benchmark of excellence. Over the past 14 years, we’ve successfully completed
            more than 200 projects, delivering over 750,000 tons of structural steel. Our expertise
            spans a wide range of sectors, from real estate and industrial projects to
            infrastructure, data centres, and retail. We are also expanding our footprint globally,
            having taken on multiple international projects. At JSSL, we remain dedicated to
            creating long-term value for our customers and ensuring we build a better tomorrow
            together.
          </p>
        </ScrollReveal>
      </section>

      {/* REPORTS ACCORDION */}
      <Accordion
        items={accordionItems}
        variant="investors"
        defaultOpenIndex={0}
        ariaLabel="Investor reports"
      />
    </>
  );
}
