import ScrollReveal from "@/components/ScrollReveal";
import "./newsroom.css";

export const metadata = {
  title: "Media Room",
};

const MEDIA_ARTICLES = [
  {
    newspaper: "Gandhinagar Samachar",
    date: "19 December 2026",
    dateTime: "2026-03-12",
    image: "/newsroom/Gandhinagar-Samachar.jpg",
    pdf: "/newsroom/Gandhinagar Samachar Edition 19-12-2026.pdf",
  },
  {
    newspaper: "JAIHIND",
    date: "19 December 2026",
    dateTime: "2026-02-28",
    image: "/newsroom/JAIHIND.jpg",
    pdf: "/newsroom/JAIHIND E-PAPER-19-12-2026.pdf",
  },
  {
    newspaper: "ManavMitra",
    date: "18 December 2026",
    dateTime: "2026-01-15",
    image: "/newsroom/ManavMitra.jpg",
    pdf: "/newsroom/ManavMitra-18_12_2026.pdf",
  },
  {
    newspaper: "PR Coverage - JSSL Juncture Gandhinagar",
    date: "03 December 2025",
    dateTime: "2025-12-03",
    image: "/newsroom/pr-coverage-gandhinagar.png",
    pdf: "/newsroom/PR Coverage - JSSL Juncture Gandhinagar.pdf",
  },
  {
    newspaper: "Western Times",
    date: "19 December 2025",
    dateTime: "2026-12-19",
    image: "/newsroom/WesternTimes.jpg",
    pdf: "/newsroom/WesternTimes.pdf",
  },
  {
    newspaper: "Business Standard",
    date: "07 October 2025",
    dateTime: "2026-12-18",
    image: "/newsroom/Business_standard_1.5lakhtonnes.jpg",
    pdf: "/newsroom/1.5 lakh tonnes_BS.pdf",
  },
  {
    newspaper: "Press Trust India",
    date: "07 October 2025",
    dateTime: "2026-12-18",
    image: "/newsroom/press_trust_india1.5lakhtonnes.jpg",
    pdf: "/newsroom/1.5 lakh tonnes_PTI.pdf",
  },
  {
    newspaper: "News18",
    date: "07 October 2025",
    dateTime: "2026-12-18",
    image: "/newsroom/news181.5lakhtonnes.jpg",
    pdf: "/newsroom/1.5 lakh tonnes_news18.pdf",
  },
  {
    newspaper: "Economic Times",
    date: "07 October 2025",
    dateTime: "2026-12-18",
    image: "/newsroom/Economic_times1.5lakhtonnes.jpg",
    pdf: "/newsroom/1.5 lakh tonnes_ET.pdf",
  },
];

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function NewsroomPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 16%, rgba(235, 240, 250, 0.95) 0%, rgba(215, 224, 242, 0.65) 18%, rgba(26, 46, 118, 0) 42%), linear-gradient(125deg, rgba(64, 86, 158, 0.88) 0%, rgba(24, 43, 114, 0.85) 55%, rgba(10, 22, 71, 0.94) 100%), url('/news-banner.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            News Room
          </h1>
        </div>
      </header>

      <section className="nr">
        <div className="wrap">
          <ScrollReveal as="h2" className="nr-h" system="eh">
            Discover Our Media Articles
          </ScrollReveal>

          <div className="nr-grid">
            {MEDIA_ARTICLES.map((article, idx) => (
              <ScrollReveal
                as="a"
                key={article.pdf}
                href={article.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="nr-card"
                system="eh"
                delay={(idx % 3) * 0.1}
              >
                <span className="nr-pic">
                  <img loading="lazy" src={article.image} alt={article.newspaper} />
                </span>
                <span className="nr-body">
                  <h3>{article.newspaper}</h3>
                  <time dateTime={article.dateTime}>
                    <CalendarIcon />
                    {article.date}
                  </time>
                  <span className="nr-read">
                    READ ARTICLE <ArrowRightIcon />
                  </span>
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
