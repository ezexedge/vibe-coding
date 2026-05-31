"use client";

import { useState, useEffect } from "react";
import { Property } from "@/features/properties/types";

export function useProperties() {
  // Pagination state
  const [page, setPage] = useState(1);
  const pageSize = 4; // matches UI default

  const [properties, setProperties] = useState<Property[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Fetch a page of properties from the server
  const fetchPage = async (pageNumber: number) => {
    const params = new URLSearchParams({
      page: pageNumber.toString(),
      pageSize: pageSize.toString(),
    });
    const res = await fetch(`/api/properties?${params.toString()}`);
    if (!res.ok) {
      console.error("Failed to fetch properties", await res.text());
      return;
    }
    const data = await res.json();
    return data as { data: Property[]; total: number };
  };

  // Load initial page and subsequent pages
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const result = await fetchPage(page);
      if (cancelled || !result) return;
      setProperties((prev) => (page === 1 ? result.data : [...prev, ...result.data]));
      setTotal(result.total);
      setIsLoaded(true);
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [page]);

  // Load more handler – increments the page number
  const loadMore = () => {
    if (properties.length < total) {
      setPage((p) => p + 1);
    }
  };

  // Favorites persistence (unchanged from original implementation)
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => {
    const saved = localStorage.getItem("luxe-estate-favorites");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading favorites from localStorage", e);
      }
    }
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id];
      localStorage.setItem("luxe-estate-favorites", JSON.stringify(next));
      return next;
    });
  };

  // State filters
  const [searchQuery, setSearchQuery] = useState("");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<
    "All" | "House" | "Apartment" | "Villa" | "Penthouse"
  >("All");
  const [navbarTab, setNavbarTab] = useState<"Buy" | "Rent" | "Sell" | "Saved Homes" | null>(null);
  const [marketTab, setMarketTab] = useState<"All" | "Buy" | "Rent">("All");
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  // Price range and beds count helper filters for the custom filters modal
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [bedsFilter, setBedsFilter] = useState<number | null>(null);

  // Filter properties logic
  const getFilteredProperties = (properties: Property[], isFeatured: boolean) => {
    return properties.filter((prop) => {
      // 1. Featured state check
      if (isFeatured && !prop.featured) return false;
      if (!isFeatured && prop.featured) return false;

      // 2. Navbar active tab filter (Saved Homes, Buy, Rent)
      if (navbarTab === "Saved Homes") {
        if (!favorites.includes(prop.id)) return false;
      } else if (navbarTab === "Buy") {
        if (prop.type !== "SALE") return false;
      } else if (navbarTab === "Rent") {
        if (prop.type !== "RENT") return false;
      }

      // 3. Category horizontal filter (House, Apartment, Villa, Penthouse)
      if (propertyTypeFilter !== "All" && prop.propertyType !== propertyTypeFilter) {
        return false;
      }

      // 4. "New in Market" sub-tab filter (All, Buy, Rent)
      if (!isFeatured) {
        if (marketTab === "Buy" && prop.type !== "SALE") return false;
        if (marketTab === "Rent" && prop.type !== "RENT") return false;
      }

      // 5. Text search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(query);
        const matchesLocation = prop.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation) return false;
      }

      // 6. Custom filters modal variables
      if (minPrice && prop.price < parseInt(minPrice)) return false;
      if (maxPrice && prop.price > parseInt(maxPrice)) return false;
      if (bedsFilter !== null && prop.beds !== bedsFilter) return false;

      return true;
    });
  };

  const featuredProperties = getFilteredProperties(MOCK_PROPERTIES, true);
  const regularProperties = getFilteredProperties(MOCK_PROPERTIES, false);
  const displayedRegularProperties = regularProperties.slice(0, visibleCount);

  // Quick reset for all filters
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

  const handleNavbarTabChange = (tab: "Buy" | "Rent" | "Sell" | "Saved Homes" | null) => {
    setNavbarTab(tab);
    setVisibleCount(4); // reset pagination when switching tabs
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
