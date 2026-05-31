"use client";

import { useState, useEffect } from "react";
import { Property } from "@/types/property";
import { PropertyService } from "@/services/PropertyService";

export function useProperties() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);

  // Load properties
  useEffect(() => {
    async function fetchProperties() {
      try {
        const data = await PropertyService.getAll();
        setProperties(data);
      } catch (e) {
        console.error("Failed to load properties", e);
      } finally {
        setIsLoaded(true);
      }
    }
    fetchProperties();
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("luxe-estate-favorites");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading favorites from localStorage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id];
      localStorage.setItem("luxe-estate-favorites", JSON.stringify(next));
      return next;
    });
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<
    "All" | "House" | "Apartment" | "Villa" | "Penthouse"
  >("All");
  const [navbarTab, setNavbarTab] = useState<
    "Buy" | "Rent" | "Sell" | "Saved Homes" | null
  >(null);
  const [marketTab, setMarketTab] = useState<"All" | "Buy" | "Rent">("All");
  const [visibleCount, setVisibleCount] = useState(4);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [bedsFilter, setBedsFilter] = useState<number | null>(null);

  const getFilteredProperties = (
    props: Property[],
    isFeatured: boolean
  ) => {
    return props.filter((prop) => {
      if (isFeatured && !prop.featured) return false;
      if (!isFeatured && prop.featured) return false;

      if (navbarTab === "Saved Homes") {
        if (!favorites.includes(prop.id)) return false;
      } else if (navbarTab === "Buy") {
        if (prop.type !== "SALE") return false;
      } else if (navbarTab === "Rent") {
        if (prop.type !== "RENT") return false;
      }

      if (
        propertyTypeFilter !== "All" &&
        prop.propertyType !== propertyTypeFilter
      )
        return false;

      if (!isFeatured) {
        if (marketTab === "Buy" && prop.type !== "SALE") return false;
        if (marketTab === "Rent" && prop.type !== "RENT") return false;
      }

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const titleMatch = prop.title.toLowerCase().includes(q);
        const locationMatch = prop.location.toLowerCase().includes(q);
        if (!titleMatch && !locationMatch) return false;
      }

      if (minPrice && prop.price < parseInt(minPrice)) return false;
      if (maxPrice && prop.price > parseInt(maxPrice)) return false;
      if (bedsFilter !== null && prop.beds !== bedsFilter) return false;

      return true;
    });
  };

  const featuredProperties = getFilteredProperties(properties, true);
  const regularProperties = getFilteredProperties(properties, false);
  const displayedRegularProperties = regularProperties.slice(0, visibleCount);

  const resetFilters = () => {
    setSearchQuery("");
    setPropertyTypeFilter("All");
    setNavbarTab(null);
    setMarketTab("All");
    setMinPrice("");
    setMaxPrice("");
    setBedsFilter(null);
    setVisibleCount(4);
  };

  const handleNavbarTabChange = (
    tab: "Buy" | "Rent" | "Sell" | "Saved Homes" | null
  ) => {
    setNavbarTab(tab);
    setVisibleCount(4);
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return {
    favorites,
    isLoaded,
    toggleFavorite,
    searchQuery,
    setSearchQuery,
    propertyTypeFilter,
    setPropertyTypeFilter,
    navbarTab,
    setNavbarTab: handleNavbarTabChange,
    marketTab,
    setMarketTab,
    visibleCount,
    setVisibleCount,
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
  };
}
