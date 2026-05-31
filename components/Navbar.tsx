"use client";

import React, { useState } from "react";

interface NavbarProps {
  activeTab: "Buy" | "Rent" | "Sell" | "Saved Homes" | null;
  setActiveTab: (tab: "Buy" | "Rent" | "Sell" | "Saved Homes" | null) => void;
  favoritesCount: number;
}

export default function Navbar({ activeTab, setActiveTab, favoritesCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabClick = (tab: "Buy" | "Rent" | "Sell" | "Saved Homes") => {
    if (activeTab === tab) {
      setActiveTab(null); // toggle off
    } else {
      setActiveTab(tab);
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-clear-day/95 backdrop-blur-md border-b border-nordic-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab(null)}
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center group-hover:bg-mosque transition-colors">
              <span className="material-icons text-white text-lg">apartment</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-nordic-dark group-hover:text-mosque transition-colors">
              LuxeEstate
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleTabClick("Buy")}
              className={`font-medium text-sm px-1 py-1 transition-all ${
                activeTab === "Buy"
                  ? "text-mosque border-b-2 border-mosque"
                  : "text-nordic-dark/70 hover:text-nordic-dark hover:border-b-2 hover:border-nordic-dark/20"
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => handleTabClick("Rent")}
              className={`font-medium text-sm px-1 py-1 transition-all ${
                activeTab === "Rent"
                  ? "text-mosque border-b-2 border-mosque"
                  : "text-nordic-dark/70 hover:text-nordic-dark hover:border-b-2 hover:border-nordic-dark/20"
              }`}
            >
              Rent
            </button>
            <button
              onClick={() => handleTabClick("Sell")}
              className={`font-medium text-sm px-1 py-1 transition-all ${
                activeTab === "Sell"
                  ? "text-mosque border-b-2 border-mosque"
                  : "text-nordic-dark/70 hover:text-nordic-dark hover:border-b-2 hover:border-nordic-dark/20"
              }`}
            >
              Sell
            </button>
            <button
              onClick={() => handleTabClick("Saved Homes")}
              className={`font-medium text-sm px-1 py-1 transition-all flex items-center gap-1 ${
                activeTab === "Saved Homes"
                  ? "text-mosque border-b-2 border-mosque"
                  : "text-nordic-dark/70 hover:text-nordic-dark hover:border-b-2 hover:border-nordic-dark/20"
              }`}
            >
              Saved Homes
              {favoritesCount > 0 && (
                <span className="bg-mosque text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button className="text-nordic-dark hover:text-mosque transition-colors" aria-label="Search">
              <span className="material-icons">search</span>
            </button>
            <button className="text-nordic-dark hover:text-mosque transition-colors relative" aria-label="Notifications">
              <span className="material-icons">notifications_none</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-clear-day"></span>
            </button>
            
            <div className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 ml-2">
              <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-mosque transition-all cursor-pointer">
                <img
                  alt="Profile"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAWhQZ663Bd08kmzjbOPmUk4UIxYooNONShMEFXLR-DtmVi6Oz-TiaY77SPwFk7g0OobkeZEOMvt6v29mSOD0Xm2g95WbBG3ZjWXmiABOUwGU0LOySRfVDo-JTXQ0-gtwjWxbmue0qDm91m-zEOEZwAW6iRFB1qC1bAU-wkjxm67Sbztq8w7srHkFT9bVEC86qG-FzhOBTomhAurNRmx9l8Yfqabk328NfdKuVLckgCdaPsNFE3yN65MeoRi05GA_gXIMwG4YDIeA"
                />
              </div>
            </div>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-nordic-dark hover:text-mosque transition-colors"
              aria-label="Toggle menu"
            >
              <span className="material-icons">{mobileMenuOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-nordic-dark/5 bg-clear-day overflow-hidden transition-all duration-300">
          <div className="px-4 py-2 space-y-1">
            <button
              onClick={() => handleTabClick("Buy")}
              className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${
                activeTab === "Buy" ? "text-mosque bg-mosque/10" : "text-nordic-dark hover:bg-black/5"
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => handleTabClick("Rent")}
              className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${
                activeTab === "Rent" ? "text-mosque bg-mosque/10" : "text-nordic-dark hover:bg-black/5"
              }`}
            >
              Rent
            </button>
            <button
              onClick={() => handleTabClick("Sell")}
              className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${
                activeTab === "Sell" ? "text-mosque bg-mosque/10" : "text-nordic-dark hover:bg-black/5"
              }`}
            >
              Sell
            </button>
            <button
              onClick={() => handleTabClick("Saved Homes")}
              className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium flex items-center justify-between ${
                activeTab === "Saved Homes" ? "text-mosque bg-mosque/10" : "text-nordic-dark hover:bg-black/5"
              }`}
            >
              <span>Saved Homes</span>
              {favoritesCount > 0 && (
                <span className="bg-mosque text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
