"use client";

import { createContext, useContext, useState, ReactNode, useMemo } from "react";
import { Portfolio, Partnership } from "@/types/database";

// Define the shape of the data we pass in
type AppData = {
  portfolios: Portfolio[];
  partnerships: Partnership[];
};

// Define the shape of the context available to children
type PortfolioContextType = {
  allPortfolios: Portfolio[];
  allPartnerships: Partnership[];
  filteredPortfolios: Portfolio[];
  categories: string[];
  activeCategory: string | null;
  setActiveCategory: (cat: string | null) => void;
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(
  undefined,
);

export function PortfolioProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: AppData;
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // 1. Extract unique categories dynamically from the portfolio data
  const categories = useMemo(() => {
    const allCats = value.portfolios.flatMap((p) => p.categories || []);
    return Array.from(new Set(allCats)).sort();
  }, [value.portfolios]);

  // 2. Create the filtered list based on the active category
  const filteredPortfolios = useMemo(() => {
    if (!activeCategory) return value.portfolios;
    return value.portfolios.filter((p) =>
      p.categories?.includes(activeCategory),
    );
  }, [value.portfolios, activeCategory]);

  return (
    <PortfolioContext.Provider
      value={{
        allPortfolios: value.portfolios,
        allPartnerships: value.partnerships, // Direct table data
        filteredPortfolios,
        categories,
        activeCategory,
        setActiveCategory,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

// Custom Hook for easy access
export const usePortfolios = () => {
  const context = useContext(PortfolioContext);
  if (!context)
    throw new Error("usePortfolios must be used within PortfolioProvider");
  return context;
};
