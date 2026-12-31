import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import "./rdso.css";

export const metadata = {
  title: "Vendor Approval RDSO",
  description:
    "RDSO (Research Designs and Standards Organisation) vendor approval details, certifications, facilities, and compliance documents for JSW Severfield Structures Limited.",
};

function PdfIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
      <path d="M14 3v5h5M9 14h6M9 17h4" />
    </svg>
  );
}

function PdfLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rdso-pdf-link"
    >
      <PdfIcon />
      <span>{children}</span>
    </a>
  );
}

export default function RdsoPage() {
  return (
    <>
      <header
        className="ab-hero"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8) 0%, rgba(220, 235, 255, 0.55) 30%, rgba(10, 22, 71, 0) 70%), linear-gradient(105deg, rgba(20, 50, 120, 0.6) 0%, rgba(10, 25, 75, 0.4) 40%, rgba(6, 15, 50, 0.75) 100%), url('/RDSO.jpg')",
        }}
      >
        <div className="wrap">
          <h1 className="banner-head" style={{ color: "var(--blue)" }}>
            Vendor Approval
            <br />
            RDSO
          </h1>
          <p className="banner-p" style={{ color: "var(--blue)" }}>
            Approved fabrication facility details, certifications, testing capabilities, and
            compliance records.
          </p>
        </div>
      </header>

      <section className="rdso-page">
        <div className="wrap">
          <div className="rdso-intro-bar">
            <ScrollReveal as="h2" className="rdso-heading" system="eh">
              RDSO Certification
            </ScrollReveal>
            <Link href="/about-us#rdso" className="rdso-back">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
              Back to About Us
            </Link>
          </div>

          <ScrollReveal className="rdso-table-wrap" system="eh" delay={0.1}>
            <table className="rdso-table">
              <thead>
                <tr>
                  <th className="col-item" scope="col">
                    Item
                  </th>
                  <th className="col-info" scope="col">
                    Information
                  </th>
                  <th className="col-sub" scope="col">
                    Information Sub Tab
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Row 1 & 2: Ownership Detail (rowSpan=2) */}
                <tr>
                  <td rowSpan={2} className="rdso-group-cell">
                    Ownership Detail
                  </td>
                  <td className="rdso-info-label">
                    Board of Director, Partners Registration / Incorporation details, Memorandum
                    and Articles of association / partnership deed / LLP Agreement registered
                    address, Contact Information
                  </td>
                  <td>
                    <div className="rdso-stack">
                      <p>
                        <strong>Address:</strong> 07-08, B-Wing, Ground Floor, Art Guild House,
                        Phoenix Market City, L.B.S. Marg, Kurla (West), Mumbai 400070
                      </p>
                      <p>
                        <strong>Contact Number:</strong>{" "}
                        <a href="tel:+912267317000" className="rdso-tel">
                          +91 22 6731 7000
                        </a>
                      </p>
                      <div className="rdso-links">
                        <PdfLink href="/rdso/boardofdirectors.pdf">Board of Directors</PdfLink>
                      </div>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="rdso-info-label">Memorandum and Articles of Association</td>
                  <td>
                    <div className="rdso-links">
                      <PdfLink href="/rdso/moa-aoa.pdf">MOA and AOA</PdfLink>
                    </div>
                  </td>
                </tr>

                {/* Rows 3 to 15: Fabrication Units (rowSpan=13) */}
                <tr>
                  <td rowSpan={13} className="rdso-group-cell">
                    Fabrication Units
                  </td>
                  <td className="rdso-info-label">Address</td>
                  <td>
                    <div className="rdso-stack">
                      <p>
                        Near JSW 10MT Gate, Beside Cement Plant 2, Toranagallu, Dist: Bellary -
                        583275, Karnataka
                      </p>
                      <p>
                        <strong>Contact Number:</strong>{" "}
                        <a href="tel:+918395660000" className="rdso-tel">
                          +91 839 566 0000
                        </a>
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Row 4 */}
                <tr>
                  <td className="rdso-info-label">
                    Facility including details of machinery and plant
                  </td>
                  <td>
                    <div className="rdso-stack">
                      <div className="rdso-links">
                        <PdfLink href="/rdso/plant-layout.pdf">Template Layout Area</PdfLink>
                        <PdfLink href="/rdso/bellary-plant.pdf">Bellary Plant Pictures</PdfLink>
                      </div>
                      <ul className="rdso-list">
                        <li>
                          Fabrication Shop- Cutting, Drilling, Welding, Straightening, End Milling
                        </li>
                        <li>Blasting Shop</li>
                        <li>Metalizing &amp; Painting Shop</li>
                        <li>Assembly Area</li>
                        <li>Stacking Area</li>
                        <li>Any other Facility / Area / Shop</li>
                      </ul>
                    </div>
                  </td>
                </tr>

                {/* Row 5 */}
                <tr>
                  <td className="rdso-info-label">
                    Details of RDSO Approval (Item name &amp; item no. for which approved)
                  </td>
                  <td>
                    <div className="rdso-stack">
                      <p>
                        <strong>Registration ID:</strong> 31037
                      </p>
                      <p>
                        <strong>Annual Production Capacity:</strong> 114000
                      </p>
                      <p>
                        <strong>Last Quality Audit Done on:</strong> 04-02-2026
                      </p>
                      <p>
                        <strong>Next Quality Audit Done on:</strong> 31-03-2031
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Row 6 */}
                <tr>
                  <td className="rdso-info-label">
                    Firm&apos;s Registration Details (Under the Companies Act / MSME Act)
                  </td>
                  <td>
                    <div className="rdso-stack">
                      <p>
                        <strong>Corporate Identity Number :</strong> U28112MH2009PLC191045
                      </p>
                      <p>2008-2009 (Under Companies Act)</p>
                      <div className="rdso-links">
                        <PdfLink href="/rdso/certificate-of-incorporation.pdf">
                          Certificate of Incorporation
                        </PdfLink>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* Row 7 */}
                <tr>
                  <td className="rdso-info-label">Factory License Details</td>
                  <td>
                    <div className="rdso-stack">
                      <p>
                        <strong>Factory Licence No:</strong> MYBY905
                      </p>
                      <p>
                        <strong>License Validity:</strong> 31-12-2028
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Row 8 */}
                <tr>
                  <td className="rdso-info-label">ISO-9001 Certification</td>
                  <td>
                    <div className="rdso-stack">
                      <div className="rdso-links">
                        <PdfLink href="/rdso/iso-9001-2015.pdf">ISO 9001:2015</PdfLink>
                      </div>
                      <p>
                        <strong>Certifying Body:</strong> TUV-Nord
                      </p>
                      <p>
                        <strong>Date of Certification:</strong> 11-10-2024
                      </p>
                      <p>
                        <strong>Last Date of Surveillance Audit:</strong> 18-09-2025 to 20-09-2025
                      </p>
                      <p>
                        <strong>Last Day of Internal Audit with Details of Compliances:</strong>{" "}
                        24-05-2025
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Row 9 */}
                <tr>
                  <td className="rdso-info-label">
                    Organisation Chart (as per given template), Qualifications and Experience
                    Details (in brief)
                  </td>
                  <td>
                    <div className="rdso-links">
                      <PdfLink href="/rdso/organization-chart.pdf">Organization Chart</PdfLink>
                    </div>
                  </td>
                </tr>

                {/* Row 10 */}
                <tr>
                  <td className="rdso-info-label">
                    Details of Testing Facilities: (1. Physical, Chemical and Mechanical, 2. DPT,
                    3. UT / PAUT / RT)
                  </td>
                  <td>
                    <div className="rdso-links">
                      <PdfLink href="/rdso/undertaking-letter.pdf">
                        Outsourced - Undertaking Letter
                      </PdfLink>
                      <PdfLink href="/rdso/dpt.pdf">DPT</PdfLink>
                      <PdfLink href="/rdso/paut.pdf">PAUT</PdfLink>
                      <PdfLink href="/rdso/rt.pdf">RT</PdfLink>
                    </div>
                  </td>
                </tr>

                {/* Row 11 */}
                <tr>
                  <td className="rdso-info-label">Mandatory Approvals</td>
                  <td>
                    <div className="rdso-links">
                      <PdfLink href="/rdso/nabl.pdf">NABL Certificate of Testing Lab</PdfLink>
                      <PdfLink href="/rdso/aerb.pdf">
                        AERB Certificate of Radiography Agency
                      </PdfLink>
                      <PdfLink href="/rdso/asnt.pdf">ASNT Level 2 Certificate</PdfLink>
                    </div>
                  </td>
                </tr>

                {/* Row 12 */}
                <tr>
                  <td className="rdso-info-label">
                    Artisans involved in Cutting, Drilling, Welding, Blasting, Metalizing and
                    Painting etc.
                  </td>
                  <td>
                    <div className="rdso-stack">
                      <p>Qualification, Certification / Training / Refreshers Experience</p>
                      <div className="rdso-links">
                        <PdfLink href="/rdso/welder-training-record.pdf">
                          Welder Training Record
                        </PdfLink>
                        <PdfLink href="/rdso/painter-training-record.pdf">
                          Painter Training Record
                        </PdfLink>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* Row 13 */}
                <tr>
                  <td className="rdso-info-label">Power Demand and Installed Power Supply</td>
                  <td>
                    <div className="rdso-stack">
                      <p>
                        <strong>Power Demand:</strong> 1.5MW
                      </p>
                      <p>
                        <strong>Installed Power Supply:</strong> 4 X 2000KVA Transformer
                      </p>
                    </div>
                  </td>
                </tr>

                {/* Row 14 */}
                <tr>
                  <td className="rdso-info-label">
                    Details of executed Works / Supplies in last 5 years (in Nos. of Spans /
                    Tonnage / Nos.)
                  </td>
                  <td>
                    <div className="rdso-links">
                      <PdfLink href="/rdso/jssl-projects-last-5years.pdf">
                        JSSL Projects Executed in Last 5 Years
                      </PdfLink>
                    </div>
                  </td>
                </tr>

                {/* Row 15 */}
                <tr>
                  <td className="rdso-info-label">
                    Works in hand (in Nos. of Spans / Tonnage / Nos.)
                  </td>
                  <td>
                    <div className="rdso-links">
                      <PdfLink href="/rdso/jssl-ongoing-projects.pdf">
                        JSSL Ongoing or yet to Start Projects
                      </PdfLink>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
