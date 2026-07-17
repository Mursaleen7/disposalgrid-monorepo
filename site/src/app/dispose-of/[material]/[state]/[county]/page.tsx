import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { materialsData } from "@/lib/data/materials-content";
import { MapPin, Phone, Clock, ChevronDown } from "lucide-react";

export async function generateStaticParams() {
  const { data } = await supabase
    .from("facilities")
    .select("state, county")
    .not("county", "is", null);

  if (!data) return [];

  const counts = new Map<string, number>();
  for (const row of data) {
    const key = `${row.state}||${row.county}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const params: { material: string; state: string; county: string }[] = [];
  for (const [key, count] of Array.from(counts.entries())) {
    if (count < 2) continue;
    const [state, county] = key.split("||");
    const countySlug = county.toLowerCase().replace(/\s+/g, "-");
    for (const material of Object.keys(materialsData)) {
      params.push({ material, state: state.toLowerCase(), county: countySlug });
    }
  }

  return params.slice(0, 500);
}

export async function generateMetadata({
  params,
}: {
  params: { material: string; state: string; county: string };
}): Promise<Metadata> {
  const content = materialsData[params.material];
  if (!content) return {};

  const countyName = params.county
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const stateCode = params.state.toUpperCase();

  return {
    title: `${content.name} Disposal & Recycling in ${countyName}, ${stateCode} | DisposalGrid Now`,
    description: `Find EPA-verified local drop-off points for ${content.name.toLowerCase()} in ${countyName}, ${stateCode}.`,
    openGraph: {
      title: `${content.name} Disposal in ${countyName}`,
      description: `Find local drop-off points for ${content.name.toLowerCase()} in ${countyName}, ${stateCode}.`,
    },
  };
}

export default async function CountyPage({
  params,
}: {
  params: { material: string; state: string; county: string };
}) {
  const { material, state, county } = params;

  const content = materialsData[material];
  if (!content) notFound();

  const countyName = county
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const stateCode = state.toUpperCase();

  const { data: facilities, error } = await supabase
    .from("facilities")
    .select(
      "id, handler_id, name, address, city, state, zip_code, county, facility_type, active_status, latitude, longitude, is_recycler, is_transfer_facility, accepts_used_oil, accepts_universal_waste"
    )
    .eq("state", stateCode)
    .ilike("county", countyName)
    .limit(50);

  if (error || !facilities || facilities.length < 2) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 font-sans -mt-[72px]">
      
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative w-full min-h-[75vh] flex items-center justify-center pt-[72px]">
        {/* Background Image with Glass Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${content.image || "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop"}')` }}
        />
        <div className="rubicon-hero-overlay absolute inset-0 z-0" />

        <div className="relative z-10 mx-auto max-w-[900px] px-6 text-center">
          <span className="rubicon-overline text-white/70 mb-6 block">
            LOCALIZED FOR {countyName.toUpperCase()}, {stateCode}
          </span>
          <h1 className="text-[40px] md:text-[56px] lg:text-[68px] font-light text-white leading-[1.05] tracking-[-1.5px] mb-8">
            {countyName}&rsquo;s easiest {content.name.toLowerCase()} disposal.
          </h1>
          <p className="text-[18px] md:text-[20px] leading-[1.6] text-white/70 max-w-[640px] mx-auto mb-10 font-light">
            Book online in under 2 minutes. Fast local options. Verified EPA compliance.
          </p>
          <Link
            href="#disposal-options"
            className="inline-flex items-center justify-center h-14 px-10 bg-white text-[#0C3839] text-[18px] font-bold rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl"
          >
            View Local Facilities
          </Link>
        </div>
      </section>

      {/* ─── 2. DISPOSAL OPTIONS (MINT GREEN BLOCK) ─── */}
      <section id="disposal-options" className="w-full bg-[#16B3A6] py-24 lg:py-40 relative z-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-[36px] md:text-[48px] font-medium text-white leading-[1.1] tracking-[-1px]">
              Verified Disposal Options in {countyName}
            </h2>
            <p className="text-[18px] text-[#0C3839] font-medium mt-4">
              Found {facilities.length} local drop-off points ready for your {content.name.toLowerCase()} waste.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility) => {
              const address = [facility.address, facility.city, facility.state, facility.zip_code]
                .filter(Boolean)
                .join(", ");
              const isActive = (facility.active_status ?? "").toLowerCase().includes("active");

              return (
                <div key={facility.id} className="bg-white rounded-2xl shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden">
                  {/* Card Image Area Placeholder */}
                  <div className="h-48 bg-gray-100 relative">
                    <img 
                      src={`https://source.unsplash.com/600x400/?building,warehouse,${facility.id}`} 
                      alt="Facility exterior"
                      className="w-full h-full object-cover"
                    />
                    {isActive && (
                      <div className="absolute top-4 left-4 bg-[#16B3A6] text-[#0C3839] text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Active Facility
                      </div>
                    )}
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4 leading-[1.3] line-clamp-2">
                      {facility.name}
                    </h3>
                    
                    <ul className="space-y-3 mb-8 flex-1">
                      <li className="flex items-start gap-3 text-[15px] text-gray-600 leading-[1.7]">
                        <MapPin className="w-5 h-5 text-[#16B3A6] shrink-0 mt-0.5" />
                        <span>{address}</span>
                      </li>
                      <li className="flex items-start gap-3 text-[15px] text-gray-600">
                        <Clock className="w-5 h-5 text-[#16B3A6] shrink-0 mt-0.5" />
                        <span>Call for operating hours</span>
                      </li>
                      <li className="flex items-start gap-3 text-[15px] text-gray-600">
                        <Phone className="w-5 h-5 text-[#16B3A6] shrink-0 mt-0.5" />
                        <span>Contact facility directly</span>
                      </li>
                    </ul>
                    
                    {/* Micro-CTA */}
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full h-12 bg-[#0C3839] text-white text-[15px] font-bold rounded-full hover:bg-[#092B2C] transition-colors"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3. FAQs (SPLIT SCREEN) ─── */}
      <section id="faq" className="py-24 lg:py-40 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Sticky Nav */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-32">
              <h2 className="text-[36px] md:text-[48px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px] mb-8">
                Frequently Asked Questions
              </h2>
              <div className="flex flex-col space-y-4">
                <button className="text-left text-[18px] font-bold text-[#16B3A6] border-l-4 border-[#16B3A6] pl-4 py-2">
                  Rental Process
                </button>
                <button className="text-left text-[18px] font-bold text-gray-400 hover:text-gray-600 pl-5 py-2 transition-colors">
                  Pricing & Fees
                </button>
                <button className="text-left text-[18px] font-bold text-gray-400 hover:text-gray-600 pl-5 py-2 transition-colors">
                  Materials
                </button>
              </div>
            </div>
          </div>
          
          {/* Right Column: Accordions */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            
            {[
              { q: `What items are prohibited at ${countyName} facilities?`, a: `Most general facilities do not accept liquids, wet paint, asbestos, or unpunctured tires unless explicitly stated as an HHW center.` },
              { q: `Do I need to be a resident of ${countyName} to use these drop-offs?`, a: `Municipal drop-off points often require proof of residency (like a driver's license or utility bill). Commercial facilities usually accept anyone for a fee.` },
              { q: `Are there hidden fees for dropping off ${content.name.toLowerCase()}?`, a: `It varies by facility. We always recommend calling ahead to confirm whether disposal is free for residents or if standard weight-based tipping fees apply.` },
              { q: `How often is this data updated?`, a: `Our database synchronizes with EPA ECHO and local ${stateCode} municipal data on a weekly basis.` },
            ].map((faq, i) => (
              <details key={i} className="group bg-[#F4F5F6] rounded-2xl p-6 md:p-8 cursor-pointer open:bg-[#16B3A6]/10 transition-colors border border-gray-100 shadow-sm">
                <summary className="flex items-center justify-between text-[20px] md:text-[22px] font-medium text-[#1A1A1A] list-none select-none">
                  {faq.q}
                  <ChevronDown className="w-6 h-6 text-[#16B3A6] group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="pt-6 text-[16px] text-gray-600 leading-[1.7]">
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
