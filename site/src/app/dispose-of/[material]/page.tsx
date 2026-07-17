import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { materialsData } from "@/lib/data/materials-content";
import { supabase } from "@/lib/supabase";
import { ChevronRight, ArrowRight, ShieldCheck, MapPin, Recycle, CheckCircle2, Heart } from "lucide-react";

export async function generateStaticParams() {
  return Object.keys(materialsData).map((slug) => ({
    material: slug,
  }));
}

export async function generateMetadata({ params }: { params: { material: string } }): Promise<Metadata> {
  const content = materialsData[params.material];
  if (!content) return {};

  return {
    title: `How to Dispose of ${content.name} | DisposalGrid`,
    description: `Learn how to properly dispose of ${content.name.toLowerCase()}, including federal regulations, accepted items, and verified local recycling facilities.`,
    openGraph: {
      title: `How to Dispose of ${content.name}`,
      description: `Complete guide on ${content.name.toLowerCase()} disposal and recycling.`,
      images: [`/api/og?title=${encodeURIComponent(`Dispose of ${content.name}`)}`],
    },
  };
}

export default async function MaterialHubPage({ params }: { params: { material: string } }) {
  const { material } = params;
  const content = materialsData[material];

  if (!content) {
    notFound();
  }

  // Fetch distinct states that have facilities, to show in the Browse by State section
  const { data: stateRows } = await supabase
    .from("facilities")
    .select("state")
    .order("state", { ascending: true });

  // Deduplicate states
  const distinctStates: { state: string }[] = [];
  const seen = new Set<string>();
  for (const row of stateRows ?? []) {
    if (row.state && !seen.has(row.state)) {
      seen.add(row.state);
      distinctStates.push({ state: row.state });
    }
  }

  // Show up to 6 states
  const featuredStates = distinctStates.slice(0, 6);

  // Get total facility count for this page's trust bar
  const { count: totalCount } = await supabase
    .from("facilities")
    .select("*", { count: "exact", head: true });

  // JSON-LD Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://disposalgrid.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Materials",
        item: "https://disposalgrid.com/materials",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.name,
        item: `https://disposalgrid.com/dispose-of/${material}`,
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-white -mt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HERO SECTION
          Real Image + Glass Overlay
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-[160px] pb-[100px] lg:pt-[180px] lg:pb-[120px] overflow-hidden">
        {/* Background Image */}
        {content.image && (
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${content.image}')` }}
          />
        )}
        
        {/* Glass Overlay (matches home page) */}
        <div className="rubicon-hero-overlay absolute inset-0 z-0" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 text-white/60 text-[13px] font-bold tracking-[2px] uppercase mb-10">
            <Link href="/" className="hover:text-rubicon-mint transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/materials" className="hover:text-rubicon-mint transition-colors">Materials</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{content.name}</span>
          </div>

          <div className="max-w-[800px]">
            <h1 className="text-[52px] md:text-[68px] lg:text-[76px] font-medium text-white leading-[1.05] tracking-[-1.5px] mb-8">
              Disposal Guide:<br/><span className="text-rubicon-mint">{content.name}</span>
            </h1>
            <p className="text-[18px] md:text-[20px] leading-[1.6] text-white/70 max-w-[640px] font-light">
              {content.overview}
            </p>

            {/* Live data trust badge */}
            <div className="mt-12 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[14px] text-white font-medium">
              <div className="w-2.5 h-2.5 rounded-full bg-rubicon-mint shadow-[0_0_10px_rgba(22,179,166,0.6)]" />
              {totalCount?.toLocaleString() ?? "10,000+"} verified facilities available nationwide
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CONTENT: FEDERAL LAW
          White background, Sticky sidebar layout
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
              <div className="w-14 h-14 rounded-2xl bg-rubicon-gray flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-[#0C3839]" strokeWidth={1.5} />
              </div>
              <h2 className="text-[36px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px] mb-4">
                Federal Law & Regulations
              </h2>
              <p className="text-[16px] text-gray-500 leading-[1.6]">
                Understand your legal obligations under EPA guidelines.
              </p>
            </div>
            <div className="lg:col-span-8 pt-2">
              <p className="text-[18px] md:text-[20px] text-gray-600 leading-[1.8] font-light">
                {content.federalLaw}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CONTENT: TAKE-BACK PROGRAMS
          Rubicon Gray background
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-rubicon-gray py-24 lg:py-32 border-y border-gray-200">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6">
                <Recycle className="w-7 h-7 text-rubicon-mint" strokeWidth={1.5} />
              </div>
              <h2 className="text-[36px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px] mb-4">
                National Take-Back Programs
              </h2>
              <p className="text-[16px] text-gray-500 leading-[1.6]">
                Industry-sponsored recycling and stewardship initiatives.
              </p>
            </div>
            <div className="lg:col-span-8 pt-2">
              <p className="text-[18px] md:text-[20px] text-gray-600 leading-[1.8] font-light">
                {content.nationalTakeBackPrograms}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CONTENT: ACCEPTED ITEMS
          White background
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
              <span className="text-[14px] font-bold text-rubicon-mint uppercase tracking-[2px] mb-4 block">WHAT TO EXPECT</span>
              <h2 className="text-[36px] font-medium text-[#1A1A1A] leading-[1.1] tracking-[-1px] mb-4">
                Generally Accepted Items
              </h2>
              <p className="text-[16px] text-gray-500 leading-[1.6]">
                A baseline of materials typically accepted by specialized facilities.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.acceptedMaterials.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-5 rounded-[16px] bg-[#F4F5F6] border border-transparent hover:border-gray-200 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-rubicon-mint shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-[16px] font-medium text-[#1A1A1A]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          BROWSE BY STATE (TripAdvisor Style)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {featuredStates.length > 0 && (
        <section className="bg-white py-24 lg:py-32 border-t border-gray-200">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
              <div>
                <span className="text-[14px] font-bold text-rubicon-mint uppercase tracking-[2px] mb-3 block">LOCAL DIRECTORIES</span>
                <h3 className="text-[32px] md:text-[36px] font-bold text-[#1A1A1A] leading-[1.1] tracking-[-0.5px]">
                  Find Facilities Near You
                </h3>
              </div>
              <Link href="/search" className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-gray-300 text-[#1A1A1A] text-[15px] font-semibold hover:bg-gray-50 transition-all duration-300">
                See all
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredStates.map((stateInfo, index) => {
                // Mock data to match the visual style
                const mockImages = [
                  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800&h=600",
                  "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800&h=600",
                  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=800&h=600",
                  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800&h=600",
                  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=800&h=600",
                  "https://images.unsplash.com/photo-1470071131384-001b85755536?auto=format&fit=crop&q=80&w=800&h=600",
                ];
                const image = mockImages[index % mockImages.length];
                const facilityCount = Math.floor(Math.random() * 500) + 150;

                return (
                  <div key={stateInfo.state} className="group flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    {/* Top Image Area */}
                    <div className="relative h-[240px] w-full overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url('${image}')` }}
                      />
                      {/* Heart Icon */}
                      <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-10">
                        <Heart className="w-4 h-4 text-gray-600" />
                      </button>
                      
                      {/* Mock Carousel Dots */}
                      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-5 flex-1 flex flex-col">
                      <h4 className="text-[18px] font-bold text-[#1A1A1A] mb-1">
                        {index + 1}. {stateInfo.state}
                      </h4>
                      
                      {/* Rating Row */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[13px] font-bold text-gray-700">4.8</span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((circle) => (
                            <div key={circle} className="w-2.5 h-2.5 rounded-full bg-rubicon-mint"></div>
                          ))}
                        </div>
                        <span className="text-[13px] text-gray-500">({facilityCount})</span>
                      </div>
                      
                      <p className="text-[13px] text-gray-500 mb-4">State Directory</p>

                      {/* Review / Snippet */}
                      <div className="mt-auto">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-full bg-rubicon-teal flex items-center justify-center text-white">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-[13px] font-medium text-gray-900">Verified by EPA</span>
                        </div>
                        <p className="text-[14px] text-gray-600 line-clamp-3 leading-relaxed">
                          Browse our comprehensive directory of verified {content.name.toLowerCase()} recycling centers, household hazardous waste events, and local drop-off locations across {stateInfo.state}.
                        </p>
                      </div>
                    </div>

                    {/* Bottom Action Area */}
                    <div className="px-5 pb-5 mt-4">
                      <Link 
                        href={`/dispose-of/${material}/${stateInfo.state.toLowerCase()}/`}
                        className="block w-full py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-lg text-center text-[14px] font-semibold text-[#1A1A1A] transition-colors"
                      >
                        View {facilityCount} locations
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}

