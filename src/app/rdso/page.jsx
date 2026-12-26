import Link from "next/link";
import ProjectDetailImage from "@/components/ProjectDetailImage";
import "./rdso.css";

export const metadata = {
  title: "Vendor Approval RDSO",
  description:
    "RDSO (Research Designs and Standards Organisation) vendor approval certificate for JSW Severfield Structures Limited.",
};

export default function RdsoPage() {
  return (
    <section className="rdso-page">
      <div className="wrap">
        <div className="rdso-head">
          <div>
            <h1 className="rdso-title">Vendor Approval RDSO</h1>
            <p className="rdso-sub">
              JSW Severfield Structures Limited is an RDSO-approved vendor for structural steel
              fabrication. Click the zoom button to view the certificate in full resolution.
            </p>
          </div>
          <Link href="/about-us#rdso" className="rdso-back">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            About Us
          </Link>
        </div>

        <div className="rdso-viewer">
          <ProjectDetailImage
            src="/certificates/rdso-approval_01.jpg"
            alt="RDSO Vendor Approval Certificate"
            title="Vendor Approval RDSO"
          />
          <p className="rdso-hint">
            Use the zoom icon in the bottom-right corner to inspect the certificate closely.
          </p>
        </div>
      </div>
    </section>
  );
}
