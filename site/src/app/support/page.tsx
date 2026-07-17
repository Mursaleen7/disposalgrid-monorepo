"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Store, Truck, ArrowRight } from "lucide-react";

type RoleType = "enterprise" | "independent" | "hauler" | null;

export default function GetSupportPage() {
  const [selectedRole, setSelectedRole] = useState<RoleType>("enterprise");
  const [isHovered, setIsHovered] = useState(false);

  const CARDS = [
    {
      id: "enterprise" as RoleType,
      title: "An enterprise business",
      icon: Building2,
    },
    {
      id: "independent" as RoleType,
      title: "An independent business",
      icon: Store,
    },
    {
      id: "hauler" as RoleType,
      title: "A hauler",
      icon: Truck,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] font-sans">
      {/* 
        Note: The Global Navigation and Footer described in the architecture breakdown 
        are typically handled by the global layout.tsx components. We focus here on the 
        page-specific content (Hero, About You, Form). If a unique header/footer is 
        needed just for this page, it can be added, but standard Next.js practices 
        use the global ones. 
      */}

      {/* ━━━━━━━━━━ HERO SECTION ━━━━━━━━━━ */}
      <section className="max-w-[1000px] mx-auto px-6 lg:px-12 pt-[120px] pb-16">
        <span className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.2em] mb-6 block">
          GET SUPPORT
        </span>
        <h1 className="text-[56px] md:text-[72px] font-light text-[#1A1A1A] tracking-[-1px] leading-none mb-8 text-left">
          We are here to help
        </h1>
        <p className="text-[18px] md:text-[20px] text-[#666666] font-light max-w-[600px] leading-[1.6] mb-12 text-left">
          Let us know what you need. Our team is on hand to support you.
        </p>
        <Link
          href="#system-status"
          className="inline-flex items-center justify-center px-10 py-3.5 rounded-full border border-[#1A1A1A] text-[#1A1A1A] text-[15px] font-medium hover:bg-[#F4F5F6] transition-colors duration-300"
        >
          Check system status
        </Link>
      </section>

      {/* DIVIDER */}
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <hr className="w-full border-t border-[#E5E5E5]" />
      </div>

      {/* ━━━━━━━━━━ ABOUT YOU SECTION ━━━━━━━━━━ */}
      <section className="max-w-[1000px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          {/* Left Column (1/3 width) */}
          <div className="md:col-span-4">
            <h2 className="text-[26px] md:text-[32px] font-medium text-[#1A1A1A] leading-[1.15] tracking-tight mb-8">
              About you
            </h2>
            
            <div className="mb-10">
              <h3 className="text-[16px] font-medium text-[#1A1A1A] mb-3">
                New to DisposalGrid?
              </h3>
              <Link 
                href="/about" 
                className="text-[16px] text-[#0C3839] font-medium hover:underline inline-flex items-center"
              >
                Get started
              </Link>
            </div>

            <div>
              <h3 className="text-[16px] font-medium text-[#1A1A1A] mb-3">
                Already a customer or partner?
              </h3>
              <div className="flex flex-col gap-2">
                <Link 
                  href="/login" 
                  className="text-[16px] text-[#0C3839] font-medium hover:underline"
                >
                  Sign in to our customer portal
                </Link>
                <Link 
                  href="/hauler-login" 
                  className="text-[16px] text-[#0C3839] font-medium hover:underline"
                >
                  Sign in to our hauler portal
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column (2/3 width) */}
          <div className="md:col-span-8">
            <span className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.2em] mb-6 block">
              I AM:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CARDS.map((card) => {
                const isActive = selectedRole === card.id;
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    onClick={() => setSelectedRole(card.id)}
                    className={
                      "flex flex-col justify-between aspect-square p-6 text-left transition-all duration-300 " +
                      (isActive 
                        ? "border-[2px] border-[#1A1A1A] shadow-sm " 
                        : "border border-[#E5E5E5] hover:border-[#1A1A1A]/50 ") +
                      "rounded-none bg-[#FFFFFF]"
                    }
                  >
                    <Icon 
                      className={"w-8 h-8 " + (isActive ? "text-[#1A1A1A]" : "text-[#666666]")} 
                      strokeWidth={1.5}
                    />
                    <span className={"text-[16px] " + (isActive ? "font-medium text-[#1A1A1A]" : "font-light text-[#666666]")}>
                      {card.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          
        </div>
      </section>

      {/* DIVIDER */}
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <hr className="w-full border-t border-[#E5E5E5]" />
      </div>

      {/* ━━━━━━━━━━ FORM SECTION ━━━━━━━━━━ */}
      <section className="max-w-[1000px] mx-auto px-6 lg:px-12 py-20 pb-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          {/* Left Column (1/3 width) */}
          <div className="md:col-span-4">
            <h2 className="text-[26px] md:text-[32px] font-medium text-[#1A1A1A] leading-[1.15] tracking-tight mb-2">
              Tell us how we can help
            </h2>
            <p className="text-[14px] text-[#666666] font-light">
              *required field
            </p>
          </div>

          {/* Right Column (2/3 width) - The Form */}
          <div className="md:col-span-8 max-w-[600px]">
            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="fullName" className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.1em]">
                  FULL NAME*
                </label>
                <input 
                  type="text" 
                  id="fullName"
                  required
                  className="h-[52px] w-full bg-transparent border border-[#E5E5E5] rounded-none px-5 text-[16px] text-[#1A1A1A] focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.1em]">
                  EMAIL*
                </label>
                <input 
                  type="email" 
                  id="email"
                  required
                  className="h-[52px] w-full bg-transparent border border-[#E5E5E5] rounded-none px-5 text-[16px] text-[#1A1A1A] focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.1em]">
                  PHONE*
                </label>
                <input 
                  type="tel" 
                  id="phone"
                  required
                  className="h-[52px] w-full bg-transparent border border-[#E5E5E5] rounded-none px-5 text-[16px] text-[#1A1A1A] focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="address" className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.1em]">
                  SERVICE ADDRESS
                </label>
                <input 
                  type="text" 
                  id="address"
                  className="h-[52px] w-full bg-transparent border border-[#E5E5E5] rounded-none px-5 text-[16px] text-[#1A1A1A] focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[12px] font-bold text-[#666666] uppercase tracking-[0.1em]">
                  WHAT DO YOU NEED HELP WITH?*
                </label>
                <textarea 
                  id="message"
                  required
                  rows={6}
                  className="w-full bg-transparent border border-[#E5E5E5] rounded-none p-5 text-[16px] text-[#1A1A1A] resize-none focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all"
                ></textarea>
              </div>

              <div className="flex justify-end mt-4">
                <button 
                  type="submit"
                  className="inline-flex items-center justify-center px-10 py-3.5 bg-[#1A1A1A] text-white text-[15px] font-medium rounded-full hover:bg-[#333333] transition-colors duration-300"
                >
                  Submit
                </button>
              </div>

            </form>
          </div>
          
        </div>
      </section>

    </div>
  );
}
