"use client";

import React from "react";
import { Property } from "@/features/properties/types";
import PropertyCard from "./PropertyCard";

interface PropertyListingsProps {
  displayedProperties: Property[];
  allFilteredPropertiesCount: number;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  marketTab: "All" | "Buy" | "Rent";
  setMarketTab: (tab: "All" | "Buy" | "Rent") => void;
  navbarTab: "Buy" | "Rent" | "Sell" | "Saved Homes" | null;
  onResetFilters: () => void;
  onLoadMore: () => void;
}

export default function PropertyListings({
  displayedProperties,
  allFilteredPropertiesCount,
  favorites,
  onToggleFavorite,
  marketTab,
  setMarketTab,
  navbarTab,
  onResetFilters,
  onLoadMore,
}: PropertyListingsProps) {
  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">New in Market</h2>
          <p className="text-nordic-muted mt-1 text-sm font-medium">
            Fresh opportunities added this week.
          </p>
        </div>
        
        {/* Buy / Rent tab toggle buttons */}
        <div className="flex bg-white p-1 rounded-lg border border-nordic-dark/5 self-start">
          {(["All", "Buy", "Rent"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setMarketTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                marketTab === tab
                  ? "bg-nordic-dark text-white shadow-sm"
                  : "text-nordic-muted hover:text-nordic-dark"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* LISTINGS GRID */}
      {displayedProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedProperties.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              isFavorite={favorites.includes(prop.id)}
              onToggleFavorite={() => onToggleFavorite(prop.id)}
            />
          ))}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="py-20 text-center bg-white rounded-2xl border border-nordic-dark/5 shadow-soft p-8 max-w-xl mx-auto space-y-4">
          <span className="material-icons text-5xl text-nordic-muted/40">holiday_village</span>
          <h3 className="text-xl font-medium text-nordic-dark">No sanctuaries found</h3>
          <p className="text-nordic-muted text-sm max-w-xs mx-auto">
            {navbarTab === "Saved Homes" 
              ? "You haven't saved any homes yet. Explore our curated collections to start saving your favorites." 
              : "We couldn't find any properties matching your current criteria. Try resetting or adjusting your filters."}
          </p>
          <button
            onClick={onResetFilters}
            className="px-5 py-2 bg-mosque text-white font-medium text-sm rounded-lg hover:bg-mosque/90 transition-colors shadow-md shadow-mosque/15 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* LOAD MORE BUTTON */}
      {allFilteredPropertiesCount > displayedProperties.length && (
        <div className="mt-12 text-center">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 bg-white border border-nordic-dark/10 hover:border-mosque hover:text-mosque text-nordic-dark font-medium rounded-lg transition-all hover:shadow-md cursor-pointer"
          >
            Load more properties
          </button>
        </div>
      )}
    </section>
  );
}
