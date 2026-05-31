"use client";

import React from "react";

interface SellConsultationProps {
  onResetFilters: () => void;
}

export default function SellConsultation({ onResetFilters }: SellConsultationProps) {
  return (
    <section className="py-12 bg-white rounded-2xl shadow-soft max-w-2xl mx-auto text-center p-8 space-y-6 my-12 animate-fade-in border border-nordic-dark/5">
      <div className="w-16 h-16 bg-hint-of-green rounded-full flex items-center justify-center mx-auto text-mosque">
        <span className="material-icons text-3xl">real_estate_agent</span>
      </div>
      <h2 className="text-2xl font-semibold text-nordic-dark">List Your Sanctuary with LuxeEstate</h2>
      <p className="text-nordic-muted max-w-md mx-auto text-sm leading-relaxed">
        Our bespoke marketing strategies and global real estate network ensure your premium property is seen by the most discerning clients. Let&apos;s arrange a consultation.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
        <a
          href="mailto:concierge@luxeestate.com?subject=Property Listing Consultation Request"
          className="px-6 py-3 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors shadow-lg shadow-mosque/20 inline-block text-sm"
        >
          Schedule Consultation
        </a>
        <button
          onClick={onResetFilters}
          className="px-6 py-3 bg-clear-day hover:bg-black/5 text-nordic-dark font-medium rounded-lg transition-colors text-sm cursor-pointer"
        >
          Back to Listings
        </button>
      </div>
    </section>
  );
}
