import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { materialsData } from "@/lib/data/materials-content";
import { Check, ClipboardList, Calendar, Truck } from "lucide-react";

export async function generateStaticParams() {
  const { data } = await supabase
    .from("facilities")
    .select("state")
    .not("state", "is", null);

  if (!data) return [];

  const distinctStates = new Set<string>();
  for (const row of data) {
    if (row.state) distinctStates.add(row.state.toLowerCase());
  }

  const params: { material: string; state: string }[] = [];
  for (const state of Array.from(distinctStates)) {
    for (const material of Object.keys(materialsData)) {
      params.push({ material, state });
    }
  }

  return params.slice(0, 500);
}

export async function generateMetadata({
  params,
}: {
  params: { material: string; state: string };
}): Promise<Metadata> {
  const content = materialsData[params.material];
  if (!content) return {};

  const stateCode = params.state.toUpperCase();

  return {
    title: `${content.name} Disposal & Recycling Locations in ${stateCode} | DisposalGrid Now`,
    description: `Find EPA-verified local drop-off points, recycling centers, and household hazardous waste facilities for ${content.name.toLowerCase()} in ${stateCode}.`,
    openGraph: {
      title: `${content.name} Disposal Locations in ${stateCode}`,
      description: `Directory of drop-off points for ${content.name.toLowerCase()} in ${stateCode}.`,
    },
  };
}

export default async function StatePage({
  params,
}: {
  params: { material: string; state: string };
}) {
  const { material, state } = params;

  const content = materialsData[material];
  if (!content) notFound();

  const stateCode = state.toUpperCase();

  // Fetch facilities in this state to get distinct counties
  const { data: facilities, error } = await supabase
    .from("facilities")
    .select("county")
    .eq("state", stateCode)
    .not("county", "is", null);

  if (error || !facilities || facilities.length === 0) {
    notFound();
  }

  // Count facilities per county to show only counties with 2+ facilities and get count
  const countyCounts = new Map<string, number>();
  for (const row of facilities) {
    const c = row.county;
    if (c) {
      countyCounts.set(c, (countyCounts.get(c) ?? 0) + 1);
    }
  }

  const validCounties = Array.from(countyCounts.entries())
    .filter(([_, count]) => count >= 2)
    .sort((a, b) => a[0].localeCompare(b[0]));

  if (validCounties.length === 0) {
    notFound();
  }

  // Generate generic background image URL based on state code
  // In production, you'd map state codes to specific Unsplash IDs or local assets
  const heroImageUrl = `https://source.unsplash.com/1600x900/?city,${stateCode},infrastructure`;

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 font-sans -mt-[72px]">
      
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative w-full min-h-[75vh] flex items-center justify-center pt-[72px]">
        {/* Background Image with Glass Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${content.image || "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop"}')` }}
        />
        <div className="rubicon-hero-overlay absolute inset-0 z-0" />

        <div className="relative z-10 mx-auto max-w-[900px] px-6 text-center">
          <span className="rubicon-overline text-white/70 mb-6 block">
            DISPOSAL OPTIONS IN {stateCode}, USA
          </span>
          <h1 className="text-[40px] md:text-[56px] lg:text-[68px] font-light text-white leading-[1.05] tracking-[-1.5px] mb-8">
            {stateCode}&rsquo;s easiest {content.name.toLowerCase()} disposal.
          </h1>
          <p className="text-[18px] md:text-[20px] leading-[1.6] text-white/70 max-w-[640px] mx-auto mb-10 font-light">
            Find EPA-verified local drop-off points. Verify hours and requirements in under 2 minutes. No guesswork.
          </p>
          <Link
            href="#disposal-options"
            className="inline-flex items-center justify-center h-14 px-10 bg-white text-[#0C3839] text-[18px] font-bold rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Find Local Facilities
          </Link>
        </div>
      </section>

      {/* ─── 2. HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-24 lg:py-40 bg-white relative z-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-[36px] md:text-[48px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px]">
              How it works
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#16B3A6]/10 flex items-center justify-center mb-6 text-[#16B3A6]">
                <ClipboardList className="w-10 h-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4">1. Select your location</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7]">
                Choose your county from our verified list below to see all active municipal and commercial drop-off points.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#16B3A6]/10 flex items-center justify-center mb-6 text-[#16B3A6]">
                <Calendar className="w-10 h-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4">2. Verify details</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7]">
                Check facility operating hours, specific {content.name.toLowerCase()} acceptance requirements, and potential fees.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#16B3A6]/10 flex items-center justify-center mb-6 text-[#16B3A6]">
                <Truck className="w-10 h-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4">3. Drop it off</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7]">
                Load your materials and drop them off knowing you are using an EPA-registered, legally compliant facility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. SERVICE AREA (40/60 SPLIT) ─── */}
      <section id="disposal-options" className="w-full bg-[#0C3839] text-white">
        <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row min-h-[600px]">
          {/* Left Side: 40% */}
          <div className="w-full lg:w-2/5 p-12 lg:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10">
            <span className="text-[14px] font-bold text-[#16B3A6] tracking-[2px] uppercase mb-6 block">
              SERVICE AREA
            </span>
            <h2 className="text-[40px] md:text-[56px] font-medium leading-[1.1] tracking-[-1.5px] mb-8">
              {validCounties.length} COUNTIES.<br />1 PLATFORM.
            </h2>
            <p className="text-[18px] text-white/70 leading-[1.7] max-w-[400px]">
              We aggregate and verify disposal data across all major {stateCode} municipalities so you don't have to search through outdated county websites.
            </p>
          </div>
          
          {/* Right Side: 60% */}
          <div className="w-full lg:w-3/5 p-12 lg:p-20 flex flex-col justify-center bg-[#092B2C]">
            <h3 className="text-[24px] font-medium mb-10 tracking-[-1px]">
              Select your county in {stateCode}:
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-y-6 gap-x-8">
              {validCounties.map(([countyName, count]) => {
                const countySlug = countyName.toLowerCase().replace(/\s+/g, "-");
                return (
                  <Link
                    key={countyName}
                    href={`/dispose-of/${material}/${state}/${countySlug}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#16B3A6] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <Check className="w-5 h-5 text-[#0C3839]" strokeWidth={3} />
                    </div>
                    <span className="text-[17px] font-medium text-white/90 group-hover:text-white transition-colors">
                      {countyName}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. BUILT FOR EVERY PROJECT ─── */}
      <section id="benefits" className="py-24 lg:py-40 bg-white">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <h2 className="text-[36px] md:text-[48px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px] mb-16 md:mb-24 text-center">
            Built for every {stateCode} project
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4">Homeowners</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7]">
                Cleaning out the garage? Find local municipal drop-off points that accept residential {content.name.toLowerCase()} waste, often for free or at reduced rates for locals.
              </p>
            </div>
            <div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4">Contractors</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7]">
                Managing a job site? Locate commercial-grade transfer stations and commercial recyclers equipped to handle large volumes of {content.name.toLowerCase()} safely.
              </p>
            </div>
            <div>
              <h3 className="text-[22px] font-medium text-[#1A1A1A] mb-4">Event Managers</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7]">
                Need to clear a venue quickly? Access a network of verified facilities that guarantee compliance with {stateCode} environmental regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
