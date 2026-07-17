"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, CheckCircle2, Search, BarChart3, Database, ChevronDown } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export function ComplianceReportClient() {
  return (
    <div className="w-full">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative w-full min-h-[60vh] flex flex-col items-center justify-center pt-[100px] pb-20 overflow-hidden">
        {/* Background Image with Glass Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')` }}
        />
        <div className="rubicon-hero-overlay absolute inset-0 z-0" />

        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={stagger}
          className="relative z-10 w-full max-w-[900px] px-6 text-center"
        >
          <motion.span variants={fadeUp} className="rubicon-overline text-white/70 mb-6 block">
            VENDOR DUE DILIGENCE
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-[44px] md:text-[56px] lg:text-[68px] font-light text-white leading-[1.05] tracking-[-1.5px] mb-8">
            RCRA Vendor Compliance <br className="hidden md:block"/> Reports for EHS Managers.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-[18px] md:text-[20px] leading-[1.6] text-white/70 max-w-[640px] mx-auto mb-10 font-light">
            Instantly download verified EPA compliance dossiers formatted specifically for procurement and vendor qualification files.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link href="#pricing" className="inline-flex items-center justify-center h-14 px-10 bg-white text-[#0C3839] text-[18px] font-bold rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl">
              Order a Report
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── 2. WHAT'S INCLUDED SECTION ─── */}
      <section className="w-full bg-[#F4F5F6] py-24 lg:py-32 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="flex flex-col justify-center">
            <span className="text-[13px] font-bold text-[#16B3A6] tracking-[2px] uppercase mb-6 block">
              DELIVERABLE SPEC
            </span>
            <h2 className="text-[36px] md:text-[48px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px] mb-8">
              Everything required for <br /> environmental liability review.
            </h2>
            <p className="text-[18px] text-gray-600 leading-[1.6] mb-10 max-w-[500px]">
              Stop wasting hours navigating EPA databases. Our reports consolidate 5 different regulatory APIs into a single, clean PDF designed for procurement teams.
            </p>
            
            <ul className="space-y-6">
              {[
                { title: 'RCRA Permit Status & History', desc: 'Active/inactive status and historical permit changes.' },
                { title: 'Full ECHO Violation Record', desc: 'Translated from regulatory jargon into plain-English.' },
                { title: '5-Year Inspection History', desc: 'Dates, outcomes, and specific notes from inspectors.' },
                { title: 'Financial Assurance Check', desc: 'Verification of required Part 264 Subpart H coverage.' }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#16B3A6]/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-[#16B3A6]" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#1A1A1A] mb-1">{item.title}</h3>
                    <p className="text-[15px] text-gray-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Report PDF Preview */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img 
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop" 
              alt="Sample Compliance Report PDF"
              className="w-full h-auto object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent flex items-end justify-center pb-10">
              <button className="h-12 px-8 bg-[#0C3839] text-white text-[15px] font-bold rounded-full hover:bg-[#16B3A6] hover:text-[#0C3839] shadow-lg transition-colors flex items-center gap-2">
                <Search className="w-4 h-4" />
                View Sample PDF
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 3. PRICING & ORDER TIER ─── */}
      <section id="pricing" className="w-full bg-white py-24 lg:py-32">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-[40px] md:text-[56px] font-medium text-[#1A1A1A] leading-[1.05] tracking-[-1.5px]">
              Order your report.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Single Report */}
            <div className="bg-white border border-gray-200 rounded-3xl p-10 flex flex-col shadow-sm">
              <h3 className="text-[24px] font-medium text-[#1A1A1A] mb-2">Single Facility</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[48px] font-medium text-[#1A1A1A] tracking-[-2px]">$149</span>
              </div>
              <p className="text-[15px] text-gray-600 mb-8 pb-8 border-b border-gray-100 min-h-[60px]">
                One comprehensive PDF report delivered in 24 hours.
              </p>
              <button className="w-full h-12 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-[#0C3839] hover:text-[#0C3839] transition-colors mt-auto">
                Request Report
              </button>
            </div>

            {/* Vendor Review */}
            <div className="bg-[#0C3839] border border-[#16B3A6]/30 rounded-3xl p-10 flex flex-col shadow-2xl relative overflow-hidden transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-[#16B3A6] text-[#0C3839] text-[12px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                RFP Favorite
              </div>
              <h3 className="text-[24px] font-medium text-white mb-2">Vendor + 3 Competitors</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[48px] font-medium text-white tracking-[-2px]">$299</span>
              </div>
              <p className="text-[15px] text-white/70 mb-8 pb-8 border-b border-white/10 min-h-[60px]">
                Compare your primary facility against 3 local alternatives. Delivered in 48 hours.
              </p>
              <button className="w-full h-12 bg-[#16B3A6] text-[#0C3839] font-bold rounded-full hover:bg-white transition-colors mt-auto shadow-[0_0_20px_rgba(22,179,166,0.3)]">
                Order Comparison
              </button>
            </div>

            {/* Annual Monitoring */}
            <div className="bg-white border border-gray-200 rounded-3xl p-10 flex flex-col shadow-sm">
              <h3 className="text-[24px] font-medium text-[#1A1A1A] mb-2">Annual Monitoring</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[48px] font-medium text-[#1A1A1A] tracking-[-2px]">$499</span>
                <span className="text-[16px] text-gray-500">/ year</span>
              </div>
              <p className="text-[15px] text-gray-600 mb-8 pb-8 border-b border-gray-100 min-h-[60px]">
                Quarterly report re-runs and immediate email alerts for any new EPA violations.
              </p>
              <button className="w-full h-12 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-[#0C3839] hover:text-[#0C3839] transition-colors mt-auto">
                Start Monitoring
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 4. TRUST SIGNALS & FAQ ─── */}
      <section className="py-24 bg-[#F4F5F6] border-t border-gray-200">
        <div className="max-w-[1280px] mx-auto px-6">
          
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale mb-24">
            <span className="text-[24px] font-bold text-[#1A1A1A]">EPA ECHO</span>
            <span className="text-[24px] font-bold text-[#1A1A1A]">RCRAInfo</span>
            <span className="text-[24px] font-bold text-[#1A1A1A]">EPA FRS</span>
            <span className="text-[24px] font-bold text-[#1A1A1A]">State EPA</span>
          </div>

          <div className="max-w-[800px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-[32px] md:text-[40px] font-medium text-[#1A1A1A] tracking-[-1px]">
                Questions?
              </h2>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { q: "How is this different from looking up EPA ECHO myself?", a: "We translate regulatory jargon into plain English and format it specifically for procurement files. It saves you about 4 hours of navigating databases for one $149 PDF." },
                { q: "Do you cover international facilities?", a: "Currently, our reports only cover facilities located within the United States." },
                { q: "What if the facility has no violations?", a: "You'll still receive a full report showing their active permit status, inspection dates, financial assurance verification, and a clean violation record to submit for your due diligence." }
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
        </div>
      </section>

    </div>
  );
}
