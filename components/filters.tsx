"use client";

import { useState } from "react";
import { PrintCategory, PrintSize } from "@/types";
import { Button } from "@/components/ui/button";

interface FiltersProps {
  selectedCategory: PrintCategory | "all";
  selectedSize: PrintSize | "all";
  priceRange: [number, number];
  onCategoryChange: (category: PrintCategory | "all") => void;
  onSizeChange: (size: PrintSize | "all") => void;
  onPriceRangeChange: (range: [number, number]) => void;
  onReset: () => void;
}

export function Filters({
  selectedCategory,
  selectedSize,
  priceRange,
  onCategoryChange,
  onSizeChange,
  onPriceRangeChange,
  onReset,
}: FiltersProps) {
  // Local state for price inputs before applying
  const [minPrice, setMinPrice] = useState(priceRange[0].toString());
  const [maxPrice, setMaxPrice] = useState(priceRange[1].toString());

  const categories: Array<{ value: PrintCategory | "all"; label: string }> = [
    { value: "all", label: "All" },
    { value: "food", label: "Food" },
    { value: "plants", label: "Plants" },
    { value: "objects", label: "Objects" },
    { value: "abstract", label: "Abstract" },
  ];

  const sizes: Array<{ value: PrintSize | "all"; label: string }> = [
    { value: "all", label: "All Sizes" },
    { value: "small", label: "Small" },
    { value: "medium", label: "Medium" },
    { value: "large", label: "Large" },
    { value: "extra-large", label: "Extra Large" },
  ];

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedSize !== "all" ||
    priceRange[0] > 0 ||
    priceRange[1] < 200;

  const handleApplyPriceFilter = () => {
    const min = parseInt(minPrice) || 0;
    const max = parseInt(maxPrice) || 200;
    onPriceRangeChange([Math.min(min, max), Math.max(min, max)]);
  };

  const handleResetAll = () => {
    setMinPrice("0");
    setMaxPrice("200");
    onReset();
  };

  return (
    <div className="space-y-8">
      {/* Reset Button */}
      {hasActiveFilters && (
        <button
          onClick={handleResetAll}
          className="text-sm underline hover:opacity-60 transition-opacity"
        >
          Clear all filters
        </button>
      )}

      {/* Category Filter */}
      <div className="space-y-4">
        <h3 className="text-sm font-light tracking-wide uppercase">Category</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => onCategoryChange(category.value)}
              className={`block w-full text-left text-sm hover:opacity-60 transition-opacity py-1 ${
                selectedCategory === category.value ? "font-medium" : ""
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="space-y-4">
        <h3 className="text-sm font-light tracking-wide uppercase">Size</h3>
        <div className="space-y-2">
          {sizes.map((size) => (
            <button
              key={size.value}
              onClick={() => onSizeChange(size.value)}
              className={`block w-full text-left text-sm hover:opacity-60 transition-opacity py-1 ${
                selectedSize === size.value ? "font-medium" : ""
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <h3 className="text-sm font-light tracking-wide uppercase">
          Price Range
        </h3>
        <div className="space-y-3">
          <div className="flex gap-3 items-center">
            <div className="flex-1">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min"
                min="0"
                className="w-full px-3 py-2 text-sm border border-border focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
            <span className="text-sm text-muted-foreground">to</span>
            <div className="flex-1">
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max"
                min="0"
                className="w-full px-3 py-2 text-sm border border-border focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
          </div>
          <Button
            onClick={handleApplyPriceFilter}
            variant="outline"
            size="sm"
            className="w-full"
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}
