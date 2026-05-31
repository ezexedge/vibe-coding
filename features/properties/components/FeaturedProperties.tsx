"use client";

import React from "react";
import { Property } from "@/features/properties/types";
import FeaturedCard from "./FeaturedCard";

interface FeaturedPropertiesProps {
  properties: Property[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewAll: () => void;
}

export default function FeaturedProperties({
  properties,
  favorites,
  onToggleFavorite,
  onViewAll,
}: FeaturedPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">Featured Collections</h2>
          <p className="text-nordic-muted mt-1 text-sm font-medium">
            Curated properties for the discerning eye.
          </p>
        </div>
        <button
          onClick={onViewAll}
          className="hidden sm:flex items-center gap-1 text-sm font-semibold text-mosque hover:opacity-75 transition-opacity cursor-pointer"
        >
          View all <span className="material-icons text-sm">arrow_forward</span>
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {properties.map((prop) => (
          <FeaturedCard
            key={prop.id}
            property={prop}
            isFavorite={favorites.includes(prop.id)}
            onToggleFavorite={() => onToggleFavorite(prop.id)}
          />
        ))}
      </div>
    </section>
  );
}
