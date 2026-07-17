"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { materialsData } from "@/lib/data/materials-content";
import { SearchBar } from "@/components";
import { motion } from "framer-motion";
import {
  Laptop,
  Paintbrush,
  Bed,
  Battery,
  Circle,
  Droplets,
  Lightbulb,
  Pill,
  FlaskConical,
  Home,
  Syringe,
  ShieldAlert,
  Flame,
  Sofa,
  Shirt,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function MaterialsHub() {
  const materials = Object.values(materialsData);

  const ICONS: Record<string, React.ElementType> = {
    electronics: Laptop,
    "paint-solvents": Paintbrush,
    mattresses: Bed,
    batteries: Battery,
    tires: Circle,
    "motor-oil": Droplets,
    "light-bulbs": Lightbulb,
    "prescription-drugs": Pill,
    chemicals: FlaskConical,
    appliances: Home,
    "medical-sharps": Syringe,
    "fire-extinguishers": ShieldAlert,
    "propane-tanks": Flame,
    furniture: Sofa,
    clothing: Shirt,
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-[#1A1A1A] -mt-[72px]">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HERO SECTION
          High-fidelity textured background
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-rubicon-teal">
        {/* High-fidelity textured background */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center mix-blend-luminosity opacity-15"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-rubicon-teal/80 via-rubicon-teal to-rubicon-teal-mid/90" />
        {/* Subtle radial glow */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(93,202,165,0.15),transparent_50%)]" />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 lg:px-10 h-full flex flex-col justify-center pt-20">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-[800px] mx-auto text-center">
            <motion.span variants={fadeUp} className="rubicon-overline text-rubicon-teal-accent mb-6 block tracking-[0.2em] text-[11px]">
              DISPOSAL GUIDES
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-[52px] md:text-[68px] lg:text-[76px] font-medium text-white leading-[1.05] tracking-[-1.5px] mb-8">
              Find where to drop off tricky items.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[18px] md:text-[20px] text-white/70 leading-[1.6] max-w-[600px] mx-auto mb-12 font-light">
              Select an item below to see local recycling options, municipal guidelines, and step-by-step disposal instructions.
            </motion.p>
            <motion.div variants={fadeUp} className="max-w-[640px] mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-full shadow-2xl p-1.5 border border-white/10">
                 <SearchBar variant="large" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          MATERIAL GRID SECTION
          Minimalist, floating SaaS cards
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-rubicon-gray py-24 lg:py-32 relative z-20 border-b border-border/50">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 pb-6 border-b border-black/[0.04] gap-4">
              <div>
                <motion.span variants={fadeUp} className="rubicon-overline text-rubicon-teal-accent mb-4 block tracking-[0.15em] text-[11px]">
                  DIRECTORY
                </motion.span>
                <motion.h2 variants={fadeUp} className="text-[36px] md:text-[44px] font-medium text-rubicon-teal tracking-[-1px]">
                  All Materials
                </motion.h2>
              </div>
              <motion.span variants={fadeUp} className="text-[13px] font-medium text-uber-gray-500 uppercase tracking-[1px] bg-white px-5 py-2.5 rounded-full border border-black/[0.04] shadow-sm">
                {materials.length} VERIFIED GUIDES
              </motion.span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {materials.map((mat) => {
                const Icon = ICONS[mat.slug] || Home;
                return (
                  <motion.div key={mat.slug} variants={fadeUp} className="flex">
                    <Link
                      href={`/dispose-of/${mat.slug}`}
                      className="group flex flex-col w-full p-10 rounded-3xl bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/[0.03] transition-all duration-500 relative overflow-hidden"
                    >
                      <div className="w-14 h-14 rounded-xl bg-rubicon-gray flex items-center justify-center mb-8">
                        <Icon strokeWidth={1.25} className="w-6 h-6 text-rubicon-teal" />
                      </div>
                      
                      <div className="flex-1 min-h-0">
                        <h3 className="text-[22px] font-medium text-rubicon-teal leading-tight mb-4 group-hover:text-rubicon-teal-mid transition-colors">
                          {mat.name}
                        </h3>
                        <p className="text-[15px] text-uber-gray-500 font-light leading-[1.7] line-clamp-3">
                          {mat.overview}
                        </p>
                      </div>

                      {/* Footer CTA */}
                      <div className="mt-8 flex items-center text-[14px] font-medium text-rubicon-teal group-hover:text-rubicon-teal-mid transition-colors">
                        View guide
                        <ArrowRight size={16} strokeWidth={1.5} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SAAS UPSELL SECTION
          50/50 Split Editorial
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-24 lg:py-40 border-t border-b border-[#E5E5E5]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <motion.div variants={fadeUp} className="relative aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl shadow-black/10 border border-gray-200 group">
              <Image 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80" 
                alt="Data analytics dashboard" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C3839]/90 via-[#0C3839]/20 to-transparent" />
              
              {/* Glassmorphic UI Overlay */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white text-[15px] font-medium tracking-wide">Facility Compliance Score</span>
                    <div className="px-3 py-1 bg-[#16B3A6] text-[#0C3839] text-[13px] font-bold rounded-full">VERIFIED</div>
                  </div>
                  <div className="w-full h-3 bg-black/20 rounded-full overflow-hidden mb-2">
                    <div className="w-full h-full bg-[#16B3A6]" />
                  </div>
                  <p className="text-white/70 text-[13px]">Last synced with EPA ECHO API: Just now</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:pl-6">
              <span className="text-[13px] font-bold text-[#16B3A6] tracking-[2px] uppercase mb-6 block">
                FOR EHS MANAGERS
              </span>
              <h2 className="text-[36px] md:text-[48px] font-medium text-[#1A1A1A] leading-[1.05] tracking-[-1.5px] mb-6">
                Automate your vendor due diligence.
              </h2>
              <p className="text-[18px] text-gray-600 leading-[1.7] mb-10 max-w-[500px]">
                Stop manually verifying RCRA permits and translating ECHO databases. Our compliance tool connects directly to federal APIs, instantly generating procurement-ready audit dossiers for any facility in the US.
              </p>
              
              <ul className="space-y-6 mb-12">
                {[
                  { title: "Real-time EPA API Integration", desc: "Instant sync with ECHO and RCRAInfo databases." },
                  { title: "Plain-English Translations", desc: "Complex regulatory codes translated into readable reports." },
                  { title: "Procurement-Ready PDFs", desc: "Download verified audit files directly to your desktop." }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#16B3A6]/10 flex items-center justify-center shrink-0 mt-1">
                      <ShieldCheck className="w-5 h-5 text-[#16B3A6]" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#1A1A1A] mb-1">{item.title}</h3>
                      <p className="text-[15px] text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link href="/compliance-reports" className="inline-flex items-center justify-center h-14 px-8 bg-[#0C3839] text-white text-[16px] font-bold rounded-full hover:bg-[#16B3A6] hover:text-[#0C3839] transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(22,179,166,0.3)]">
                Order a Report
                <ArrowRight size={18} className="ml-3" />
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ─── 5. FINAL CTA ─── */}
      <section className="relative py-32 md:py-48 bg-rubicon-teal text-center px-6 overflow-hidden">
        {/* Massive Watermark Logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            width="600"
            height="600"
            viewBox="0 0 32 32"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[400px] h-[400px] md:w-[600px] md:h-[600px]"
          >
            <path
              d="M26 12C26 6.477 21.523 2 16 2C10.477 2 6 6.477 6 12C6 19 16 30 16 30C16 30 26 19 26 12Z"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g fill="rgba(255,255,255,0.03)" stroke="none">
              <circle cx="11" cy="7" r="1.5" />
              <circle cx="16" cy="7" r="1.5" />
              <circle cx="21" cy="7" r="1.5" />
              <circle cx="11" cy="12" r="1.5" />
              <circle cx="16" cy="12" r="1.5" />
              <circle cx="21" cy="12" r="1.5" />
              <circle cx="11" cy="17" r="1.5" />
              <circle cx="16" cy="17" r="1.5" />
              <circle cx="21" cy="17" r="1.5" />
            </g>
          </svg>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative z-10"
        >
          <motion.span variants={fadeUp} className="rubicon-overline text-white/40 tracking-[0.2em] text-[11px] mb-6 block">
            READY TO START?
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-[36px] md:text-[48px] font-medium text-white tracking-[-1px] mb-10">
            Find a facility near you.
          </motion.h2>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/search" className="rubicon-pill rubicon-pill-solid bg-white text-rubicon-teal hover:bg-rubicon-gray px-10 py-4 text-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.15)]">
              Search the Directory
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
