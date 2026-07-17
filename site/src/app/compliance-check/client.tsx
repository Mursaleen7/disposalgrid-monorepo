"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldCheck, AlertTriangle, FileText, Lock, ChevronDown, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
};

export function AuditToolClient() {
  const [epaId, setEpaId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [hasResult, setHasResult] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!epaId.trim()) return;
    
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      setHasResult(true);
      
      // Scroll to result
      setTimeout(() => {
        document.getElementById("audit-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 1500);
  };

  return (
    <div className="w-full">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative w-full min-h-[70vh] flex flex-col items-center justify-center pt-[100px] pb-20 overflow-hidden">
        {/* Background Image with Glass Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')` }}
        />
        <div className="rubicon-hero-overlay absolute inset-0 z-0" />

        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="relative z-10 w-full max-w-[900px] px-6 text-center"
        >
          <motion.span variants={fadeUp} className="rubicon-overline text-white/70 mb-6 block">
            FREEMIUM COMPLIANCE CHECK
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-[44px] md:text-[56px] lg:text-[68px] font-light text-white leading-[1.05] tracking-[-1.5px] mb-8">
            Check any facility's <br className="hidden md:block"/> EPA compliance status.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-[18px] md:text-[20px] leading-[1.6] text-white/70 max-w-[640px] mx-auto mb-12 font-light">
            Enter an EPA ID below to instantly verify RCRA permit status, open violations, and inspection history before booking your disposal.
          </motion.p>

          <motion.form variants={fadeUp} onSubmit={handleSearch} className="w-full max-w-[700px] mx-auto relative group">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl group-hover:bg-rubicon-mint/20 transition-colors duration-500" />
            <div className="relative flex items-center bg-white rounded-full p-2 pl-6 shadow-2xl border border-gray-100">
              <Search className="w-6 h-6 text-gray-400 mr-3 shrink-0" />
              <input
                type="text"
                value={epaId}
                onChange={(e) => setEpaId(e.target.value.toUpperCase())}
                placeholder="e.g. TXD981053770"
                className="flex-1 bg-transparent text-[18px] text-gray-900 placeholder:text-gray-400 outline-none w-full min-w-0"
              />
              <button 
                type="submit"
                disabled={isSearching || !epaId.trim()}
                className="h-14 px-8 bg-[#0C3839] text-white text-[16px] font-bold rounded-full hover:bg-rubicon-mint hover:text-[#0C3839] transition-colors shrink-0 disabled:opacity-50 disabled:hover:bg-[#0C3839] disabled:hover:text-white flex items-center justify-center min-w-[160px]"
              >
                {isSearching ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Check Facility"
                )}
              </button>
            </div>
          </motion.form>
        </motion.div>
      </section>

      {/* ─── 2. RESULT SECTION (CONDITIONAL) ─── */}
      <AnimatePresence>
        {hasResult && (
          <motion.section 
            id="audit-result"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="w-full bg-[#F4F5F6] py-24"
          >
            <div className="max-w-[900px] mx-auto px-6">
              
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-[28px] font-medium text-[#1A1A1A] tracking-[-0.5px]">Facility Overview</h2>
                  <p className="text-[16px] text-gray-500">EPA ID: <span className="font-mono font-medium text-gray-900">{epaId || "TXD981053770"}</span></p>
                </div>
                <div className="px-4 py-1.5 bg-green-100 text-green-800 text-[13px] font-bold uppercase tracking-wider rounded-full border border-green-200">
                  Active Permit
                </div>
              </div>

              {/* Free Result Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wider mb-2">RCRA Status</p>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-green-600" />
                      <span className="text-[18px] font-medium text-gray-900">Compliant</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wider mb-2">Open Violations</p>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      <span className="text-[18px] font-medium text-gray-900">2 Pending</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wider mb-2">Last Inspection</p>
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#16B3A6]" />
                      <span className="text-[18px] font-medium text-gray-900">Oct 14, 2025</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Blurred Paywall */}
              <div className="relative bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-8 blur-[6px] opacity-40 select-none pointer-events-none">
                  <h3 className="text-[18px] font-bold mb-4">Detailed Violation History</h3>
                  <div className="space-y-4">
                    <div className="h-12 bg-gray-100 rounded-lg w-full"></div>
                    <div className="h-12 bg-gray-100 rounded-lg w-full"></div>
                    <div className="h-12 bg-gray-100 rounded-lg w-3/4"></div>
                  </div>
                  <h3 className="text-[18px] font-bold mt-8 mb-4">Inspection Notes</h3>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-100 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                  </div>
                </div>
                
                {/* Paywall Overlay */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-white/40 backdrop-blur-[2px]">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-6">
                    <Lock className="w-8 h-8 text-[#0C3839]" />
                  </div>
                  <h3 className="text-[28px] font-medium text-[#1A1A1A] tracking-[-1px] mb-3">
                    Unlock full compliance data
                  </h3>
                  <p className="text-[16px] text-gray-700 max-w-[400px] mb-8 font-medium">
                    Upgrade to view complete violation histories, inspection notes, and financial assurance records.
                  </p>
                  <Link href="#pricing" className="h-14 px-10 bg-[#16B3A6] text-[#0C3839] text-[16px] font-bold rounded-full hover:scale-105 transition-transform flex items-center justify-center shadow-[0_0_20px_rgba(22,179,166,0.3)]">
                    View Pricing Plans
                  </Link>
                </div>
              </div>

            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ─── 3. PRICING SECTION ─── */}
      <section id="pricing" className="w-full bg-white py-24 lg:py-32 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 text-center">
          <span className="text-[13px] font-bold text-[#16B3A6] tracking-[2px] uppercase mb-6 block">
            SIMPLE PRICING
          </span>
          <h2 className="text-[40px] md:text-[56px] font-medium text-[#1A1A1A] leading-[1.05] tracking-[-1.5px] mb-16">
            Ditch the manual ECHO searches.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px] mx-auto text-left">
            
            {/* Free Tier */}
            <div className="bg-white border border-gray-200 rounded-3xl p-10 flex flex-col shadow-sm">
              <h3 className="text-[24px] font-medium text-[#1A1A1A] mb-2">Basic Check</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[48px] font-medium text-[#1A1A1A] tracking-[-2px]">$0</span>
                <span className="text-[16px] text-gray-500">/ forever</span>
              </div>
              <p className="text-[15px] text-gray-600 mb-8 pb-8 border-b border-gray-100">
                Perfect for quick, one-off permit verifications before booking a single drop-off.
              </p>
              <ul className="space-y-4 mb-10 flex-1">
                {['1 check per day', 'RCRA permit status', 'High-level violation count', 'Last inspection date'].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => {
                  document.getElementById("audit-result")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full h-12 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-[#0C3839] hover:text-[#0C3839] transition-colors"
              >
                Try Free Check
              </button>
            </div>

            {/* Pro Tier */}
            <div className="bg-[#0C3839] border border-[#16B3A6]/30 rounded-3xl p-10 flex flex-col shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#16B3A6] text-[#0C3839] text-[12px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                Most Popular
              </div>
              <h3 className="text-[24px] font-medium text-white mb-2">Pro Auditor</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[48px] font-medium text-white tracking-[-2px]">$9.99</span>
                <span className="text-[16px] text-white/60">/ month</span>
              </div>
              <p className="text-[15px] text-white/70 mb-8 pb-8 border-b border-white/10">
                The ultimate tool for EHS managers validating multiple vendors across the US.
              </p>
              <ul className="space-y-4 mb-10 flex-1">
                {['Unlimited daily checks', 'Plain-English violation translation', 'Detailed inspection notes', 'Financial assurance status', '1-click PDF export'].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#16B3A6] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full h-12 bg-[#16B3A6] text-[#0C3839] font-bold rounded-full hover:bg-white transition-colors">
                Start Pro Trial
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 4. FAQ ─── */}
      <section className="py-24 bg-[#F4F5F6]">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[40px] font-medium text-[#1A1A1A] tracking-[-1px]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { q: "How do I find a facility's EPA ID?", a: "The EPA ID is a unique 12-character alphanumeric code (e.g., TXD000000000) assigned to facilities that generate, transport, or treat hazardous waste. You can usually find it on their official website, shipping manifests, or by asking the vendor directly." },
              { q: "Where does this data come from?", a: "We sync directly with the EPA Enforcement and Compliance History Online (ECHO) database and RCRAInfo via API. Our Pro tier adds an AI translation layer to make regulatory codes readable." },
              { q: "Is the Pro tier an annual subscription?", a: "No, you can choose to pay $9.99 month-to-month and cancel anytime, or purchase an annual plan for $99 (saving ~17%)." }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl p-6 cursor-pointer open:bg-[#16B3A6]/5 transition-colors border border-gray-200">
                <summary className="flex items-center justify-between text-[18px] md:text-[20px] font-medium text-[#1A1A1A] list-none select-none outline-none">
                  {faq.q}
                  <ChevronDown className="w-6 h-6 text-[#16B3A6] group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="pt-4 text-[16px] text-gray-600 leading-[1.7]">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
