"use client";

import React from "react";

interface PropertySearchProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  propertyTypeFilter: "All" | "House" | "Apartment" | "Villa" | "Penthouse";
  setPropertyTypeFilter: (val: "All" | "House" | "Apartment" | "Villa" | "Penthouse") => void;
  onShowFilters: () => void;
  hasActiveFilters: boolean;
  onSearchSubmit: () => void;
}

export default function PropertySearch({
  searchQuery,
  setSearchQuery,
  propertyTypeFilter,
  setPropertyTypeFilter,
  onShowFilters,
  hasActiveFilters,
  onSearchSubmit,
}: PropertySearchProps) {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark leading-tight tracking-tight">
          Find your{" "}
          <span className="relative inline-block">
            <span className="relative z-10 font-semibold text-nordic-dark">sanctuary</span>
            <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
          </span>
          .
        </h1>

        {/* Elegant Search Input */}
        <div className="relative group max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">
              search
            </span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onSearchSubmit();
              }
            }}
            placeholder="Search by city, neighborhood, or address..."
            className="block w-full pl-12 pr-28 py-4 rounded-xl border border-transparent bg-white text-nordic-dark shadow-soft placeholder-nordic-muted/60 focus:outline-none focus:ring-2 focus:ring-mosque/50 focus:border-transparent focus:bg-white transition-all text-base md:text-lg"
          />
          <button 
            onClick={onSearchSubmit}
            className="absolute inset-y-2 right-2 px-5 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20 text-sm md:text-base cursor-pointer"
          >
            Search
          </button>
        </div>

        {/* Category Chips & Filters */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
          <button
            onClick={() => setPropertyTypeFilter("All")}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
              propertyTypeFilter === "All"
                ? "bg-nordic-dark text-white shadow-lg shadow-nordic-dark/15 -translate-y-0.5"
                : "bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5"
            }`}
          >
            All
          </button>
          {(["House", "Apartment", "Villa", "Penthouse"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setPropertyTypeFilter(type)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                propertyTypeFilter === type
                  ? "bg-nordic-dark text-white shadow-lg shadow-nordic-dark/15 -translate-y-0.5"
                  : "bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5"
              }`}
            >
              {type}
            </button>
          ))}
          <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
          <button
            onClick={onShowFilters}
            className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark font-medium text-sm hover:bg-black/5 transition-colors cursor-pointer"
          >
            <span className="material-icons text-base">tune</span> Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-mosque animate-ping"></span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
