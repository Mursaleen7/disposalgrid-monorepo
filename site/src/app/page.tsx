"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Building2,
  Store,
  Truck,
  ArrowRight,
  Search,
} from "lucide-react";
import { SearchBar } from "@/components/ui/search-bar";
import { NewsletterForm } from "@/components/ui/newsletter-form";

/* ═══════════════════════════════════════════════
   RUBICON-STYLE HOMEPAGE — DisposalGrid
   Corporate, authoritative, environmentally conscious
   ═══════════════════════════════════════════════ */

/* ─── Accordion Data ─── */

const ACCORDION_ITEMS = [
  {
    id: "echo",
    title: "Find Any Material",
    content: "From mattresses and tires to old paint and e-waste, we have the largest directory of disposal facilities in the US.",
  },
  {
    id: "rcrainfo",
    title: "Local HHW Events",
    content: "Stay up to date with free Household Hazardous Waste collection events in your specific county.",
  },
  {
    id: "diligence",
    title: "Business Compliance Tools",
    content: "EHS managers can run instant compliance checks on vendors using our premium EPA ECHO and RCRAInfo data.",
  },
];

/* ─── Who We Serve Data ─── */

const SERVE_CARDS = [
  {
    icon: Building2,
    title: "Local Residents",
    desc: "Find out exactly where to drop off tricky items like batteries, motor oil, and old TVs.",
    link: "/search",
    linkText: "Search items",
  },
  {
    icon: Store,
    title: "Small Businesses",
    desc: "Need to get rid of office furniture or commercial waste? Find local haulers and transfer stations.",
    link: "/materials",
    linkText: "Find facilities",
  },
  {
    icon: Truck,
    title: "EHS Managers",
    desc: "Run due diligence reports and verify vendor compliance using our federal data pipeline.",
    link: "/compliance-check",
    linkText: "Run audit",
  },
];

/* ─── Blog Data ─── */

const BLOG_POSTS = [
  {
    category: "Recycling Guide",
    date: "June 7, 2026",
    title: "The Ultimate Guide to Mattress Disposal in the US",
    slug: "/blog/mattress-disposal",
    image:
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&h=400&fit=crop",
  },
  {
    category: "Hazardous Waste",
    date: "May 22, 2026",
    title: "E-Waste Recycling Laws: What You Need to Know",
    slug: "/blog/e-waste-recycling-2026",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop",
  },
  {
    category: "Hazardous Waste",
    date: "May 10, 2026",
    title: "How to Safely Dispose of Paint and Solvents at Home",
    slug: "/blog/safe-paint-disposal-guide",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&h=400&fit=crop",
  },
];

/* ─── Fade In Animation ─── */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/* ═══════════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════════ */

export default function HomePage() {
  const [openAccordion, setOpenAccordion] = useState<string | null>("platform");

  return (
    <div className="flex flex-col min-h-screen font-rubicon -mt-[72px]">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1 — HERO
          Full viewport, background image + dark overlay
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Dark overlay wash */}
        <div className="rubicon-hero-overlay" />

        {/* Hero Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 text-center max-w-[900px] mx-auto px-6"
        >
          {/* Overline */}
          <motion.span
            variants={fadeUp}
            className="rubicon-overline text-white/60 mb-6 block tracking-[0.2em] text-[11px]"
          >
            ENVIRONMENTAL DATA INFRASTRUCTURE
          </motion.span>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-[40px] md:text-[56px] lg:text-[68px] font-medium text-white leading-[1.05] tracking-[-1.5px] mb-8"
          >
            Find exactly where to dispose <br className="hidden md:block" />
            of anything, anywhere.
          </motion.h1>

          {/* Massive Search Bar */}
          <motion.div
            variants={fadeUp}
            className="w-full max-w-[850px] mx-auto mt-8 md:mt-12 rounded-uber-pill"
          >
            <SearchBar variant="large" />

          </motion.div>
        </motion.div>


      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2 — WHAT WE DO
          White background, split-screen typographical
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
          >
            {/* Left: Overline + Heading */}
            <motion.div variants={fadeUp}>
              <span className="rubicon-overline text-rubicon-teal-accent mb-6 block tracking-[0.15em] text-[11px]">
                WHAT WE DO
              </span>
              <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-medium text-rubicon-teal leading-[1.1] tracking-[-1px]">
                The largest directory of waste and recycling facilities in the US.
              </h2>
            </motion.div>

            {/* Right: Body copy */}
            <motion.div variants={fadeUp} className="lg:pt-14 relative">
              <div className="absolute left-0 top-14 bottom-0 w-[1px] bg-gradient-to-b from-rubicon-teal-accent/30 to-transparent hidden lg:block" />
              <div className="lg:pl-8">
                <p className="text-[17px] text-uber-gray-500 leading-[1.8] mb-6 font-light">
                  DisposalGrid is built to help Americans properly dispose of difficult items. We aggregate data from thousands of municipal and private facilities to give you complete visibility into where your waste can go.
                </p>
                <p className="text-[17px] text-uber-gray-500 leading-[1.8] font-light">
                  Whether you're cleaning out your garage or managing commercial waste, find exactly which facilities accept your materials, their hours, and drop-off instructions.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3 — HOW WE DO IT
          Deep teal background, 50/50 with accordion
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-rubicon-teal py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
          >
            {/* Left: Heading + CTA */}
            <motion.div variants={fadeUp}>
              <span className="rubicon-overline text-white/50 mb-6 block tracking-[0.15em] text-[11px]">
                HOW WE DO IT
              </span>
              <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-medium text-white leading-[1.1] tracking-[-1px] mb-10">
                Everything you need. One search away.
              </h2>
              <Link
                href="/search"
                className="rubicon-pill rubicon-pill-solid shadow-xl shadow-black/10"
              >
                Get Started
              </Link>
            </motion.div>

            {/* Right: Accordion */}
            <motion.div variants={fadeUp} className="space-y-0">
              {ACCORDION_ITEMS.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div
                    key={item.id}
                    className="border-t border-white/10 last:border-b"
                  >
                    <button
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : item.id)
                      }
                      className={`w-full flex items-center justify-between py-7 text-left transition-colors group ${
                        isOpen ? "rubicon-accordion-open" : ""
                      }`}
                    >
                      <span className="text-[20px] md:text-[22px] font-medium text-white group-hover:text-white/80 transition-colors">
                        {item.title}
                      </span>
                      <ChevronDown
                        size={20}
                        strokeWidth={1.5}
                        className={`rubicon-caret text-white/40 transition-transform duration-300 shrink-0 ml-4 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen ? "max-h-[200px] pb-7" : "max-h-0"
                      }`}
                    >
                      <p className="text-[16px] text-white/60 leading-[1.7] max-w-[480px] font-light">
                        {item.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4 — WHO WE SERVE
          Light gray background, 3-column card grid
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-rubicon-gray py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-16">
              <span className="rubicon-overline text-rubicon-teal-accent mb-5 block">
                WHO WE SERVE
              </span>
              <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-bold text-rubicon-teal leading-[1.1] tracking-[-1px]">
                Built for everyone
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SERVE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    variants={fadeUp}
                    className="bg-white rounded-2xl p-8 md:p-10 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 border border-black/[0.03]"
                  >
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl bg-rubicon-gray flex items-center justify-center mb-8">
                      <Icon
                        size={24}
                        strokeWidth={1.25}
                        className="text-rubicon-teal"
                      />
                    </div>

                    <h3 className="text-[22px] font-medium text-rubicon-teal mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[15px] text-uber-gray-500 leading-[1.7] mb-8 flex-1 font-light">
                      {card.desc}
                    </p>

                    <Link
                      href={card.link}
                      className="text-[14px] font-medium text-rubicon-teal hover:text-rubicon-teal-mid transition-colors inline-flex items-center gap-2 group"
                    >
                      {card.linkText}
                      <ArrowRight size={16} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5 — COMPLIANCE AUDIT TOOL CTA
          White background, 50/50 image-to-text split
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Left: Mock UI */}
            <motion.div
              variants={fadeUp}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-rubicon-gray to-white border border-black/[0.04] flex items-center justify-center p-8 shadow-[inset_0_0_80px_rgba(0,0,0,0.02)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(93,202,165,0.05),transparent_50%)]" />
              <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.06)] w-full max-w-sm p-8 border border-white">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-rubicon-teal/5 flex items-center justify-center">
                    <Search className="w-5 h-5 text-rubicon-teal" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-medium text-rubicon-teal text-[15px]">Material Lookup</div>
                    <div className="text-sm text-uber-gray-400 font-light">Find a disposal center</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-12 bg-rubicon-gray/50 rounded-xl border border-black/[0.04] w-full flex items-center px-4">
                    <div className="w-1/2 h-2 bg-uber-gray-300/40 rounded-full" />
                  </div>
                  <div className="h-12 bg-rubicon-teal rounded-xl w-full flex items-center justify-center text-white font-medium text-[15px] shadow-[0_8px_16px_rgba(8,80,65,0.15)] hover:shadow-[0_8px_16px_rgba(8,80,65,0.25)] hover:-translate-y-0.5 transition-all cursor-pointer">
                    Find facility
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Text */}
            <motion.div variants={fadeUp} className="lg:pl-6">
              <span className="rubicon-overline text-rubicon-teal-accent mb-6 block tracking-[0.15em] text-[11px]">
                EXPLORE MATERIALS
              </span>
              <h2 className="text-[32px] md:text-[40px] lg:text-[44px] font-medium text-rubicon-teal leading-[1.1] tracking-[-1px] mb-6">
                Find exactly what to do with tricky items.
              </h2>
              <p className="text-[17px] text-uber-gray-500 leading-[1.8] mb-10 font-light">
                Not sure if your item is hazardous or recyclable? We've mapped out exactly how to safely dispose of electronics, paint, chemicals, and more.
              </p>
              <Link
                href="/materials"
                className="rubicon-pill rubicon-pill-outline bg-white hover:bg-rubicon-gray"
              >
                View all materials
                <ArrowRight size={18} strokeWidth={1.5} className="ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 6 — LATEST FROM THE BLOG
          White background, 3-column card grid
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-rubicon-gray py-24 md:py-32 lg:py-36">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-14">
              <span className="rubicon-overline text-rubicon-teal-accent mb-5 block">
                LATEST FROM THE BLOG
              </span>
              <h2 className="text-[32px] md:text-[40px] font-bold text-rubicon-teal leading-[1.1] tracking-[-1px]">
                Stories &amp; insights
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post) => (
                <motion.div key={post.slug} variants={fadeUp}>
                  <Link
                    href={post.slug}
                    className="group block bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    {/* Card Image */}
                    <div className="relative w-full aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[12px] font-semibold text-rubicon-teal-accent uppercase tracking-wider">
                          {post.category}
                        </span>
                        <span className="text-[12px] text-uber-gray-400">
                          {post.date}
                        </span>
                      </div>
                      <h3 className="text-[18px] font-bold text-rubicon-teal leading-[1.3] mb-4 group-hover:text-rubicon-teal-mid transition-colors">
                        {post.title}
                      </h3>
                      <span className="text-[14px] font-semibold text-rubicon-teal-accent group-hover:underline">
                        Read story →
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 7 — NEWSLETTER STRIP
          Deep teal background with large watermark logo
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative bg-rubicon-teal py-32 md:py-40 lg:py-48 overflow-hidden">
        {/* Watermark Logo — large, low-opacity */}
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

        {/* CTA Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative z-10 text-center max-w-[700px] mx-auto px-6"
        >
          <motion.span
            variants={fadeUp}
            className="rubicon-overline text-white/40 mb-6 block tracking-[0.2em] text-[11px]"
          >
            THE DISPOSALGRID NEWSLETTER
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-[36px] md:text-[48px] font-medium text-white leading-[1.1] tracking-[-1px] mb-6"
          >
            Stay updated on local recycling events.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[17px] text-white/60 leading-[1.8] mb-12 max-w-[500px] mx-auto font-light"
          >
            Get notified about free Household Hazardous Waste events, recycling drives, and disposal guides in your county. Free.
          </motion.p>
          <motion.div variants={fadeUp}>
            <NewsletterForm />
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
