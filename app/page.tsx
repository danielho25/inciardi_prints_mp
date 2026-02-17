"use client";

import { useState, useMemo } from "react";
import { PrintItem } from "@/components/print-item";
import { Filters } from "@/components/filters";
import { mockPrints } from "@/lib/mock-data";
import { PrintCategory, PrintSize } from "@/types";

export default function Home() {
  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<
    PrintCategory | "all"
  >("all");
  const [selectedSize, setSelectedSize] = useState<PrintSize | "all">("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-low" | "price-high" | "newest"
  >("featured");

  // Reset all filters
  const handleReset = () => {
    setSelectedCategory("all");
    setSelectedSize("all");
    setPriceRange([0, 200]);
  };

  // Filter and sort prints
  const filteredPrints = useMemo(() => {
    let filtered = mockPrints.filter((print) => {
      // Category filter
      if (selectedCategory !== "all" && print.category !== selectedCategory) {
        return false;
      }

      // Size filter
      if (selectedSize !== "all" && print.size !== selectedSize) {
        return false;
      }

      // Price filter
      if (print.price < priceRange[0] || print.price > priceRange[1]) {
        return false;
      }

      return true;
    });

    // Sort prints
    switch (sortBy) {
      case "price-low":
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered = [...filtered].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;
      case "featured":
      default:
        // Keep original order
        break;
    }

    return filtered;
  }, [selectedCategory, selectedSize, priceRange, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-32">
              <Filters
                selectedCategory={selectedCategory}
                selectedSize={selectedSize}
                priceRange={priceRange}
                onCategoryChange={setSelectedCategory}
                onSizeChange={setSelectedSize}
                onPriceRangeChange={setPriceRange}
                onReset={handleReset}
              />
            </div>
          </aside>

          {/* Prints Grid */}
          <div className="lg:col-span-4">
            {/*Sort Bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b">
              <p className="text-sm text-muted-foreground">
                {filteredPrints.length}{" "}
                {filteredPrints.length === 1 ? "print" : "prints"}
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-sm border-none bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {/* Prints Grid */}
            {filteredPrints.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                {filteredPrints.map((print) => (
                  <PrintItem key={print.id} print={print} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">
                  No prints found matching your filters.
                </p>
                <button
                  onClick={handleReset}
                  className="text-sm underline hover:opacity-60 transition-opacity"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
