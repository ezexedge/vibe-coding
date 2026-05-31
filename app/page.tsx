"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { useProperties } from "@/hooks/useProperties";
import PropertySearch from "@/components/properties/PropertySearch";
import PropertyFiltersModal from "@/components/properties/PropertyFiltersModal";
import SellConsultation from "@/components/properties/SellConsultation";
import FeaturedProperties from "@/components/properties/FeaturedProperties";
import PropertyListings from "@/components/properties/PropertyListings";


export default function Home() {
  const {
    favorites,
    isLoaded,
    toggleFavorite,
    searchQuery,
    setSearchQuery,
    propertyTypeFilter,
    setPropertyTypeFilter,
    navbarTab,
    setNavbarTab,
    marketTab,
    setMarketTab,
    showFiltersModal,
    setShowFiltersModal,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    bedsFilter,
    setBedsFilter,
    featuredProperties,
    regularProperties,
    displayedRegularProperties,
    resetFilters,
    loadMore,
  } = useProperties();

  // If initial load from localStorage is not completed, we render a minimal empty container to prevent flash
  if (!isLoaded) {
    return <div className="min-h-screen bg-clear-day" />;
  }

  return (
    <div className="min-h-screen bg-clear-day flex flex-col transition-colors duration-300">
      <Navbar
        activeTab={navbarTab}
        setActiveTab={setNavbarTab}
        favoritesCount={favorites.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full flex-grow">
        {/* HERO, SEARCH & CATEGORY CHIPS */}
        <PropertySearch
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          propertyTypeFilter={propertyTypeFilter}
          setPropertyTypeFilter={setPropertyTypeFilter}
          onShowFilters={() => setShowFiltersModal(true)}
          hasActiveFilters={!!(minPrice || maxPrice || bedsFilter !== null)}
          onSearchSubmit={() => {}}
        />

        {/* VIEW CONDITIONAL: SELL CONSULTATION VS LISTINGS */}
        {navbarTab === "Sell" ? (
          <SellConsultation onResetFilters={resetFilters} />
        ) : (
          <>
            {/* FEATURED COLLECTIONS */}
            <FeaturedProperties
              properties={featuredProperties}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onViewAll={() => {
                setPropertyTypeFilter("All");
                setNavbarTab(null);
              }}
            />

            {/* LISTINGS GRID AND PAGINATION */}
            <PropertyListings
              displayedProperties={displayedRegularProperties}
              allFilteredPropertiesCount={regularProperties.length}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              marketTab={marketTab}
              setMarketTab={setMarketTab}
              navbarTab={navbarTab}
              onResetFilters={resetFilters}
              onLoadMore={loadMore}
            />
          </>
        )}
      </main>

      {/* FILTERS DIALOG MODAL */}
      <PropertyFiltersModal
        isOpen={showFiltersModal}
        onClose={() => setShowFiltersModal(false)}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        bedsFilter={bedsFilter}
        setBedsFilter={setBedsFilter}
      />
    </div>
  );
}
