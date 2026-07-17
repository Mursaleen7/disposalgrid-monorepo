import { Metadata } from "next";
import { AuditToolClient } from "./client";

export const metadata: Metadata = {
  title: "Check EPA Compliance Status | DisposalGrid Audit Tool",
  description: "Check any facility's EPA compliance status, RCRA permit active status, and violation history instantly.",
  openGraph: {
    title: "EPA Compliance Audit Tool",
    description: "Instantly verify RCRA permit status, open violations, and inspection history.",
  },
};

export default function ComplianceCheckPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans -mt-[72px]">
      <AuditToolClient />
    </div>
  );
}
