"use client";

import React from "react";

interface PropertyFiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  bedsFilter: number | null;
  setBedsFilter: (val: number | null) => void;
}

export default function PropertyFiltersModal({
  isOpen,
  onClose,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  bedsFilter,
  setBedsFilter,
}: PropertyFiltersModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-6 border border-nordic-dark/15 overflow-hidden animate-fade-in z-10">
        <div className="flex justify-between items-center pb-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-nordic-dark flex items-center gap-1.5">
            <span className="material-icons text-mosque">tune</span> Detailed Filters
          </h3>
          <button 
            onClick={onClose} 
            className="text-nordic-muted hover:text-nordic-dark p-1 rounded-full hover:bg-black/5 transition-colors"
            aria-label="Close filters"
          >
            <span className="material-icons text-xl">close</span>
          </button>
        </div>

        {/* Price Inputs */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-nordic-muted">Price Range ($)</label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                type="number"
                placeholder="Min Price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-nordic-dark/10 focus:outline-none focus:ring-1 focus:ring-mosque text-sm"
              />
            </div>
            <div>
              <input
                type="number"
                placeholder="Max Price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-nordic-dark/10 focus:outline-none focus:ring-1 focus:ring-mosque text-sm"
              />
            </div>
          </div>
        </div>

        {/* Bed Rooms count */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-nordic-muted">Bedrooms</label>
          <div className="flex gap-2">
            {[1, 2, 3, 5].map((beds) => (
              <button
                key={beds}
                onClick={() => setBedsFilter(bedsFilter === beds ? null : beds)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all cursor-pointer ${
                  bedsFilter === beds
                    ? "bg-mosque border-mosque text-white shadow-sm"
                    : "bg-white border-nordic-dark/10 text-nordic-muted hover:text-nordic-dark hover:border-mosque/40"
                }`}
              >
                {beds} {beds === 5 ? "5+" : beds}
              </button>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={() => {
              setMinPrice("");
              setMaxPrice("");
              setBedsFilter(null);
            }}
            className="flex-1 px-4 py-2.5 bg-clear-day hover:bg-black/5 text-nordic-dark font-semibold text-sm rounded-lg transition-colors cursor-pointer"
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-mosque hover:bg-mosque/90 text-white font-semibold text-sm rounded-lg transition-colors shadow-md shadow-mosque/15 cursor-pointer"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
