import Link from "next/link";

const LINKEDIN_URL = "https://www.linkedin.com/company/jsw-severfield-structures-ltd/";

export default function Footer() {
  return (
    <footer>
      <div className="wrap fgrid">
        <div className="fbrand">
          <Link href="/" className="logo" aria-label="JSSL">
            <img src="/images/logo.png" alt="JSSL - JSW Severfield Structures Limited" />
          </Link>
          <strong>JSW SEVERFIELD STRUCTURES LIMITED</strong>
          <address>
            07-08, B-WING, GROUND FLOOR,
            <br />
            ART GUILD HOUSE, PHOENIX CITY,
            <br />
            L.B.S. MARG, KURLA (WEST), MUMBAI - 400070.
          </address>
          <p>
            CONTACT: <a href="tel:+912267317000">+ 91 2267317000</a> &nbsp;|&nbsp; EMAIL:{" "}
            <a href="mailto:info@jssl.in">INFO@JSSL.IN</a>
          </p>
        </div>

        <nav className="fcols" aria-label="Footer">
          <div>
            <b>ABOUT US</b>
            <Link href="/about-us#introduction">INTRODUCTION</Link>
            <Link href="/management">MANAGEMENT TEAM</Link>
            <Link href="/about-us#awards">AWARDS &amp; RECOGNITION</Link>
            <Link href="/investors">INVESTOR INFORMATION</Link>
            <Link href="/ehs">EHS</Link>
            <Link href="/csr">CSR</Link>
            <Link href="/rdso">RDSO</Link>
          </div>
          <div>
            <b>OUR EXPERTISE</b>
            <Link href="/expertise">DESIGN &amp; ENGINEERING</Link>
            <Link href="/fabrication">FABRICATION</Link>
            <Link href="/erection">ERECTION</Link>
          </div>
          <div>
            <b>PROJECTS</b>
            <Link href="/projects#real-estate">REAL ESTATE</Link>
            <Link href="/projects#industrial">INDUSTRIAL</Link>
            <Link href="/projects#infrastructure">INFRASTRUCTURE</Link>
            <a
              href="https://www.severfield.com/projects/"
              target="_blank"
              rel="noopener noreferrer"
            >
              SEVERFIELD UK PROJECTS
            </a>
          </div>
          <div>
            <b>
              <Link href="/">HOME</Link>
            </b>
            <Link href="/manufacturing">MANUFACTURING</Link>
            <Link href="/careers">CAREERS</Link>
            <Link href="/contact">CONTACT US</Link>
          </div>
        </nav>
      </div>

      <div className="wrap fbot">
        <p>
          © 2026 · JSW SEVERFIELD STRUCTURES LIMITED ALL RIGHTS RESERVED.{" "}
          <Link href="/privacy-policy">PRIVACY POLICY</Link> |{" "}
          <Link href="/terms-of-use">TERMS OF USE</Link> | <Link href="/sitemap">SITEMAP</Link>
          <br />
          SITE CREATED BY CONCEPT
        </p>
        <div className="soc">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="JSSL on LinkedIn"
          >
            <img src="/linkedin-svgrepo-com.svg" alt="LinkedIn" />
          </a>
        </div>
      </div>

      <div className="redline" />
    </footer>
  );
}
