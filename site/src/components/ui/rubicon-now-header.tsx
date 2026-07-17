"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Disposal Options", href: "#disposal-options" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
];

export function RubiconNowHeader() {
  const pathname = usePathname();

  if (!pathname.startsWith("/dispose-of")) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-[#0C3839] border-b border-white/10 shadow-sm transition-all duration-300">
      <div className="mx-auto max-w-[1280px] h-full flex items-center justify-between px-6 lg:px-10">
        
        {/* ─── Left: Logo ─── */}
        <Link href="/" className="flex items-center shrink-0">
          <Logo variant="light" />
          <span className="text-[13px] font-bold text-[#16B3A6] tracking-widest uppercase ml-2 mt-1">
            Now
          </span>
        </Link>

        {/* ─── Center: Nav Links (desktop only) ─── */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[14px] font-medium text-white/90 hover:text-white transition-colors tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ─── Right: CTA ─── */}
        <div className="flex items-center gap-4">
          <Link
            href="#disposal-options"
            className="hidden sm:inline-flex items-center h-10 px-6 text-[14px] font-bold text-white border-2 border-white/50 rounded-full hover:bg-white hover:text-[#0C3839] hover:border-white transition-all duration-200 uppercase tracking-wide"
          >
            Find Disposal
          </Link>
        </div>
      </div>
    </nav>
  );
}
