import ScrollReveal from "@/components/ScrollReveal";
import "./management.css";

export const metadata = {
  title: "Management Team",
};

const MANAGEMENT_TEAM = [
  {
    name: "Dr Derek Randall",
    role: "Executive Chairman",
    image: "/images/pic-derek.jpg",
    reverse: false,
    bios: [
      "Dr Derek Randall has served as Chairman of JSSL since 2024, following his tenure as Managing Director from 2013. He also serves on the main board of Severfield Plc and the JSSL Joint Venture Board, and is Chairman of JSW Steel Metal Decking.",
      "Derek has built much of his career across the British steel and construction industries. Before joining Severfield Plc, he was Commercial Director of the Long Products Division, where he managed a sales portfolio of approximately £5 billion.",
      "Over the course of his career, he has held several international board positions and served on the Executive Council of the Steel Construction Institute.",
      "Derek holds an MBA from Warwick Business School and a Doctorate in Business Administration from Nottingham Business School. He has also contributed to the advisory boards of several universities across the United Kingdom.",
    ],
  },
  {
    name: "Mr Santanu Choudhury",
    role: "Chief Financial Officer",
    image: "/images/pic-santanu.jpg",
    reverse: true,
    bios: [
      "Santanu Choudhury has served as Chief Financial Officer of JSSL since January 2016. His experience spans business management, financial control, taxation, transaction structuring, strategy and stakeholder oversight.",
      "Before joining JSSL, Santanu was Chief Financial Officer at UGL India. He previously held several finance roles within Leighton’s India business and worked in consulting with leading audit firms, where he advised multinational corporations on financial matters related to operating in India.",
      "Santanu is a Chartered Accountant and Cost Accountant, certified by the Institute of Chartered Accountants of India and the Institute of Cost and Works Accountants of India respectively. He is also an alumnus of St Xavier’s College, Kolkata.",
    ],
  },
  {
    name: "Mr Tirthankar Roy",
    role: "Executive Director",
    image: "/images/pic-tirthankar.jpg",
    reverse: false,
    bios: [
      "As Executive Director and Chief Growth and Strategy Officer, Tirthankar Roy leads strategy, procurement and project delivery at JSSL. He plays a central role in advancing the company’s growth, shaping its strategic direction and guiding future investments and key business initiatives.",
      "Tirthankar brings more than two decades of experience across the construction and infrastructure sectors. He has held significant roles with organisations including Essar Projects, SREI Infrastructure, ICICI Bank and Ambuja Cement. He has also previously served as Chief Commercial Officer at JSSL.",
      "He holds an MPhil and an MBA in Finance. Tirthankar has also served as a finance faculty member at a leading business school and has contributed several articles to international magazines and journals.",
    ],
  },
  {
    name: "Mr Prasad Sawant",
    role: "Chief Technology Officer",
    image: "/images/pic-prasad.jpg",
    reverse: true,
    bios: [
      "Prasad Sawant has been associated with JSSL since 2013 and currently serves as Chief Technology Officer. He leads the Engineering and Design functions and drives new product development across the organisation.",
      "With more than two decades of experience in civil engineering, Prasad has worked across medical and research facilities, high rise developments, and large commercial and residential structures.",
      "Before joining JSSL, he was involved in the technical sales of steel construction long products at Tata Steel Europe. His experience combines structural design and analysis with strategic technical sales and the marketing of steel construction products and building concepts.",
      "Prasad holds a bachelor’s degree from the University of Mumbai and a master’s degree in civil engineering from Texas A&M University. He is also a licensed Professional Civil Engineer in California, a qualification he earned while working with KPFF Consulting Engineers in Los Angeles.",
    ],
  },
  {
    name: "Mr Ranjit Kumar Pillai",
    role: (
      <>
        Chief Human Resources Officer,
        <br />
        Special Projects, EHS and ESG
      </>
    ),
    image: "/images/pic-ranjitkumar.jpg",
    reverse: false,
    bios: [
      "Ranjit Kumar Pillai serves as Chief Human Resources Officer and Director of Special Projects, EHS and ESG at JSSL. He has held several leadership responsibilities within the company, including overseeing business improvement for two years and leading the HR, EHS and IT functions since 2009.",
      "Before joining JSSL, Ranjit worked in Corporate Human Resources at JSW Steel Limited. Prior to JSW, he led HR Operations and Learning and Development for the Crompton Greaves group at the corporate level. Earlier in his career, he managed the Sales HR function at Procter & Gamble.",
      "Ranjit holds an honours degree in Commerce and an MBA specialising in Human Resources and Industrial Relations, both from the University of Mumbai. He has completed the first group of the Company Secretary course and holds a certification from the Indian Society of Training and Development, New Delhi.",
      "A keen sportsman, Ranjit is also actively involved in the group’s sporting initiatives.",
    ],
  },
  {
    name: "Mr Bharatbhushan More",
    role: "Head of Operational Finance",
    image: "/images/pic-bharatbhushan-more.jpg",
    reverse: true,
    bios: [
      "Bharatbhushan More leads Operational Finance at JSSL, with responsibility for the finalisation of accounts, project governance, cost management, audits, corporate governance, banking and treasury management. He also works closely with business leaders on forecasting, budgeting and business strategy.",
      "With 22 years of experience across multiple industries, Bharat has been associated with JSSL since its inception. Before joining the company, he held roles with Wematch AG, Radha Krishna Hospitality under Sodexo, and Shah Knitwear Industries, an authorised manufacturer for Tommy Hilfiger.",
      "Bharat holds a degree in Commerce from the University of Mumbai.",
    ],
  },
  {
    name: "Mr Srinivasa Rao",
    role: "Head of Operations",
    image: "/images/pic-srinivasa.jpg",
    reverse: false,
    bios: [
      "Srinivasa Rao has been associated with JSSL since 2010 and currently leads the Estimation and Proposals Division. He coordinates with design, detailing and plant operations teams to ensure that strategic, business and commercial sales plans remain aligned and are executed effectively.",
      "He also oversees cost estimation and the development of technical and commercial proposals for all tenders.",
      "With more than 20 years of experience in estimation and construction planning, Srinivasa has held key roles with Reliance Industries, Larsen and Toubro Limited, Dodsal PTE Limited and Jaiprakash Associates Limited.",
      "He holds a bachelor’s degree in mechanical engineering and a postgraduate degree in piping engineering.",
    ],
  },
];

export default function ManagementPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.6) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%), url('/Management Team banner.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head banner-head-management" style={{ color: "var(--blue)" }}>Management Team</h1>
          <p className="banner-p banner-p-management" style={{ color: "var(--blue)" }}>
            JSSL’s leadership brings together extensive experience across steel, construction,
            engineering, finance, strategy, project delivery and people management. Their collective
            expertise guides the company’s growth and strengthens its ability to deliver complex
            structural steel solutions.
          </p>
        </div>
      </header>

      <section className="mt-list">
        <div className="wrap mt-wrap">
          {MANAGEMENT_TEAM.map((member) => (
            <article
              key={member.name}
              className={`mt-row${member.reverse ? " rev" : ""}`}
            >
              <ScrollReveal as="figure" className="mt-card" system="eh">
                <div className="mt-ph">
                  <img src={member.image} alt={member.name} />
                </div>
                <figcaption>
                  <b>{member.name}</b>
                  <span>{member.role}</span>
                </figcaption>
              </ScrollReveal>
              <ScrollReveal className="mt-bio" system="eh" delay={0.12}>
                {member.bios.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </ScrollReveal>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
