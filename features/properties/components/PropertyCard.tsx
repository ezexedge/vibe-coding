"use client";

import React from "react";
import { Property } from "@/features/properties/types";

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function PropertyCard({ property, isFavorite, onToggleFavorite }: PropertyCardProps) {
  const { title, formattedPrice, location, beds, baths, area, imageUrl, type } = property;

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col">
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={imageUrl}
        />
        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className="absolute top-3 right-3 p-2 bg-white/95 rounded-full hover:bg-mosque hover:text-white transition-colors shadow-sm flex items-center justify-center"
          aria-label={isFavorite ? "Remove from saved" : "Save property"}
        >
          <span className={`material-icons text-lg transition-colors ${
            isFavorite ? "text-red-500" : "text-nordic-dark"
          }`}>
            {isFavorite ? "favorite" : "favorite_border"}
          </span>
        </button>
        {/* Listing Tag */}
        <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded shadow-sm ${
          type === "SALE" ? "bg-nordic-dark/90" : "bg-mosque/90"
        }`}>
          {type === "SALE" ? "FOR SALE" : "FOR RENT"}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-2">
          <span className="font-bold text-lg text-nordic-dark">{formattedPrice}</span>
        </div>
        <h3 className="text-nordic-dark font-medium truncate mb-1 group-hover:text-mosque transition-colors">
          {title}
        </h3>
        <p className="text-nordic-muted text-xs mb-4 flex items-center gap-0.5">
          <span className="material-symbols-outlined text-xs">place</span>
          {location}
        </p>

        {/* Specs */}
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-nordic-muted text-xs font-medium">
            <span className="material-icons text-sm text-mosque/80">king_bed</span>
            <span>{beds} Beds</span>
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs font-medium">
            <span className="material-icons text-sm text-mosque/80">bathtub</span>
            <span>{baths} Baths</span>
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs font-medium">
            <span className="material-icons text-sm text-mosque/80">square_foot</span>
            <span>{area}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
