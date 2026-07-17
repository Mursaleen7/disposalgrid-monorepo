import { Metadata } from "next";
import { ComplianceReportClient } from "./client";

export const metadata: Metadata = {
  title: "Order RCRA Vendor Compliance Reports | DisposalGrid",
  description: "Download verified EPA compliance dossiers formatted specifically for procurement and vendor qualification files.",
  openGraph: {
    title: "RCRA Vendor Compliance Reports",
    description: "Verified EPA compliance dossiers for vendor due diligence.",
  },
};

export default function ComplianceReportsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans -mt-[72px]">
      <ComplianceReportClient />
    </div>
  );
}
