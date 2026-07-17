"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

/* ─── SVG Icons (Uber-style custom) ─── */

function CategoryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function LocationPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.3-4.3"/>
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Material Options ─── */

export interface MaterialOption {
  label: string;
  value: string;
}

const DEFAULT_MATERIALS: MaterialOption[] = [
  { label: "Electronics", value: "electronics" },
  { label: "Paint & Solvents", value: "paint-solvents" },
  { label: "Mattresses", value: "mattresses" },
  { label: "Tires", value: "tires" },
  { label: "Batteries", value: "batteries" },
  { label: "Medications", value: "medications" },
  { label: "Motor Oil", value: "motor-oil" },
  { label: "Propane Tanks", value: "propane-tanks" },
  { label: "Sharps", value: "sharps" },
  { label: "Appliances", value: "appliances" },
];

/* ─── Props ─── */

export interface LocationSuggestion {
  label: string;
  value: string;
  type: "city" | "zip" | "county";
}

export interface SearchBarProps {
  /** "large" (homepage hero, 64px) or "compact" (search results, 52px) */
  variant?: "large" | "compact";
  /** Custom materials list */
  materials?: MaterialOption[];
  /** Called when user submits search */
  onSearch?: (material: string, location: string) => void;
  /** Called when user types in location field to fetch suggestions */
  onLocationSearch?: (query: string) => Promise<LocationSuggestion[]>;
  /** Additional class names */
  className?: string;
}

/* ─── Component ─── */

export function SearchBar({
  variant = "large",
  materials = DEFAULT_MATERIALS,
  onSearch,
  onLocationSearch,
  className,
}: SearchBarProps) {
  const router = useRouter();
  const [material, setMaterial] = useState("");
  const [location, setLocation] = useState("");
  const [materialDropdownOpen, setMaterialDropdownOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [selectedMaterialLabel, setSelectedMaterialLabel] = useState("");
  const [locationSuggestions, setLocationSuggestions] = useState<LocationSuggestion[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const locationInputRef = useRef<HTMLInputElement>(null);
  const searchTimeoutRef = useRef<NodeJS.Timeout>();

  const isLarge = variant === "large";
  const pillHeight = isLarge ? "h-[72px]" : "h-[52px]";

  // Fetch location suggestions with debounce
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (location.trim().length < 1) {
      setLocationSuggestions([]);
      setLocationDropdownOpen(false);
      return;
    }

    searchTimeoutRef.current = setTimeout(async () => {
      if (onLocationSearch) {
        setIsLoadingSuggestions(true);
        try {
          const suggestions = await onLocationSearch(location);
          setLocationSuggestions(suggestions);
          setLocationDropdownOpen(suggestions.length > 0);
        } catch (error) {
          console.error("Error fetching location suggestions:", error);
          setLocationSuggestions([]);
        } finally {
          setIsLoadingSuggestions(false);
        }
      } else {
        // Default mock suggestions if no handler provided
        const mockSuggestions = generateMockSuggestions(location);
        setLocationSuggestions(mockSuggestions);
        setLocationDropdownOpen(mockSuggestions.length > 0);
      }
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [location, onLocationSearch]);

  const generateMockSuggestions = (query: string): LocationSuggestion[] => {
    const q = query.toLowerCase();
    const suggestions: LocationSuggestion[] = [];
    
    // Expanded mock cities
    const cities = [
      "Atlanta, GA", "Austin, TX", "Baltimore, MD", "Boston, MA", 
      "Charlotte, NC", "Chicago, IL", "Columbus, OH", "Dallas, TX",
      "Denver, CO", "Detroit, MI", "Fort Worth, TX", "Houston, TX",
      "Indianapolis, IN", "Jacksonville, FL", "Kansas City, MO", "Las Vegas, NV",
      "Los Angeles, CA", "Memphis, TN", "Miami, FL", "Milwaukee, WI",
      "Minneapolis, MN", "Nashville, TN", "New Orleans, LA", "New York, NY",
      "Oakland, CA", "Oklahoma City, OK", "Orlando, FL", "Philadelphia, PA",
      "Phoenix, AZ", "Portland, OR", "Raleigh, NC", "Sacramento, CA",
      "San Antonio, TX", "San Diego, CA", "San Francisco, CA", "San Jose, CA",
      "Seattle, WA", "Tampa, FL", "Tucson, AZ", "Washington, DC"
    ];
    
    cities.forEach(city => {
      if (city.toLowerCase().includes(q)) {
        suggestions.push({ label: city, value: city, type: "city" });
      }
    });

    // Mock zip codes
    if (/^\d+$/.test(q)) {
      for (let i = 0; i < 5; i++) {
        const zip = q.padEnd(5, String(i));
        suggestions.push({ label: zip, value: zip, type: "zip" });
      }
    }

    return suggestions.slice(0, 6);
  };

  const handleMaterialSelect = (opt: MaterialOption) => {
    setMaterial(opt.value);
    setSelectedMaterialLabel(opt.label);
    setMaterialDropdownOpen(false);
  };

  const handleLocationSelect = (suggestion: LocationSuggestion) => {
    console.log("Selected location:", suggestion);
    setLocation(suggestion.value);
    setLocationDropdownOpen(false);
    locationInputRef.current?.blur();
  };

  const handleSubmit = () => {
    if (onSearch) {
      onSearch(material, location);
    } else {
      if (material || location) {
        router.push(`/search?material=${encodeURIComponent(material)}&location=${encodeURIComponent(location)}`);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className={cn("relative w-full", className)}>
      <div
        ref={pillRef}
        className={cn(
          "flex items-center bg-white border border-uber-gray-200 transition-all duration-uber-fast ease-uber focus-within:border-uber-black focus-within:scale-[1.01]",
          isLarge ? "rounded-[36px] p-2 shadow-2xl" : "rounded-uber-pill",
          pillHeight
        )}
      >
        <div className="relative flex items-center min-w-0 flex-1 h-full">
          <button
            type="button"
            onClick={() => setMaterialDropdownOpen(!materialDropdownOpen)}
            className={cn(
              "flex items-center gap-2 h-full px-5 text-left min-w-0 flex-1 rounded-l-full hover:bg-uber-gray-50 transition-colors",
              isLarge ? "pl-6" : "pl-5"
            )}
          >
            {isLarge ? (
              <SearchIcon className="w-5 h-5 text-uber-gray-400 shrink-0" />
            ) : (
              <CategoryIcon className="w-4 h-4 text-uber-gray-400 shrink-0" />
            )}
            <span
              className={cn(
                "truncate",
                selectedMaterialLabel
                  ? (isLarge ? "text-[16px] md:text-[18px] font-medium text-uber-black" : "text-sm font-medium text-uber-black")
                  : (isLarge ? "text-[16px] md:text-[18px] text-uber-gray-400" : "text-sm text-uber-gray-400")
              )}
            >
              {selectedMaterialLabel || (isLarge ? "What material? (e.g. Paint)" : "What are you disposing?")}
            </span>
            {!isLarge && <ChevronDownIcon className="w-3 h-3 text-uber-gray-400 shrink-0 ml-auto" />}
          </button>

          {materialDropdownOpen && (
             <div className="absolute top-[calc(100%+12px)] left-0 w-full min-w-[240px] bg-white rounded-2xl py-2 z-[60] shadow-[0_8px_30px_rgba(0,0,0,0.12)] max-h-[320px] overflow-y-auto border border-uber-gray-100 custom-scrollbar">
              {materials.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleMaterialSelect(opt)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleMaterialSelect(opt);
                  }}
                  className={cn(
                    "w-full text-left px-5 py-3 text-[15px] text-uber-black hover:bg-uber-gray-50 transition-colors duration-uber-fast ease-uber",
                    material === opt.value && "font-medium text-rubicon-teal bg-uber-gray-50/50"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={cn("w-px bg-uber-gray-200 shrink-0", isLarge ? "h-10" : "h-8")} />

        <div className="relative flex items-center flex-1 min-w-0 px-4 h-full rounded-r-full focus-within:bg-uber-gray-50 transition-colors">
          <LocationPinIcon className={cn("text-uber-gray-400 shrink-0 mr-2", isLarge ? "w-5 h-5 ml-2" : "w-4 h-4")} />
          <input
            ref={locationInputRef}
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (locationSuggestions.length > 0) {
                setLocationDropdownOpen(true);
              }
            }}
            onBlur={() => {
              // Delay closing to allow click events to fire
              setTimeout(() => setLocationDropdownOpen(false), 200);
            }}
            placeholder={isLarge ? "Location (ZIP or City)" : "Your city or zip code"}
            className={cn("flex-1 h-full min-w-0 bg-transparent text-uber-black placeholder:text-uber-gray-400 outline-none", isLarge ? "text-[16px] md:text-[18px]" : "text-sm")}
          />

          {locationDropdownOpen && locationSuggestions.length > 0 && (
            <div className="absolute top-[calc(100%+12px)] left-0 w-full min-w-[280px] bg-white rounded-2xl py-2 z-[60] shadow-[0_8px_30px_rgba(0,0,0,0.12)] max-h-[320px] overflow-y-auto border border-uber-gray-100 custom-scrollbar">
              {isLoadingSuggestions ? (
                <div className="px-5 py-3 text-[15px] text-uber-gray-400">
                  Loading...
                </div>
              ) : (
                locationSuggestions.map((suggestion, idx) => (
                  <button
                    key={`${suggestion.value}-${idx}`}
                    type="button"
                    onClick={() => handleLocationSelect(suggestion)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleLocationSelect(suggestion);
                    }}
                    className="w-full text-left px-5 py-3 text-[15px] text-uber-black hover:bg-uber-gray-50 transition-colors duration-uber-fast ease-uber flex items-center gap-3"
                  >
                    <LocationPinIcon className="w-4 h-4 text-uber-gray-400 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="truncate font-medium">{suggestion.label}</div>
                      <div className="text-[13px] text-uber-gray-500 capitalize">{suggestion.type}</div>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className={cn("shrink-0 h-full flex items-center", isLarge ? "pr-0" : "pr-1.5")}>
          <button
            type="button"
            onClick={handleSubmit}
            className={cn(
              "flex items-center justify-center transition-colors duration-uber-fast ease-uber",
              isLarge
                ? "h-full px-8 md:px-10 bg-rubicon-teal text-white hover:bg-rubicon-teal-light rounded-[28px] text-[16px] md:text-[17px] font-semibold"
                : "w-10 h-10 rounded-full bg-uber-black text-white hover:bg-uber-gray-800"
            )}
            aria-label="Search"
          >
            {isLarge ? "Find Drop-off" : <ArrowRightIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {materialDropdownOpen && (
        <div
          className="fixed inset-0 z-[50]"
          onClick={() => {
            setMaterialDropdownOpen(false);
          }}
        />
      )}
    </div>
  );
}
