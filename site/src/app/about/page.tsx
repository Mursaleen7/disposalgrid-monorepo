"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, Hexagon, Leaf, BarChart2, Lightbulb, Users, Handshake, Network, Truck } from "lucide-react";

/* ─── ANIMATION VARIANTS ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── DATA ─── */
const VALUES = [
  { num: "01", title: "Impact", desc: "We are on a mission to end waste. We build technology to transform the entire category of environmental innovation and create a cleaner, more sustainable future for local communities and businesses." },
  { num: "02", title: "Ownership", desc: "We are dedicated to serving our customers. We take complete responsibility for our outcomes, moving with urgency and precision to ensure every material finds its highest and best use." },
  { num: "03", title: "Excellence", desc: "We are never satisfied with the status quo. We continuously refine our data architecture and verification systems to provide the most accurate, reliable environmental intelligence available." },
  { num: "04", title: "Partner-Centricity", desc: "We are dedicated to our partner ecosystem. We succeed when local governments, haulers, and processing facilities succeed, functioning as the vital connective tissue between them." },
  { num: "05", title: "Unity", desc: "We are one team. We operate with radical transparency, rigorous debate, and collective commitment to solving one of humanity's most pressing infrastructure challenges." },
];



export default function AboutPage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-rubicon bg-white text-rubicon-teal -mt-[72px]">
      
      {/* ━━━━━━━━━━ 1. HERO SECTION ━━━━━━━━━━ */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden">
        {/* Background Image: Skyscrapers looking up */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Skyscrapers looking up"
            fill
            className="object-cover object-bottom"
            priority
          />
          {/* Rubicon Overlay Gradient */}
          <div className="rubicon-hero-overlay" />
          {/* Additional subtle darkening specifically for the About page */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 w-full max-w-[1280px] mx-auto px-6 text-center"
        >
          <motion.span variants={fadeUp} className="rubicon-overline text-white drop-shadow-md mb-6 block tracking-[0.2em] text-[11px]">
            OUR COMPANY
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-[40px] md:text-[56px] lg:text-[68px] font-medium text-white leading-[1.05] tracking-[-1.5px] mb-8">
            About DisposalGrid
          </motion.h1>
        </motion.div>
      </section>

      {/* ━━━━━━━━━━ 2. OUR STORY ━━━━━━━━━━ */}
      <section className="bg-white py-24 md:py-32 lg:py-40">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
            
            {/* Left 60% */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <Leaf className="w-5 h-5 text-rubicon-teal-accent" strokeWidth={2} />
                <span className="rubicon-overline text-rubicon-teal-accent tracking-[0.15em] text-[11px]">
                  OUR STORY
                </span>
              </div>
              
              <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-medium text-rubicon-teal leading-[1.1] tracking-[-1px] mb-12">
                Reinventing an industry
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mb-16">
                <div>
                  <p className="text-[17px] text-uber-gray-500 leading-[1.8] font-light">
                    DisposalGrid was born from a fundamental frustration: figuring out where to safely dispose of hard-to-recycle materials was far too complex. Information was buried deep within fragmented municipal websites, and finding accurate commercial hauler data was nearly impossible without lengthy phone calls.
                  </p>
                </div>
                <div>
                  <p className="text-[17px] text-uber-gray-500 leading-[1.8] font-light">
                    Today, we maintain the largest verified directory of environmental infrastructure in the US. By centralizing EPA compliance data, municipal drop-off rules, and private facility capabilities, we empower both residents and enterprise EHS managers to end waste efficiently and responsibly.
                  </p>
                </div>
              </div>

              <Link 
                href="/about/leadership" 
                className="rubicon-pill rubicon-pill-outline shadow-sm"
              >
                Our leadership
              </Link>
            </div>

            {/* Right 40% */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-full">
                <Image 
                  src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=2074&auto=format&fit=crop" 
                  alt="Dense forest canopy"
                  fill
                  className="object-cover rounded-none" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ 3. OUR VALUES ━━━━━━━━━━ */}
      <section className="bg-white py-24 md:py-32 lg:py-40 border-t border-border/50">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          
          <div className="flex items-center gap-3 mb-16">
            <Hexagon className="w-5 h-5 text-rubicon-teal-accent" strokeWidth={2} />
            <span className="rubicon-overline text-rubicon-teal-accent tracking-[0.15em] text-[11px]">
              OUR VALUES
            </span>
          </div>

          <div className="w-full">
            <hr className="border-t border-border/50" />
            {VALUES.map((val, i) => (
              <React.Fragment key={i}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-10 items-start">
                  
                  {/* Left Column (approx 30%) */}
                  <div className="md:col-span-4 flex gap-6">
                    <span className="text-[18px] font-medium text-rubicon-mint tabular-nums mt-1">
                      {val.num}
                    </span>
                    <h3 className="text-[24px] md:text-[32px] font-medium text-rubicon-teal tracking-[-0.5px] m-0">
                      {val.title}
                    </h3>
                  </div>

                  {/* Right Column (approx 70%) */}
                  <div className="md:col-span-8">
                    <p className="text-[17px] text-uber-gray-500 leading-[1.8] font-light max-w-[700px] m-0">
                      {val.desc}
                    </p>
                  </div>

                </div>
                <hr className="border-t border-border/50" />
              </React.Fragment>
            ))}
          </div>

        </div>
      </section>

      {/* ━━━━━━━━━━ 4. PARTNERSHIPS & MEMBERSHIPS ━━━━━━━━━━ */}
      <section className="bg-white py-24 md:py-32 lg:py-40 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          
          <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-medium text-rubicon-teal leading-[1.1] tracking-[-1px] mb-16 text-center">
            Partnerships & memberships
          </h2>

          <div className="relative flex items-center">
            {/* Carousel Navigation */}
            <button 
              onClick={scrollLeft}
              className="absolute left-[-20px] md:left-[-40px] z-10 w-12 h-12 flex items-center justify-center bg-white border border-border/50 rounded-full hover:border-rubicon-teal transition-colors shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 text-rubicon-teal" />
            </button>

            {/* Logo Track */}
            <div 
              ref={scrollRef}
              className="w-full flex items-center gap-16 md:gap-24 overflow-x-auto snap-x snap-mandatory hide-scrollbar py-4 px-12 md:px-0"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {[
                { name: "CDP DISCLOSER 2023", icon: BarChart2 },
                { name: "AIAA", icon: Network },
                { name: "American Biogas Council", icon: Lightbulb },
                { name: "Arbor Day Foundation", icon: Leaf },
                { name: "EPA SmartWay", icon: Truck },
                { name: "Zero Waste Alliance", icon: Handshake },
              ].map((partner, i) => {
                const Icon = partner.icon;
                return (
                  <div key={i} className="flex flex-col items-center justify-center snap-center shrink-0 min-w-[160px] opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                    <Icon className="w-12 h-12 text-rubicon-teal mb-4" strokeWidth={1.5} />
                    <span className="text-[13px] font-bold text-rubicon-teal text-center tracking-widest uppercase max-w-[160px]">
                      {partner.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </section>


      {/* ━━━━━━━━━━ 6. CTA SECTION ━━━━━━━━━━ */}
      <section className="relative bg-rubicon-oceanic py-32 md:py-48 overflow-hidden">
        
        {/* Massive Watermark Logo */}
        <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            width="800"
            height="800"
            viewBox="0 0 32 32"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[600px] h-[600px] md:w-[1000px] md:h-[1000px]"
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

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col items-center text-center">
          <Users className="w-10 h-10 text-rubicon-mint mb-8" strokeWidth={1.5} />
          <h2 className="text-[40px] md:text-[56px] lg:text-[68px] font-medium text-white leading-[1.05] tracking-[-1.5px] mb-6">
            Take the next step
          </h2>
          <p className="text-[18px] md:text-[20px] text-white/70 font-light mb-12">
            Interested in joining DisposalGrid?
          </p>
          <Link 
            href="/careers" 
            className="rubicon-pill rubicon-pill-solid"
          >
            See open jobs
          </Link>
        </div>

      </section>

    </div>
  );
}
