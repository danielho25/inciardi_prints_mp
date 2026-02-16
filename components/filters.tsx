'use client';

import { Button } from '@/components/ui/button';

export function Filters() {
  const categories = ['All', 'Food', 'Plants', 'Objects', 'Abstract'];
  const sizes = ['Small', 'Medium', 'Large', 'Extra Large'];

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="space-y-4">
        <h3 className="text-sm font-light tracking-wide uppercase">Category</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              className="block w-full text-left text-sm hover:opacity-60 transition-opacity py-1"
            >
              {category}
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
              key={size}
              className="block w-full text-left text-sm hover:opacity-60 transition-opacity py-1"
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <h3 className="text-sm font-light tracking-wide uppercase">Price Range</h3>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="200"
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>$0</span>
            <span>$200+</span>
          </div>
        </div>
      </div>
    </div>
  );
}
