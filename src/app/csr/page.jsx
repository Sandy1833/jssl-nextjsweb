import ScrollReveal from "@/components/ScrollReveal";
import SplitSection from "@/components/SplitSection";
import "./csr.css";

export const metadata = {
  title: "Corporate Social Responsibility",
};

const CSR_SECTIONS = [
  {
    title: "Education",
    lead: (
      <>
        Education creates the foundation for stronger individuals and communities.
        <br />
        JSSL contributes across the learning journey, from early education to employability.
      </>
    ),
    bullets: [
      "Greater access to quality learning helps students from urban, semi urban and rural communities move forward.",
      "Teacher capacity building and training strengthens the quality of education delivered in classrooms.",
      "Skill enhancement and vocational training prepare individuals for better employment opportunities.",
    ],
    image: "/education_csr.jpg",
    imageAlt: "Education",
    reverse: false,
    gray: false,
  },
  {
    title: "Health Care",
    lead: (
      <>
        Good health shapes the quality of everyday life.
        <br />
        JSSL contributes to solutions that make healthcare, awareness and healthier living conditions
        more accessible.
      </>
    ),
    bullets: [
      "Affordable healthcare and greater awareness encourages informed and proactive healthcare choices.",
      "Focused interventions help address hunger, poverty and malnutrition.",
      "Access to clean water, sanitation and improved living conditions contributes to healthier communities.",
    ],
    image: "/Caring Pediatric Checkup.jpg",
    imageAlt: "Health care",
    reverse: true,
    gray: true,
  },
  {
    title: "Water and Environment",
    lead: (
      <>
        Healthy communities depend on healthy surroundings.
        <br />
        JSSL contributes to environmental protection and better management of shared natural
        resources.
      </>
    ),
    bullets: [
      "Conservation efforts help protect flora and fauna and preserve ecological balance.",
      "Improved sanitation and efficient waste management create cleaner and safer environments.",
    ],
    image: "/Environment.jpg",
    imageAlt: "Water and environment",
    reverse: false,
    gray: false,
  },
  {
    title: (
      <>
        Entrepreneurship for
        <br />
        Socio Economic Improvement
      </>
    ),
    lead: (
      <>
        Meaningful progress requires people and communities to have the resources, platforms and
        opportunities to participate.
        <br />
        JSSL contributes across cultural, social, sporting and research led initiatives.
      </>
    ),
    bullets: [
      "Art promotion and the development of libraries help strengthen access to culture and knowledge.",
      "Welfare measures provide assistance to war veterans, former service personnel, retired police personnel and their families.",
      "Rural, Paralympic and Olympic sports receive encouragement through assistance for athletes, mentors, trainers and coaches.",
      "Contributions to government relief funds help extend assistance to disadvantaged communities, including Scheduled Castes and Scheduled Tribes.",
      "Assistance to research institutions advances work across science, technology, engineering and medicine.",
    ],
    image: "/Entrepreneurship.jpg",
    imageAlt: "Entrepreneurship",
    reverse: true,
    gray: true,
  },
];

const POLICY_ITEMS = [
  {
    icon: "/csr/impact.png",
    title: "Impact Assessment",
    paragraphs: [
      "The Company strives to capture the impact (social/economic and developmental) of various initiatives through multiple mediums. The Company shall undertake impact assessment of programs wherever applicable. The impact assessment studies shall be conducted in such manner as may be prescribed under applicable provisions of the Act and the Rules made thereunder, as amended, from time to time.",
      "The reports of impact assessments, if applicable, shall be put up for review to the CSR Committee and Board of Directors of the Company and shall be annexed to the annual report on CSR.",
    ],
  },
  {
    icon: "/csr/board.png",
    title: (
      <>
        Board and its
        <br />
        Commitments
      </>
    ),
    paragraphs: [
      "The Board of JSSL has constituted a Corporate Social Responsibility Committee for implementing the CSR policies and is committed to comply with all the relevant provisions as envisaged under the Companies Act, 2013 and its relevant rules. The Committee will monitor and govern all CSR activities within the parameters set out under the Act and Rules.",
      "The Board shall ensure that the administrative overheads shall not exceed five percent of the total CSR expenditure of the Company for any financial year.",
      "The Board of the Company shall satisfy itself that the funds so disbursed have been utilized for the purposes and in the manner as approved by it, and the Chief Financial Officer of the Company or the person responsible for financial management shall certify to this effect.",
    ],
  },
  {
    icon: "/csr/csr.png",
    title: (
      <>
        Corporate Social
        <br />
        Responsibility
        <br />
        (CSR) Committee
      </>
    ),
    paragraphs: [
      "The CSR Committee will ensure that the company complies and meets its obligations under the Companies Act 2013 and the (Corporate Social Responsibility Policy) Rules, 2014, and that worthy causes are validated by it prior to support being selected, approved and given by the Board. The CSR Committee shall be fully empowered to revise, add and lay emphasis on specific areas for interventions based on the needs assessed.",
      "The Committee is further committed to ensure absolute financial discipline as required under the Act, Rules and the Schedule.",
      "The CSR Committee shall formulate and recommend to the Board an annual action plan consisting of the following:",
      <>
        1. The list of CSR programs that are approved to be undertaken in areas or subjects specified
        in Schedule VII of the Act.
        <br />
        2. The manner of execution of such programs.
        <br />
        3. The modalities of utilization of funds and implementation schedules for the programs.
        <br />
        4. Monitoring and reporting mechanism for the programs; &amp;
        <br />
        5. Details of need and impact assessment, if any, for the programs undertaken by the
        Company, provided that the Board may alter the Annual Action plan at any time during the
        financial year, as per the recommendation of its CSR Committee, based on the reasonable
        justification to that effect.
      </>,
      "The CSR Committee shall meet regularly to review the implementation of CSR programs/projects and give suitable direction.",
      "In case of an ongoing program, the Board of the Company shall monitor the implementation of the program with reference to the approved timelines and year-wise allocation and shall be competent to make modifications, if any, for smooth implementation of the program within the overall permissible time.",
      "“Ongoing Program” here means a multi-year program undertaken by the Company in fulfilment of its CSR obligation having timelines not exceeding three years excluding the financial year in which it was commenced and shall include such program that was initially not approved as a multi-year program but whose duration has been extended beyond one year by the board based on reasonable justification.",
    ],
  },
  {
    icon: "/csr/budget.png",
    title: "Budget",
    paragraphs: [
      "The Board of Directors of the Company shall ensure that minimum of 2% of the average net profits of the company made during the three immediately preceding financial years is spent on CSR initiatives undertaken by the Company. The “net profit” shall be calculated in accordance with the provisions of section 198 of the Companies Act, 2013.",
      "All expenditure towards the programs shall be diligently documented.",
      "Any surplus arising out of the CSR activities shall not form part of the business profit of the Company and shall be ploughed back into the same/similar program or shall be transferred to the Unspent CSR Account and spent in pursuance of CSR Policy and annual action plan of the Company or transfer such surplus amount to a Fund specified in Schedule VII, within a period of six months of the expiry of the financial year.",
      "Where a Company spends an amount more than requirement provided under Section 135 of the Companies Act, 2013, such excess amount may be set off against the requirement to spend under Section 135, up to immediate succeeding three financial years subject to the conditions that:",
      <>
        1. The excess amount available for set off shall not include the surplus arising out of the
        CSR activities, if any; and
        <br />
        2. The Board of the Company shall pass a resolution to that effect.
      </>,
    ],
  },
  {
    icon: "/csr/treatment.png",
    title: (
      <>
        Treatment with
        <br />
        respect to unspent
        <br />
        CSR amount
      </>
    ),
    paragraphs: [
      "If the Company fails to spend prescribed CSR amount, the Board shall, in its report specify the reasons for not spending the amount and unless the unspent amount relates to any ongoing project and transfer such unspent amount to a Fund specified in Schedule VII, within a period of six months of the expiry of the financial year.",
      "Any prescribed CSR amount remaining unspent pursuant to any ongoing project, undertaken by a Company in pursuance of its Corporate Social Responsibility Policy, shall be transferred by the Company within a period of thirty days from the end of the financial year to a special account to be opened by the Company in that behalf for that financial year in any scheduled bank to be called the Unspent Corporate Social Responsibility Account, and such amount shall be spent by the Company in pursuance of its obligation towards the Corporate Social Responsibility Policy within a period of three financial years from the date of such transfer, failing which, the Company shall transfer the same to a Fund specified in Schedule VII, within a period of thirty days from the date of completion of the third financial year.",
      "The details of the CSR programs shall be communicated through the Company’s website to the relevant stakeholders and feedback received, if any, shall be used for further refinement of the CSR programs.",
      "Overall the Board is committed to comply with all related provisions of the Companies Act, 2013 along with Schedule VII and (Corporate Social Responsibility Policy) Rules, 2014, and all their amendments on an on-going basis.",
    ],
  },
];

export default function CsrPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 22, 71, 0.2) 0%, rgba(10, 22, 71, 0.95) 100%), url('/CSR_1.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head">
            Corporate Social
            <br />
            Responsibility
          </h1>
          <p className="banner-p">Progress that reaches beyond structures</p>
        </div>
      </header>

      {/* INTRO */}
      <section className="eh-intro cs-intro">
        <ScrollReveal className="wrap" system="eh">
          <p>
            JSSL’s responsibility extends to the communities around its offices and manufacturing
            facilities. Through focused interventions, the company seeks to improve access,
            strengthen opportunity and contribute to lasting social and economic progress.
          </p>
        </ScrollReveal>
      </section>

      {/* FOCUS AREAS */}
      {CSR_SECTIONS.map((sec, idx) => (
        <SplitSection
          key={idx}
          className="cs-split"
          title={sec.title}
          lead={sec.lead}
          bullets={sec.bullets}
          image={sec.image}
          imageAlt={sec.imageAlt}
          reverse={sec.reverse}
          gray={sec.gray}
        />
      ))}

      {/* POLICY DETAILS */}
      <section className="cs-pol">
        <div className="wrap">
          {POLICY_ITEMS.map((item, idx) => (
            <ScrollReveal as="article" className="cs-item" system="eh" key={idx}>
              <div className="cs-h">
                <img src={item.icon} alt="" />
                <h3>{item.title}</h3>
              </div>
              <div className="cs-b">
                {item.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
