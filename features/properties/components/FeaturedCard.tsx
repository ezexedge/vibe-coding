"use client";

import React from "react";
import { Property } from "@/features/properties/types";

interface FeaturedCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function FeaturedCard({ property, isFavorite, onToggleFavorite }: FeaturedCardProps) {
  const { title, formattedPrice, location, beds, baths, area, imageUrl, tag } = property;

  return (
    <div className="group relative rounded-xl overflow-hidden shadow-soft bg-white cursor-pointer transition-all duration-300">
      {/* Image Section */}
      <div className="aspect-[4/3] w-full overflow-hidden relative">
        <img
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={imageUrl}
        />
        {/* Absolute tag like 'Exclusive' */}
        {tag && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark shadow-sm">
            {tag}
          </div>
        )}
        {/* Favorite heart button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-nordic-dark hover:bg-mosque hover:text-white transition-all shadow-md"
          aria-label={isFavorite ? "Remove from saved" : "Save property"}
        >
          <span className={`material-icons text-xl transition-colors ${
            isFavorite ? "text-red-500" : "text-nordic-dark"
          }`}>
            {isFavorite ? "favorite" : "favorite_border"}
          </span>
        </button>
        
        {/* Bottom soft gradient on image */}
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent opacity-60"></div>
      </div>

      {/* Info details */}
      <div className="p-6 relative">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
          <div>
            <h3 className="text-xl font-semibold text-nordic-dark group-hover:text-mosque transition-colors">
              {title}
            </h3>
            <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1 font-medium">
              <span className="material-icons text-sm text-mosque">place</span>
              {location}
            </p>
          </div>
          <span className="text-xl font-bold text-mosque whitespace-nowrap">{formattedPrice}</span>
        </div>

        {/* Specs footer */}
        <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5">
          <div className="flex items-center gap-2 text-nordic-muted text-sm font-medium">
            <span className="material-icons text-lg text-mosque/80">king_bed</span>
            <span>{beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm font-medium">
            <span className="material-icons text-lg text-mosque/80">bathtub</span>
            <span>{baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm font-medium">
            <span className="material-icons text-lg text-mosque/80">square_foot</span>
            <span>{area}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
